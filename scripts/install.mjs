#!/usr/bin/env node
// Deploy the brainstorming skill and its read-only contributor agent to
// Claude Code, Codex and Antigravity from this single source repository.
//
//   npx github:Timetraps-x/brainstorming init        choose hosts (interactive), save the choice, install
//   npx github:Timetraps-x/brainstorming [install]   install into the saved (or detected) hosts
//   npx github:Timetraps-x/brainstorming status | uninstall
//   node scripts/install.mjs ...                     (from a local clone)
//
// Requires Node.js 18+. Safe to rerun; only files created by this installer are
// overwritten or removed, an unmanaged existing skill is archived, never deleted,
// and a git working copy at a target location is left untouched.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const SKILL = 'brainstorming';
const AGENT = 'brainstorming-contributor';
const ALL_HOSTS = ['claude', 'codex', 'antigravity'];
const SOURCE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOME = os.homedir();
const MARKER = `Managed by ${SKILL}/scripts/install.mjs; edit agents/contributor.md in the source repository, then rerun.`;
const MANAGED_RE = /Managed by brainstorming\/scripts\/install\.(mjs|ps1)|Installed by brainstorming\/scripts\/install-agent\.ps1/;
const SKILL_MARKER = '.brainstorming-install.json';
const COPY_EXCLUDE = new Set(['.git', '.github', '.gitignore', '.gitattributes', '.brainstorm', 'node_modules', 'README.md', 'package.json', 'package-lock.json', 'evals', SKILL_MARKER]);
const NPX = 'npx github:Timetraps-x/brainstorming';
const STAMP = (() => {
  const d = new Date(); const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
})();

const claudeHome = process.env.CLAUDE_CONFIG_DIR || path.join(HOME, '.claude');
const codexHome = process.env.CODEX_HOME || path.join(HOME, '.codex');
const P = {
  claudeSkill: path.join(claudeHome, 'skills', SKILL),
  claudeAgent: path.join(claudeHome, 'agents', `${AGENT}.md`),
  sharedSkill: path.join(HOME, '.agents', 'skills', SKILL),
  archive: path.join(HOME, '.agents', 'skills-archive'),
  codexAgent: path.join(codexHome, 'agents', `${AGENT}.toml`),
  agyPlugin: path.join(HOME, '.gemini', 'config', 'plugins', SKILL),
};
P.agyManifest = path.join(P.agyPlugin, 'plugin.json');
P.agyAgent = path.join(P.agyPlugin, 'agents', `${AGENT}.md`);
P.agyBundledSkill = path.join(P.agyPlugin, 'skills', SKILL);

const CONFIG = path.join(process.env.XDG_CONFIG_HOME || path.join(HOME, '.config'), 'brainstorming-skill', 'config.json');
const HOST_INFO = {
  claude: { label: 'Claude Code', home: claudeHome },
  codex: { label: 'Codex', home: codexHome },
  antigravity: { label: 'Antigravity', home: path.join(HOME, '.gemini') },
};
const detectHosts = () => ALL_HOSTS.filter((h) => fs.existsSync(HOST_INFO[h].home));
const tilde = (p) => (p.toLowerCase().startsWith(HOME.toLowerCase()) ? `~${p.slice(HOME.length)}` : p);

function loadConfig() {
  try {
    const c = JSON.parse(fs.readFileSync(CONFIG, 'utf8'));
    const hosts = Array.isArray(c.hosts) ? c.hosts.filter((h) => ALL_HOSTS.includes(h)) : [];
    return hosts.length ? { ...c, hosts } : null;
  } catch { return null; }
}

