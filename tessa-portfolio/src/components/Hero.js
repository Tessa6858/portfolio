export function renderHero(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { fullName, professionalTitles, elevatorPitch, primaryCTA, secondaryCTA } = data;

  container.innerHTML = `
    <canvas id="hero-canvas" class="hero-canvas" style="cursor: grab;"></canvas>
    <div class="cyber-grid-bg"></div>
    <div class="canvas-controls-hint mono" style="position: absolute; bottom: 20px; left: 24px; font-size: 0.7rem; color: var(--text-muted); opacity: 0.5; pointer-events: none; z-index: 5; letter-spacing: 1px;">
      [ CTRL + MOUSE_WHEEL: ZOOM // CLICK_DRAG: PAN ]
    </div>
    <div class="container hero-grid">
      <div class="hero-content">
        <div class="hero-hello">
          <span class="cyber-dot"></span>
          <span class="mono" id="system-status">SYS_STATUS // ONLINE_SECURE_SHELL</span>
        </div>
        <h1 class="hero-title">${fullName}</h1>
        <h2 class="hero-subtitle">
          <span class="hero-subtitle-mono">&gt; <span id="typewriter-text"></span><span class="caret"></span></span>
        </h2>
        <p class="hero-pitch">${elevatorPitch}</p>
        <div class="hero-ctas">
          <a href="${primaryCTA.link}" class="cyber-btn cyber-btn-fill">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            ${primaryCTA.text}
          </a>
          <a href="${secondaryCTA.link}" target="_blank" rel="noopener noreferrer" class="cyber-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            ${secondaryCTA.text}
          </a>
        </div>
      </div>
    </div>
  `;

  // Start Typewriter
  initTypewriter(professionalTitles);

  // Start Canvas Animation
  initCanvasAnimation();
}

function initTypewriter(titles) {
  const el = document.getElementById('typewriter-text');
  if (!el) return;

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 150;

  function type() {
    const currentTitle = titles[titleIndex];
    if (isDeleting) {
      el.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      delay = 50;
    } else {
      el.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      delay = 120;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      delay = 2000; // Pause at full title
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      delay = 500; // Pause before typing next
    }

    setTimeout(type, delay);
  }

  type();
}

function initCanvasAnimation() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;

  // Zoom and Pan States
  let scale = 1.0;
  let targetScale = 1.0;
  let offsetX = 0;
  let offsetY = 0;
  let targetOffsetX = 0;
  let targetOffsetY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;

  // Mouse Coordinates for Attraction
  let mouse = { x: null, y: null, radius: 180 };

  // Resize canvas
  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse wheel zoom listener (Zoom only when holding Ctrl, allowing page scroll otherwise)
  canvas.addEventListener('wheel', (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
      const zoomSpeed = 0.08;
      if (e.deltaY < 0) {
        targetScale += zoomSpeed;
      } else {
        targetScale -= zoomSpeed;
      }
      // Constrain scale
      targetScale = Math.max(0.5, Math.min(3.5, targetScale));
    }
  }, { passive: false });

  // Mouse dragging pan listeners
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX - targetOffsetX;
    startY = e.clientY - targetOffsetY;
    canvas.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    // Convert mouse coordinates to transformed space for attraction force
    mouse.x = (rawX - canvas.width / 2 - offsetX) / scale + canvas.width / 2;
    mouse.y = (rawY - canvas.height / 2 - offsetY) / scale + canvas.height / 2;

    if (!isDragging) return;
    targetOffsetX = e.clientX - startX;
    targetOffsetY = e.clientY - startY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    canvas.style.cursor = 'grab';
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
    isDragging = false;
    canvas.style.cursor = 'grab';
  });

  // Particles
  const particles = [];
  
  // Calculate particle count dynamically based on viewport size
  const getParticleCount = () => {
    return Math.min(50, Math.floor((canvas.width * canvas.height) / 20000));
  };
  
  class Particle {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 1.5 + 1;
    }

    update() {
      // Gentle attraction towards the mouse cursor
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 0.35;
          this.y += (dy / dist) * force * 0.35;
        }
      }

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
    }

    draw(colorRGB) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colorRGB}, 0.45)`;
      ctx.fill();
    }
  }

  const particleCount = getParticleCount();
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Damping pan and zoom
    scale += (targetScale - scale) * 0.1;
    offsetX += (targetOffsetX - offsetX) * 0.1;
    offsetY += (targetOffsetY - offsetY) * 0.1;

    // Scroll-driven zoom parallax
    const scrollY = window.scrollY;
    const scrollRatio = Math.min(1, scrollY / window.innerHeight);
    const scrollZoom = 1.0 + scrollRatio * 0.6; // Zooms in by up to 60% as user scrolls

    const currentScale = scale * scrollZoom;

    // Save context, apply transformations, draw, restore context
    ctx.save();
    ctx.translate(canvas.width / 2 + offsetX, canvas.height / 2 + offsetY);
    ctx.scale(currentScale, currentScale);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    // Read colors from theme variables dynamically
    const style = getComputedStyle(document.documentElement);
    const colorPrimaryRGB = style.getPropertyValue('--accent-primary-rgb').trim() || '0, 242, 254';

    // Draw and update particles
    particles.forEach(p => {
      p.update();
      p.draw(colorPrimaryRGB);
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.18;
          ctx.strokeStyle = `rgba(${colorPrimaryRGB}, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.restore();

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();

  // Watch cleanups
  canvas.addEventListener('destroy', () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resizeCanvas);
  });
}
