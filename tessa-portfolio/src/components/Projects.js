export function renderProjects(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const cardsHtml = data.map((proj, idx) => {
    const techTags = proj.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('');
    
    // Status indicators
    const status = idx === 0 ? 'ACTIVE_DEV' : 'STABLE_BUILD';
    
    return `
      <div class="cyber-card project-card" data-proj-id="${proj.id}">
        <div class="cyber-scanner"></div>
        <div class="project-body">
          <div class="project-status">
            <span class="cyber-dot" style="background-color: ${idx === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'}"></span>
            <span class="mono">PROJ_STATUS // ${status}</span>
          </div>
          <h3 class="project-name">${proj.name}</h3>
          <p class="project-tagline">${proj.tagline}</p>
          
          <div class="project-tabs">
            <div class="tab-nav">
              <button class="tab-btn active" data-tab="overview">Overview</button>
              <button class="tab-btn" data-tab="challenge">Challenge</button>
              <button class="tab-btn" data-tab="solution">Solution</button>
            </div>
            <div class="tab-content" id="tab-content-${proj.id}" style="transition: opacity 0.15s ease-in-out;">
              ${proj.description}
            </div>
          </div>

          <div class="project-tech">
            ${techTags}
          </div>
        </div>

        <div class="project-links">
          <a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="project-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            Codebase
          </a>
          ${proj.links.demo !== '#' ? `
            <a href="${proj.links.demo}" target="_blank" rel="noopener noreferrer" class="project-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
              Live Demo
            </a>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-pretitle">03_IMPLEMENTATIONS</span>
        <h2 class="section-title">Engineering proof</h2>
      </div>
      <div class="projects-grid">
        ${cardsHtml}
      </div>
    </div>
  `;

  // Attach tab switching events
  initTabSwitchers(data);
}

function initTabSwitchers(projects) {
  projects.forEach(proj => {
    const card = document.querySelector(`[data-proj-id="${proj.id}"]`);
    if (!card) return;

    const buttons = card.querySelectorAll('.tab-btn');
    const contentArea = card.querySelector(`#tab-content-${proj.id}`);

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons in this card
        buttons.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');

        const tabType = btn.getAttribute('data-tab');
        let newContent = '';

        if (tabType === 'overview') {
          newContent = proj.description;
        } else if (tabType === 'challenge') {
          newContent = `<strong>Technical Challenge:</strong> ${proj.challenge}`;
        } else if (tabType === 'solution') {
          newContent = `<strong>Engineering Solution:</strong> ${proj.solution}`;
        }

        // Fade effect
        contentArea.style.opacity = '0';
        setTimeout(() => {
          contentArea.innerHTML = newContent;
          contentArea.style.opacity = '1';
        }, 150);
      });
    });
  });
}