// ---------- arguments ----------
const argv = process.argv.slice(2);
let command = 'install';
let explicitHosts = null;
let dryRun = false;
let assumeYes = false;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (['init', 'install', 'status', 'uninstall'].includes(a)) command = a;
  else if (a === '--dry-run' || a === '-n') dryRun = true;
  else if (a === '--yes' || a === '-y') assumeYes = true;
  else if (a === '--hosts' || a.startsWith('--hosts=')) {
    const v = a.includes('=') ? a.split('=')[1] : argv[++i];
    explicitHosts = String(v || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    const bad = explicitHosts.filter((h) => !ALL_HOSTS.includes(h));
    if (!explicitHosts.length || bad.length) fail(`--hosts accepts ${ALL_HOSTS.join(', ')}; got "${v}"`);
  } else if (a === '--help' || a === '-h') { usage(); process.exit(0); }
  else if (a === '--version' || a === '-v') { console.log(readVersion()); process.exit(0); }
  else fail(`Unknown argument: ${a}`);
}

function usage() {
  console.log(`Usage: ${NPX} <command> [--hosts ${ALL_HOSTS.join(',')}] [--dry-run] [--yes]
       node scripts/install.mjs ...   (from a local clone)

Commands:
  init       Choose the hosts to use (interactive), save the choice, then install.
             Hosts you deselect are cleaned up. --hosts or --yes skip the prompt.
  install    Install into the hosts saved by init (default command).
             Without a saved choice, installs into every detected host.
  status     Show what is installed and whether it matches this source
  uninstall  Remove files created by this installer (archives are kept)

Options:
  --hosts    Comma-separated hosts; overrides the saved choice for this run
  --dry-run  Show what would change without changing anything
  --yes      With init: accept the detected hosts without prompting

Saved choice: ${tilde(CONFIG)}
Targets:
  Claude Code  ${tilde(P.claudeSkill)}  +  ${tilde(P.claudeAgent)}
  Codex        ${tilde(P.sharedSkill)}  +  ${tilde(P.codexAgent)}
  Antigravity  ${tilde(P.sharedSkill)}  +  ${tilde(P.agyAgent)}`);
}

function fail(msg) { console.error(`error: ${msg}`); process.exit(1); }

// ---------- helpers ----------
const rows = [];
const report = (host, item, status, p) => rows.push({ host, item, status, path: p });
const act = (status) => (dryRun ? `would be ${status}` : status);
const samePath = (a, b) => {
  const n = (p) => path.resolve(p).replace(/[\\/]+$/, '');
  return process.platform === 'win32' ? n(a).toLowerCase() === n(b).toLowerCase() : n(a) === n(b);
};
const read = (p) => fs.readFileSync(p, 'utf8');
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const isManagedFile = (p) => fs.existsSync(p) && MANAGED_RE.test(read(p));
const isManagedSkill = (dir) => fs.existsSync(path.join(dir, SKILL_MARKER));
const isGitWorkingCopy = (dir) => fs.existsSync(path.join(dir, '.git'));

// Hash of every deployable file (relative path + content), so status detects any drift, not just SKILL.md.
function treeHash(dir) {
  const h = crypto.createHash('sha256');
  const walk = (rel) => {
    for (const name of fs.readdirSync(path.join(dir, rel)).sort()) {
      if (!rel && COPY_EXCLUDE.has(name)) continue;
      const r = rel ? `${rel}/${name}` : name;
      const full = path.join(dir, r);
      if (fs.statSync(full).isDirectory()) walk(r);
      else h.update(r).update('\0').update(fs.readFileSync(full)).update('\0');
    }
  };
  walk('');
  return h.digest('hex');
}

