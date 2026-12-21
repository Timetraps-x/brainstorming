(function() {
  const WS_URL = (window.location.protocol === 'https:' ? 'wss://' : 'ws://') + window.location.host;
  let ws = null;
  let eventQueue = [];
  let connectedBefore = false;

  function connectionStatus(text) {
    const status = document.getElementById('connection-status');
    if (status) status.textContent = text;
  }

  function connect() {
    ws = new WebSocket(WS_URL);
    ws.onopen = () => {
      connectionStatus('Connected');
      eventQueue.forEach(event => ws.send(JSON.stringify(event)));
      eventQueue = [];
      // Reload after reconnection to recover screen changes missed while offline.
      if (connectedBefore) window.location.reload();
      connectedBefore = true;
    };
    ws.onmessage = (message) => {
      try {
        if (JSON.parse(message.data).type === 'reload') window.location.reload();
      } catch (error) {
        console.warn('Invalid preview message', error.message);
      }
    };
    ws.onclose = () => {
      connectionStatus('Disconnected');
      setTimeout(connect, 1000);
    };
    ws.onerror = () => connectionStatus('Connection unavailable');
  }

  function sendEvent(event) {
    const record = { ...event, screen: window.brainstormScreen || null, timestamp: Date.now() };
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(record));
    else eventQueue.push(record);
  }

  // Inline toggleSelect handlers run before this delegated click handler.
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-choice]');
    if (!target) return;
    const container = target.closest('.options, .cards');
    const selected = Array.from(container ? container.querySelectorAll('[data-choice].selected') : []);
    sendEvent({
      type: 'click',
      text: target.textContent.trim(),
      choice: target.dataset.choice,
      id: target.id || null,
      group: container ? container.id || null : null,
      selected: target.classList.contains('selected'),
      selected_values: selected.map(item => item.dataset.choice)
    });
    const indicator = document.getElementById('indicator-text');
    if (indicator) {
      indicator.textContent = selected.length
        ? selected.length + ' selected; add context in the conversation'
        : 'No selection; continue in the conversation';
    }
  });

  window.selectedChoice = null;
  window.toggleSelect = function(element) {
    const container = element.closest('.options, .cards');
    const multi = container && container.hasAttribute('data-multiselect');
    if (container && !multi) {
      container.querySelectorAll('[data-choice]').forEach(item => {
        item.classList.remove('selected');
        item.setAttribute('aria-pressed', 'false');
      });
    }
    if (multi) element.classList.toggle('selected');
    else element.classList.add('selected');
    element.setAttribute('aria-pressed', String(element.classList.contains('selected')));
    window.selectedChoice = element.classList.contains('selected') ? element.dataset.choice : null;
  };

  window.brainstorm = {
    send: sendEvent,
    choice: (value, metadata = {}) => sendEvent({ ...metadata, type: 'choice', choice: String(value) })
  };
  connect();
})();
