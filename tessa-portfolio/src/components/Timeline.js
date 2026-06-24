export function renderTimeline(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const timelineItemsHtml = data.map(item => `
    <div class="timeline-item">
      <div class="timeline-node"></div>
      <div class="timeline-content-card">
        <div class="timeline-meta">
          <span class="timeline-timeline">${item.timeline}</span>
          <span class="timeline-location">${item.location}</span>
        </div>
        <h3 class="timeline-title">${item.title}</h3>
        <h4 class="timeline-subtitle">${item.subtitle}</h4>
        <p class="timeline-desc">${item.description}</p>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-pretitle">04_JOURNEY</span>
        <h2 class="section-title">Education & Academic Initiatives</h2>
      </div>
      <div class="timeline-container">
        <div class="timeline-line-track"></div>
        ${timelineItemsHtml}
      </div>
    </div>
  `;
}