function gitCommit() {
  if (!isGitWorkingCopy(SOURCE)) return null;
  try { return execFileSync('git', ['-C', SOURCE, 'rev-parse', '--short', 'HEAD'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
  catch { return null; }
}

function readRole() {
  const file = path.join(SOURCE, 'agents', 'contributor.md');
  if (!fs.existsSync(file)) fail(`Role source not found: ${file}`);
  const text = read(file).replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) fail(`Role source lacks frontmatter: ${file}`);
  if (!new RegExp(`^name:\\s*${AGENT}\\s*$`, 'm').test(m[1])) fail(`Unexpected role name in ${file}`);
  const d = m[1].match(/^description:\s*"?(.*?)"?\s*$/m);
  if (!d) fail(`Role source lacks description: ${file}`);
  return { description: d[1], body: m[2].trim() };
}

function generated(role) {
  const yamlDesc = JSON.stringify(role.description);
  const tomlStr = (s) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
  if (role.body.includes("'''")) fail("Role body contains ''' and cannot be written as a TOML literal string.");
  return {
    claude: ['---', `name: ${AGENT}`, `description: ${yamlDesc}`, 'tools: Read, Glob, Grep, WebSearch, WebFetch', 'model: inherit', '---', '',
      role.body, '', `<!-- ${MARKER} -->`, ''].join('\n'),
    codex: [`# ${MARKER}`, `name = ${tomlStr(AGENT)}`, `description = ${tomlStr(role.description)}`, 'sandbox_mode = "read-only"',
      "developer_instructions = '''", role.body, "'''", ''].join('\n'),
    antigravity: ['---', `name: ${AGENT}`, `description: ${yamlDesc}`, 'subagent: true', 'mainAgent: false', 'tools: [read_file, search_web]', '---', '',
      role.body, '', `<!-- ${MARKER} -->`, ''].join('\n'),
    manifest: JSON.stringify({
      name: SKILL,
      displayName: 'Brainstorming',
      version: readVersion(),
      description: `Read-only ${AGENT} subagent for the brainstorming skill, which is deployed to ~/.agents/skills/${SKILL}. ${MARKER}`,
    }, null, 2) + '\n',
  };
}

function readVersion() {
  try { return JSON.parse(fs.readFileSync(path.join(SOURCE, 'package.json'), 'utf8')).version || '0.0.0'; } catch { return '0.0.0'; }
}

function writeManaged(host, item, p, content, { adoptByName = false } = {}) {
  let status = 'installed';
  if (fs.existsSync(p)) {
    const existing = read(p);
    if (existing === content) return report(host, item, 'unchanged', p);
    const adoptable = adoptByName && new RegExp(`^name\\s*[:=]\\s*"?${AGENT}"?\\s*$`, 'm').test(existing);
    if (!MANAGED_RE.test(existing) && !adoptable) fail(`Refusing to overwrite unmanaged file: ${p}`);
    status = 'updated';
  }
  if (!dryRun) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); }
  report(host, item, act(status), p);
}

function archive(host, item, p, label) {
  if (!fs.existsSync(p)) return;
  const target = path.join(P.archive, `${label}-${STAMP}`);
  if (!dryRun) {
    fs.mkdirSync(P.archive, { recursive: true });
    try { fs.renameSync(p, target); } catch { fs.cpSync(p, target, { recursive: true }); fs.rmSync(p, { recursive: true, force: true }); }
  }
  report(host, item, act('archived'), target);
}

function deploySkill(host, target) {
  if (samePath(target, SOURCE)) return report(host, 'skill', 'source (in place)', target);
  // A developer clone at the target is the user's source of truth; never replace it.
  if (isGitWorkingCopy(target)) return report(host, 'skill', 'kept (git working copy; pull + run its installer)', target);
  if (fs.existsSync(target)) {
    if (isManagedSkill(target)) { if (!dryRun) fs.rmSync(target, { recursive: true, force: true }); }
    else archive(host, 'previous skill', target, `${SKILL}-previous`);
  }
  if (!dryRun) {
    fs.mkdirSync(target, { recursive: true });
    for (const entry of fs.readdirSync(SOURCE)) {
      if (COPY_EXCLUDE.has(entry)) continue;
      fs.cpSync(path.join(SOURCE, entry), path.join(target, entry), { recursive: true });
    }
    fs.writeFileSync(path.join(target, SKILL_MARKER), JSON.stringify({
      managed_by: `${SKILL}/scripts/install.mjs`, source: SOURCE, version: readVersion(), commit: gitCommit(),
      skill_md_sha256: sha256(read(path.join(SOURCE, 'SKILL.md'))), tree_sha256: treeHash(SOURCE), installed_at: new Date().toISOString(),
    }, null, 2) + '\n');
  }
  report(host, 'skill', act('copied'), target);
}

