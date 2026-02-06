 (function () {
  // Sidebar chat widget with simple conversational rules
  const Chatbot = {
    _ensureWidget() {
      if (this._inited) return;
      this._inited = true;
      // create toggle button and widget container
      const toggle = document.createElement('button');
      toggle.id = 'chatbot-toggle';
      toggle.className = 'chatbot-toggle';
      toggle.innerText = 'Chat';
      document.body.appendChild(toggle);

      const widget = document.createElement('div');
      widget.id = 'chatbot-widget';
      widget.className = 'chatbot-widget';
      widget.innerHTML = `
        <div class="chat-header">SkinBot <button id="chat-logout" class="logout-btn">Logout</button></div>
        <div class="chat-messages" id="chat-messages"></div>
        <div class="chat-controls">
          <input id="chat-input" placeholder="Say hi or ask about the result..." />
          <button id="chat-send">Send</button>
        </div>
      `;
      document.body.appendChild(widget);

      toggle.addEventListener('click', () => {
        widget.classList.toggle('open');
      });

      const send = widget.querySelector('#chat-send');
      const input = widget.querySelector('#chat-input');
      send.addEventListener('click', () => this._onUserMessage(input.value));
      input.addEventListener('keypress', (e) => { if (e.key === 'Enter') this._onUserMessage(input.value); });

      // attach logout handler
      const logoutBtn = widget.querySelector('#chat-logout');
      logoutBtn && logoutBtn.addEventListener('click', () => this.logout());

      // initial greeting
      this._postBotMessage('Hi — I am SkinBot. How can I help you today? Try: "precautions", "more info", "find doctor"');
    },

    showPrediction(predStr) {
      try {
        this._ensureWidget();
        this._ensureInlinePanel();
        const msg = `Prediction: ${predStr}`;
        this._postBotMessage(msg);
        // auto-suggest: show quick info
        const info = this._buildInfoText(predStr);
        this._postBotMessage(info + ' (type "more info", "google" or "find doctor")');
        // expose last prediction for context
        this._lastPrediction = predStr;
        // open widget to draw attention
        const widget = document.getElementById('chatbot-widget');
        widget && widget.classList.add('open');
        // update inline panel below demo with same info and links
        this._updateInlinePanel(predStr);
      } catch (e) {
        console.warn('Chatbot.showPrediction error', e);
      }
    },

    _ensureInlinePanel() {
      if (this._inlineInited) return;
      this._inlineInited = true;
      const containerId = 'chatbot-container';
      let container = document.getElementById(containerId);
      if (!container) {
        container = document.createElement('div');
        container.id = containerId;
        container.className = 'chatbot-inline';
        const parent = document.querySelector('.mobilenet-demo-container');
        if (parent && parent.parentNode) parent.parentNode.appendChild(container);
        else document.body.appendChild(container);
      }
    },

    _updateInlinePanel(predStr) {
      const container = document.getElementById('chatbot-container');
      if (!container) return;
      const title = predStr || '';
      const info = this._buildInfoText(predStr);
      container.innerHTML = `
        <div class="chatbot-box">
          <div class="chatbot-header">Prediction Info & Links <button id="chat-logout-inline" class="logout-btn">Logout</button></div>
          <div class="chatbot-body">
            <div class="chat-message bot">Prediction: <b>${title}</b></div>
            <div class="chat-message bot" id="chatbot-info">${info}</div>
          </div>
          <div class="chatbot-actions">
            <button id="chatbot-more">More Info</button>
            <button id="chatbot-google">Search on Google</button>
            <button id="chatbot-doctor">Find a Doctor</button>
          </div>
        </div>
      `;

      // attach actions
      const btnMore = container.querySelector('#chatbot-more');
      const btnGoogle = container.querySelector('#chatbot-google');
      const btnDoctor = container.querySelector('#chatbot-doctor');

      btnMore && btnMore.addEventListener('click', () => {
        const details = document.createElement('div');
        details.className = 'chat-detailed';
        details.innerHTML = `
          <h4>Details</h4>
          <p>${this._buildInfoText(predStr)}</p>
          <p>Recommended: consult a dermatologist for confirmation.</p>
        `;
        const body = container.querySelector('.chatbot-body');
        if (body) body.appendChild(details);
      });

      btnGoogle && btnGoogle.addEventListener('click', () => {
        const q = encodeURIComponent((predStr || 'skin lesion').replace(/,/g, ' '));
        window.open('https://www.google.com/search?q=' + q, '_blank');
      });

      btnDoctor && btnDoctor.addEventListener('click', () => {
        window.open('https://www.google.com/search?q=dermatologist+near+me', '_blank');
      });
      // inline logout
      const ibtn = container.querySelector('#chat-logout-inline');
      ibtn && ibtn.addEventListener('click', () => this.logout());
    },

    logout() {
      // simple client-side logout: redirect to login page
      try {
        window.location.href = 'login.html';
      } catch (e) {
        console.warn('Logout failed', e);
      }
    },

    _onUserMessage(text) {
      const t = (text || '').trim();
      if (!t) return;
      const input = document.getElementById('chat-input');
      this._postUserMessage(t);
      input.value = '';
      // compute response
      const resp = this._getResponse(t.toLowerCase());
      // small delay to feel conversational
      setTimeout(() => this._postBotMessage(resp), 300);
    },

    _postUserMessage(text) {
      const container = document.getElementById('chat-messages');
      const el = document.createElement('div'); el.className = 'chat-msg user'; el.innerText = text; container.appendChild(el); container.scrollTop = container.scrollHeight;
    },

    _postBotMessage(text) {
      const container = document.getElementById('chat-messages');
      const el = document.createElement('div'); el.className = 'chat-msg bot'; el.innerHTML = text; container.appendChild(el); container.scrollTop = container.scrollHeight;
    },

    _getResponse(lower) {
      // greetings
      if (/\bhi\b|\bhello\b|\bhey\b/.test(lower)) return 'Hello — I can show basic info about predictions, precautions, and help find a doctor.';
      if (lower.includes('how can') || lower.includes('help')) return 'You can ask: "precautions", "more info", "what predictions", "google", "find doctor".';
      if (lower.includes('precaution') || lower.includes('precautions')) return 'Precautions: avoid excessive sun exposure, use sunscreen, monitor lesions for changes, consult a dermatologist if worried.';
      if (lower.includes('what predictions') || lower.includes('predictions')) {
        // list available short names from TARGET_CLASSES if available
        if (window.TARGET_CLASSES) {
          const keys = Object.keys(TARGET_CLASSES).map(k => TARGET_CLASSES[k].split(',')[0].trim());
          return 'The model predicts: ' + keys.join(', ');
        }
        return 'The model predicts types like nv (Melanocytic Nevi), mel (Melanoma), bcc, etc.';
      }
      if (lower.includes('more info')) {
        const p = this._lastPrediction || '';
        if (p) return this._buildInfoText(p) + ' For more, type "google" or "find doctor".';
        return 'No prediction in context. Please run a prediction first.';
      }
      if (lower.includes('google') || lower.includes('search')) {
        const q = encodeURIComponent((this._lastPrediction || 'skin lesion').replace(/,/g,' '));
        window.open('https://www.google.com/search?q=' + q, '_blank');
        return 'Opened Google search in a new tab.';
      }
      if (lower.includes('doctor') || lower.includes('dermatologist') || lower.includes('find doctor')) {
        window.open('https://www.google.com/search?q=dermatologist+near+me', '_blank');
        return 'Opened a search for dermatologists in a new tab.';
      }
      // fallback: try to match short code (nv, mel, etc.) against TARGET_CLASSES
      if (window.TARGET_CLASSES) {
        const codeMatch = lower.split(/\s|,|:/)[0];
        for (const k in TARGET_CLASSES) {
          const parts = TARGET_CLASSES[k].split(',');
          if (parts[0].trim().toLowerCase() === codeMatch) {
            return this._buildInfoText(TARGET_CLASSES[k]);
          }
        }
      }
      return "Sorry, I didn't understand that. Try: 'hi', 'precautions', 'more info', 'google', or 'find doctor'.";
    },

    _buildInfoText(predStr) {
      try {
        const parts = (predStr || '').split(',');
        if (parts.length >= 2) {
          const short = parts[0].trim();
          const long = parts.slice(1).join(',').trim();
          return `<b>${short}</b>: ${long}. For accurate diagnosis consult a dermatologist.`;
        }
        return predStr || 'No additional information available.';
      } catch (e) { return 'No information available.'; }
    }
  };

  window.Chatbot = Chatbot;
})();
