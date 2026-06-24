export function renderContact(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { email, location, linkedin, github } = data;

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-pretitle">05_COMMUNICATION</span>
        <h2 class="section-title">Connect</h2>
      </div>
      <div class="contact-grid">
        <!-- Contact Cards Left -->
        <div class="contact-info-list">
          <div class="contact-info-card">
            <div class="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <div class="contact-info-details">
              <span>DIRECT_EMAIL</span>
              <a href="mailto:${email}">${email}</a>
            </div>
          </div>
          <div class="contact-info-card">
            <div class="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div class="contact-info-details">
              <span>LOCATION</span>
              <p>${location}</p>
            </div>
          </div>
          <div class="contact-info-card">
            <div class="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </div>
            <div class="contact-info-details">
              <span>LINKEDIN</span>
              <a href="${linkedin}" target="_blank" rel="noopener noreferrer">tessa-ann-joseph</a>
            </div>
          </div>
          <div class="contact-info-card">
            <div class="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </div>
            <div class="contact-info-details">
              <span>GITHUB</span>
              <a href="${github}" target="_blank" rel="noopener noreferrer">Tessa6858</a>
            </div>
          </div>
        </div>

        <!-- Terminal Form Right -->
        <div class="terminal-form">
          <div class="terminal-header-bar">
            <div class="terminal-dots">
              <span class="terminal-dot red"></span>
              <span class="terminal-dot yellow"></span>
              <span class="terminal-dot green"></span>
            </div>
            <div class="terminal-title">tessa@ktu-terminal:~/contact-form</div>
            <div style="width: 48px"></div>
          </div>
          <div class="terminal-form-body">
            <form id="contact-form" novalidate>
              <div class="form-group">
                <label for="name" class="form-label">&gt; SENDER_NAME</label>
                <input type="text" id="name" name="name" class="form-input" placeholder="e.g. Ada Lovelace" required>
                <span class="input-status" id="name-status"></span>
              </div>
              <div class="form-group">
                <label for="email" class="form-label">&gt; SENDER_EMAIL</label>
                <input type="email" id="email" name="email" class="form-input" placeholder="e.g. ada@computing.org" required>
                <span class="input-status" id="email-status"></span>
              </div>
              <div class="form-group">
                <label for="message" class="form-label">&gt; MESSAGE_PAYLOAD</label>
                <textarea id="message" name="message" class="form-input" placeholder="Type your secure message packet here..." required></textarea>
                <span class="input-status" id="message-status"></span>
              </div>
              
              <!-- Console Log Panel -->
              <div class="form-console-log" id="form-console">
                <div class="console-line info">[SYS_LOG] Listening for input parameters... Ready.</div>
              </div>

              <button type="submit" class="cyber-btn cyber-btn-fill" style="width: 100%; justify-content: center;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                Transmit Packet
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach Validation and Logger Event Listeners
  initFormValidation();
}

function initFormValidation() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const consoleLog = document.getElementById('form-console');

  if (!form || !nameInput || !emailInput || !messageInput || !consoleLog) return;

  const logMessage = (msg, type = 'info') => {
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    // Simple timestamp format: HH:MM:SS
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    line.innerHTML = `[${timeStr}] ${msg}`;
    consoleLog.appendChild(line);
    consoleLog.scrollTop = consoleLog.scrollHeight;
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    const statusEl = document.getElementById('name-status');
    if (val.length < 2) {
      statusEl.textContent = '[ERR] Minimum 2 characters required.';
      statusEl.className = 'input-status error';
      return false;
    } else {
      statusEl.textContent = '[OK] Sender verified.';
      statusEl.className = 'input-status success';
      return true;
    }
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    const statusEl = document.getElementById('email-status');
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(val)) {
      statusEl.textContent = '[ERR] Invalid email format.';
      statusEl.className = 'input-status error';
      return false;
    } else {
      statusEl.textContent = '[OK] Route verified.';
      statusEl.className = 'input-status success';
      return true;
    }
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    const statusEl = document.getElementById('message-status');
    if (val.length < 10) {
      statusEl.textContent = '[ERR] Payload too small (min 10 chars).';
      statusEl.className = 'input-status error';
      return false;
    } else {
      statusEl.textContent = '[OK] Payload weight approved.';
      statusEl.className = 'input-status success';
      return true;
    }
  };

  // Keystroke listeners
  nameInput.addEventListener('input', () => {
    if (validateName()) {
      logMessage(`Name buffer updated: "${nameInput.value.trim()}"`, 'success');
    }
  });

  emailInput.addEventListener('input', () => {
    if (validateEmail()) {
      logMessage(`Routing path matched: ${emailInput.value.trim()}`, 'success');
    }
  });

  messageInput.addEventListener('input', () => {
    if (validateMessage()) {
      logMessage(`Payload size: ${messageInput.value.trim().length} bytes`, 'info');
    }
  });

  // Form Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameVal = validateName();
    const isEmailVal = validateEmail();
    const isMessageVal = validateMessage();

    if (!isNameVal || !isEmailVal || !isMessageVal) {
      logMessage('TRANSMISSION_ABORTED: Parameter checks failed.', 'error');
      return;
    }

    // Submit Simulation
    logMessage('TRANSMITTING_PACKET: Handshaking with SMTP relay...', 'info');
    
    setTimeout(() => {
      logMessage('ENCRYPTING_PAYLOAD: AES-256-GCM session key derived from server handshake.', 'info');
    }, 400);

    setTimeout(() => {
      logMessage('DISPATCHING: Establishing secure TCP tunnel over TLS...', 'info');
    }, 800);

    setTimeout(() => {
      logMessage('RESPONSE: Transmission successful. Code 200 OK.', 'success');
      logMessage('SYS_LOG // Link terminated.', 'success');
      
      // Clear Form
      form.reset();
      document.querySelectorAll('.input-status').forEach(el => el.textContent = '');
    }, 1200);
  });
}