function removeManagedFile(host, item, p) {
  if (!fs.existsSync(p)) return report(host, item, 'absent', p);
  if (!isManagedFile(p)) return report(host, item, 'kept (unmanaged)', p);
  if (!dryRun) fs.rmSync(p);
  report(host, item, act('removed'), p);
}

function removeManagedSkill(host, p) {
  if (samePath(p, SOURCE)) return report(host, 'skill', 'kept (source)', p);
  if (isGitWorkingCopy(p)) return report(host, 'skill', 'kept (git working copy)', p);
  if (!fs.existsSync(p)) return report(host, 'skill', 'absent', p);
  if (!isManagedSkill(p)) return report(host, 'skill', 'kept (unmanaged)', p);
  if (!dryRun) fs.rmSync(p, { recursive: true, force: true });
  report(host, 'skill', act('removed'), p);
}

function removeEmptyDirs(...dirs) {
  for (const d of dirs) if (!dryRun && fs.existsSync(d) && fs.readdirSync(d).length === 0) fs.rmdirSync(d);
}

function skillStatus(host, p) {
  if (samePath(p, SOURCE)) return report(host, 'skill', 'source (in place)', p);
  if (isGitWorkingCopy(p)) return report(host, 'skill', 'git working copy (developer source)', p);
  if (!fs.existsSync(path.join(p, 'SKILL.md'))) return report(host, 'skill', 'missing', p);
  if (!isManagedSkill(p)) return report(host, 'skill', 'unmanaged copy', p);
  const info = JSON.parse(read(path.join(p, SKILL_MARKER)));
  const drift = treeHash(p) !== treeHash(SOURCE);
  const tag = info.commit || info.version;
  report(host, 'skill', drift ? 'out of date (rerun install)' : `in sync${tag ? ` @ ${tag}` : ''}`, p);
}

function fileStatus(host, item, p, expected) {
  if (!fs.existsSync(p)) return report(host, item, 'missing', p);
  if (!isManagedFile(p)) return report(host, item, 'unmanaged', p);
  report(host, item, read(p) === expected ? 'in sync' : 'out of date (rerun install)', p);
}

// ---------- commands ----------
const notes = [];
const sharedLabelFor = (hosts) => hosts.filter((h) => h !== 'claude').join('+');

function runInstall(hosts, gen) {
  if (hosts.includes('claude')) {
    deploySkill('claude', P.claudeSkill);
    writeManaged('claude', 'contributor agent', P.claudeAgent, gen.claude);
  }
  if (hosts.includes('codex') || hosts.includes('antigravity')) deploySkill(sharedLabelFor(hosts), P.sharedSkill);
  if (hosts.includes('codex')) writeManaged('codex', 'contributor agent', P.codexAgent, gen.codex);
  if (hosts.includes('antigravity')) {
    if (fs.existsSync(P.agyManifest) && read(P.agyManifest) === gen.manifest) report('antigravity', 'plugin manifest', 'unchanged', P.agyManifest);
    else {
      if (!dryRun) { fs.mkdirSync(P.agyPlugin, { recursive: true }); fs.writeFileSync(P.agyManifest, gen.manifest); }
      report('antigravity', 'plugin manifest', act('written'), P.agyManifest);
    }
    writeManaged('antigravity', 'contributor agent', P.agyAgent, gen.antigravity, { adoptByName: true });
    // The skill comes from the shared directory; a bundled copy would load a duplicate.
    archive('antigravity', 'bundled skill copy', P.agyBundledSkill, 'agy-plugin-skill');
    removeEmptyDirs(path.join(P.agyPlugin, 'skills'));
  }
}

