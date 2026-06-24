export function renderSkills(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { languages, competencies, certifications } = data;

  const langListHtml = languages.map(lang => `
    <div class="lang-item">
      <div class="lang-info">
        <span class="lang-name">${lang.name}</span>
        <span class="lang-percentage">${lang.level}%</span>
      </div>
      <div class="lang-bar-bg">
        <div class="lang-bar-fill" data-level="${lang.level}"></div>
      </div>
    </div>
  `).join('');

  const compTagsHtml = competencies.map(comp => `
    <span class="comp-tag">${comp}</span>
  `).join('');

  const certCardsHtml = certifications.map(cert => `
    <div class="cert-card">
      <div class="cert-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="cert-lock-icon">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>
      <div class="cert-info">
        <h5>${cert.name}</h5>
        <span>[ STATUS: SECURED // ${cert.issuer.toUpperCase()} ]</span>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-pretitle">02_WEAPONRY</span>
        <h2 class="section-title">Skills Matrix</h2>
      </div>
      <div class="skills-grid">
        <!-- Languages Left -->
        <div>
          <h3 class="skills-subtitle">Languages & Fluency</h3>
          <div class="languages-list">
            ${langListHtml}
          </div>
        </div>
        
        <!-- Competencies Right -->
        <div>
          <h3 class="skills-subtitle">Core Technical Competencies</h3>
          <div class="comp-list">
            ${compTagsHtml}
          </div>
        </div>
        
        <!-- Certifications Bottom -->
        <div class="certs-grid">
          <div style="width: 100%; grid-column: 1 / -1;">
            <h3 class="skills-subtitle">Secured Credentials</h3>
          </div>
          ${certCardsHtml}
        </div>
      </div>
    </div>
  `;

  // Animate skill bars when in view
  animateSkillBars(container);
  // Add unlock hover effects on cert icons
  initCertHoverEffects(container);
}

function animateSkillBars(parent) {
  const bars = parent.querySelectorAll('.lang-bar-fill');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const level = bar.getAttribute('data-level');
        bar.style.width = `${level}%`;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.1 });

  bars.forEach(bar => observer.observe(bar));
}

function initCertHoverEffects(parent) {
  const cards = parent.querySelectorAll('.cert-card');
  cards.forEach(card => {
    const iconContainer = card.querySelector('.cert-icon');
    
    const lockedPath = `
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    `;
    const unlockedPath = `
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
    `;
    
    card.addEventListener('mouseenter', () => {
      iconContainer.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent-secondary)">
          ${unlockedPath}
        </svg>
      `;
    });
    
    card.addEventListener('mouseleave', () => {
      iconContainer.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${lockedPath}
        </svg>
      `;
    });
  });
}
