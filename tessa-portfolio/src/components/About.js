export function renderAbout(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { narrative, interests } = data;

  const getIconSvg = (iconName) => {
    switch (iconName) {
      case 'cpu':
        return `
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="16" height="16" x="4" y="4" rx="2"/>
            <rect width="6" height="6" x="9" y="9" rx="1"/>
            <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/>
          </svg>
        `;
      case 'shield':
        return `
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z"/>
          </svg>
        `;
      case 'key':
        return `
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 1.5 1.5M15.5 7.5 14 6M17 5l1.5 1.5M17 5 15.5 3.5"/>
          </svg>
        `;
      case 'network':
        return `
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="16" y="16" width="6" height="6" rx="1"/>
            <rect x="2" y="16" width="6" height="6" rx="1"/>
            <rect x="9" y="2" width="6" height="6" rx="1"/>
            <path d="M12 8v4M12 12H5v4M12 12h7v4"/>
          </svg>
        `;
      default:
        return `
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>
          </svg>
        `;
    }
  };

  const interestCardsHtml = interests.map(item => `
    <div class="interest-card">
      <div class="interest-icon-wrap">
        ${getIconSvg(item.icon)}
      </div>
      <div class="interest-info">
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-pretitle">01_PROFILE</span>
        <h2 class="section-title">About Me</h2>
      </div>
      <div class="about-grid">
        <!-- Terminal Window Left -->
        <div class="terminal-window">
          <div class="terminal-header-bar">
            <div class="terminal-dots">
              <span class="terminal-dot red"></span>
              <span class="terminal-dot yellow"></span>
              <span class="terminal-dot green"></span>
            </div>
            <div class="terminal-title">tessa@ktu-terminal:~</div>
            <div style="width: 48px"></div>
          </div>
          <div class="terminal-content">
            <div class="terminal-line">
              <span class="prompt">tessa@ktu:~$</span> <span class="cmd">cat bio.txt</span>
            </div>
            <div class="terminal-line">
              <p>${narrative}</p>
            </div>
            <div class="terminal-line">
              <span class="prompt">tessa@ktu:~$</span> <span class="cmd">grep -o "core_focus" tessa.profile</span>
            </div>
            <div class="terminal-line" style="color: var(--accent-primary); font-weight: bold;">
              &gt; AI Capabilities <br>
              &gt; Cybersecurity Resilience
            </div>
            <div class="terminal-line">
              <span class="prompt">tessa@ktu:~$</span> <span class="caret"></span>
            </div>
          </div>
        </div>
        
        <!-- Interests Right -->
        <div class="interests-grid">
          <div style="margin-bottom: 8px;">
            <h3 class="mono" style="font-size: 1rem; color: var(--text-primary); letter-spacing: 1px;">[ CORE_AREAS_OF_INTEREST ]</h3>
          </div>
          ${interestCardsHtml}
        </div>
      </div>
    </div>
  `;
}