function runStatus(hosts, gen) {
  if (hosts.includes('claude')) { skillStatus('claude', P.claudeSkill); fileStatus('claude', 'contributor agent', P.claudeAgent, gen.claude); }
  if (hosts.includes('codex') || hosts.includes('antigravity')) skillStatus(sharedLabelFor(hosts), P.sharedSkill);
  if (hosts.includes('codex')) fileStatus('codex', 'contributor agent', P.codexAgent, gen.codex);
  if (hosts.includes('antigravity')) {
    fileStatus('antigravity', 'contributor agent', P.agyAgent, gen.antigravity);
    if (fs.existsSync(P.agyBundledSkill)) report('antigravity', 'bundled skill copy', 'present (duplicate; rerun install)', P.agyBundledSkill);
  }
}

// `keepFor`: hosts that remain in use; Codex and Antigravity share one skill copy.
function runUninstall(hosts, keepFor) {
  if (hosts.includes('claude')) { removeManagedSkill('claude', P.claudeSkill); removeManagedFile('claude', 'contributor agent', P.claudeAgent); }
  if (hosts.includes('codex') || hosts.includes('antigravity')) {
    const label = sharedLabelFor(hosts);
    const stillUsed = ['codex', 'antigravity'].filter((h) => keepFor.includes(h));
    if (stillUsed.length) report(label, 'skill', `kept (still used by ${stillUsed.join(', ')})`, P.sharedSkill);
    else removeManagedSkill(label, P.sharedSkill);
  }
  if (hosts.includes('codex')) removeManagedFile('codex', 'contributor agent', P.codexAgent);
  if (hosts.includes('antigravity')) {
    removeManagedFile('antigravity', 'contributor agent', P.agyAgent);
    if (fs.existsSync(P.agyManifest) && read(P.agyManifest).includes(MARKER)) {
      if (!dryRun) fs.rmSync(P.agyManifest);
      report('antigravity', 'plugin manifest', act('removed'), P.agyManifest);
    }
    removeEmptyDirs(path.join(P.agyPlugin, 'agents'), P.agyPlugin);
  }
}

function saveConfig(hosts) {
  if (!hosts.length) {
    if (fs.existsSync(CONFIG)) { if (!dryRun) fs.rmSync(CONFIG); report('config', 'saved hosts', act('removed'), CONFIG); }
    return;
  }
  if (!dryRun) {
    fs.mkdirSync(path.dirname(CONFIG), { recursive: true });
    fs.writeFileSync(CONFIG, JSON.stringify({ hosts, version: readVersion(), updated_at: new Date().toISOString() }, null, 2) + '\n');
  }
  report('config', `saved hosts: ${hosts.join(', ')}`, act('saved'), CONFIG);
}

// Line reader that also works with piped input: lines that arrive before a prompt are queued.
function lineReader() {
  const rl = createInterface({ input: process.stdin, terminal: false });
  const queue = [];
  const waiters = [];
  let closed = false;
  rl.on('line', (line) => { const w = waiters.shift(); if (w) w(line); else queue.push(line); });
  rl.on('close', () => { closed = true; while (waiters.length) waiters.shift()(null); });
  return {
    ask(prompt) {
      process.stdout.write(prompt);
      if (queue.length) return Promise.resolve(queue.shift());
      if (closed) return Promise.resolve(null);
      return new Promise((resolve) => waiters.push(resolve));
    },
    close() { rl.close(); },
  };
}

async function promptHosts(preselected, detected) {
  const selected = new Set(preselected);
  const input = lineReader();
  try {
    for (;;) {
      console.log('\nSelect the hosts to install brainstorming into:');
      ALL_HOSTS.forEach((h, i) => {
        const found = detected.includes(h) ? `detected: ${tilde(HOST_INFO[h].home)}` : 'not detected';
        console.log(`  [${selected.has(h) ? 'x' : ' '}] ${i + 1}. ${HOST_INFO[h].label.padEnd(12)} (${found})`);
      });
      const line = await input.ask('Toggle with numbers (e.g. "1 3"), "a" for all, Enter to confirm, "q" to cancel: ');
      if (line === null) { console.log(''); fail('No input available; pass --hosts or --yes to run init non-interactively.'); }
      const answer = line.trim().toLowerCase();
      if (answer === '') {
        if (selected.size) return ALL_HOSTS.filter((h) => selected.has(h));
        console.log('Select at least one host.');
      } else if (answer === 'q') {
        console.log('Cancelled; nothing changed.');
        process.exit(0);
      } else if (answer === 'a') {
        ALL_HOSTS.forEach((h) => selected.add(h));
      } else {
        for (const token of answer.split(/[\s,]+/)) {
          const h = ALL_HOSTS[Number(token) - 1];
          if (!h) { console.log(`Ignored "${token}".`); continue; }
          if (selected.has(h)) selected.delete(h); else selected.add(h);
        }
      }
    }
  } finally { input.close(); }
}

if (!fs.existsSync(path.join(SOURCE, 'SKILL.md'))) fail(`SKILL.md not found under ${SOURCE}`);
const gen = generated(readRole());
const saved = loadConfig();
const detected = detectHosts();

if (command === 'init') {
  let selected;
  if (explicitHosts) selected = explicitHosts;
  else if (assumeYes) {
    if (!detected.length) fail('No hosts detected; pass --hosts.');
    selected = detected;
  } else selected = await promptHosts(saved ? saved.hosts : detected, detected);
  const dropped = (saved ? saved.hosts : []).filter((h) => !selected.includes(h));
  notes.push(`Hosts: ${selected.map((h) => HOST_INFO[h].label).join(', ')}${dropped.length ? `; removing ${dropped.map((h) => HOST_INFO[h].label).join(', ')}` : ''}`);
  saveConfig(selected);
  runInstall(selected, gen);
  if (dropped.length) runUninstall(dropped, selected);
} else if (command === 'install') {
  let hosts;
  if (explicitHosts) { hosts = explicitHosts; notes.push('Hosts: from --hosts'); }
  else if (saved) { hosts = saved.hosts; notes.push(`Hosts: ${hosts.join(', ')} (saved by init in ${tilde(CONFIG)})`); }
  else {
    hosts = detected;
    if (!hosts.length) fail(`No hosts detected. Run "${NPX} init" or pass --hosts.`);
    notes.push(`Hosts: ${hosts.join(', ')} (detected; run "${NPX} init" to choose and save)`);
  }
  runInstall(hosts, gen);
} else if (command === 'status') {
  notes.push(saved ? `Saved hosts: ${saved.hosts.join(', ')} (${tilde(CONFIG)})` : `Saved hosts: none (run "${NPX} init")`);
  notes.push(`Detected hosts: ${detected.join(', ') || 'none'}`);
  runStatus(explicitHosts || ALL_HOSTS, gen);
} else if (command === 'uninstall') {
  const hosts = explicitHosts || ALL_HOSTS;
  const remaining = (saved ? saved.hosts : ALL_HOSTS).filter((h) => !hosts.includes(h));
  runUninstall(hosts, explicitHosts ? ALL_HOSTS.filter((h) => !hosts.includes(h)) : []);
  if (saved || !explicitHosts) saveConfig(saved ? remaining : []);
}

// ---------- output ----------
const w = (k) => Math.max(k.length, ...rows.map((r) => r[k].length));
const [wh, wi, ws] = [w('host'), w('item'), w('status')];
console.log(`\nbrainstorming-skill ${readVersion()} — ${command}${dryRun ? ' (dry run)' : ''} from ${SOURCE}${gitCommit() ? ` @ ${gitCommit()}` : ''}`);
for (const n of notes) console.log(n);
console.log(`\n${'host'.padEnd(wh)}  ${'item'.padEnd(wi)}  ${'status'.padEnd(ws)}  path`);
for (const r of rows) console.log(`${r.host.padEnd(wh)}  ${r.item.padEnd(wi)}  ${r.status.padEnd(ws)}  ${r.path}`);
if ((command === 'install' || command === 'init') && !dryRun) console.log('\nStart a fresh session in each host to confirm the skill and the brainstorming-contributor agent are discovered.');
