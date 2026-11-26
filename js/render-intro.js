import { fetchJSON, safeAssetPath } from './app.js';

function startSpaceIntro(data) {
  const canvas = document.getElementById('spaceCanvas');
  const ctx = canvas.getContext('2d');
  const mainContent = document.getElementById('mainContent');
  const introImg = document.getElementById('introImg');
  const nebula = document.getElementById('nebula');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const bgLayers = [[], [], []];
  const driftingStars = [];
  const heavyMeteors = [];
  const supernovaComets = [];

  let currentPhase = 0;
  let speedMultiplier = 1.0;
  let launchSupernova = false;
  let supernovaRadius = 0;
  let supernovaAlpha = 0;
  let showFlash = false;
  let shockwaveRadius = 0;
  let isShaking = false;

  function triggerText(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('animate-text', 'sweep-effect');
  }

  function generate3DStars() {
    const counts = [2500, 1500, 1000];
    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i < counts[layer]; i++) {
        bgLayers[layer].push({
          baseX: Math.random() * canvas.width,
          baseY: Math.random() * canvas.height,
          size: (layer + 1) * 0.5 + Math.random() * 0.4,
          alpha: Math.random(),
          pulseSpeed: Math.random() * 0.02 + 0.005,
          angle: Math.random() * Math.PI * 2,
          jitterMax: (layer + 1) * 0.3
        });
      }
    }
  }

  function spawnSlowStars(count) {
    for (let i = 0; i < count; i++) {
      driftingStars.push({
        x: Math.random() * canvas.width + canvas.width * 0.3,
        y: -(Math.random() * canvas.height * 0.5),
        vx: -(Math.random() * 0.8 + 0.5),
        vy: Math.random() * 0.6 + 0.4,
        size: Math.random() * 1.5 + 0.5
      });
    }
  }

  function triggerHyperDrive() {
    for (let i = 0; i < 300; i++) {
      setTimeout(() => {
        heavyMeteors.push({
          x: canvas.width + 30,
          y: Math.random() * canvas.height,
          vx: -(Math.random() * 15 + 12),
          vy: Math.random() * 4 - 2,
          size: Math.random() * 2.5 + 1.2
        });
      }, Math.random() * 2000);
    }
  }

  function triggerSupernovaComets() {
    launchSupernova = true;
    const corners = [
      { x: -60, y: -60 },
      { x: canvas.width + 60, y: -60 },
      { x: -60, y: canvas.height + 60 },
      { x: canvas.width + 60, y: canvas.height + 60 }
    ];
    corners.forEach((corner) => {
      supernovaComets.push({
        x: corner.x,
        y: corner.y,
        speed: 1.5,
        acceleration: 1.14,
        size: 18
      });
    });
  }

  function doScreenShake() {
    isShaking = true;
    setTimeout(() => {
      isShaking = false;
      mainContent.style.transform = 'translate(0px, 0px)';
    }, 1400);
  }

  function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (isShaking) {
      const dx = (Math.random() - 0.5) * 18;
      const dy = (Math.random() - 0.5) * 18;
      mainContent.style.transform = `translate(${dx}px, ${dy}px)`;
    }

    if (currentPhase >= 1) {
      ctx.fillStyle = '#ffffff';
      for (let layer = 0; layer < 3; layer++) {
        bgLayers[layer].forEach((star) => {
          star.alpha += star.pulseSpeed;
          if (star.alpha > 1 || star.alpha < 0.1) star.pulseSpeed = -star.pulseSpeed;
          star.angle += 0.06;
          const jitterX = Math.cos(star.angle) * star.jitterMax;
          const jitterY = Math.sin(star.angle) * star.jitterMax;
          ctx.globalAlpha = star.alpha;
          ctx.fillRect(star.baseX + jitterX, star.baseY + jitterY, star.size, star.size);
        });
      }
      ctx.globalAlpha = 1.0;
    }

    if (currentPhase >= 2) {
      ctx.fillStyle = '#ffffff';
      driftingStars.forEach((s) => {
        s.x += s.vx * speedMultiplier;
        s.y += s.vy * speedMultiplier;
        if (s.x < -20 || s.y > canvas.height + 20) {
          s.x = Math.random() * canvas.width + canvas.width * 0.4;
          s.y = -(Math.random() * canvas.height * 0.3);
        }
        ctx.fillRect(s.x, s.y, s.size, s.size);
      });
    }

    if (currentPhase === 3) {
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#00ffff';
      for (let i = heavyMeteors.length - 1; i >= 0; i--) {
        const m = heavyMeteors[i];
        m.x += m.vx;
        m.y += m.vy;
        ctx.fillRect(m.x, m.y, m.size * 2, m.size);
        if (m.x < -50) heavyMeteors.splice(i, 1);
      }
      ctx.shadowBlur = 0;
    }

    if (launchSupernova && supernovaComets.length > 0) {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      for (let i = supernovaComets.length - 1; i >= 0; i--) {
        const sc = supernovaComets[i];
        sc.speed *= sc.acceleration;
        const angle = Math.atan2(centerY - sc.y, centerX - sc.x);
        sc.x += Math.cos(angle) * sc.speed;
        sc.y += Math.sin(angle) * sc.speed;
        ctx.shadowBlur = 35;
        ctx.shadowColor = '#00ffff';
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(sc.x, sc.y, sc.size, 0, Math.PI * 2);
        ctx.fill();

        const dist = Math.hypot(centerX - sc.x, centerY - sc.y);
        if (dist < 40 || sc.speed > 65) {
          supernovaComets.splice(0, supernovaComets.length);
          showFlash = true;
          shockwaveRadius = 10;
          doScreenShake();
          break;
        }
      }
      ctx.shadowBlur = 0;
    }

    if (showFlash) {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      supernovaRadius += 55;
      shockwaveRadius += 80;
      if (supernovaAlpha < 1.0) supernovaAlpha += 0.08;

      ctx.strokeStyle = `rgba(0, 255, 255, ${1.0 - shockwaveRadius / (canvas.width * 1.5)})`;
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.arc(centerX, centerY, shockwaveRadius, 0, Math.PI * 2);
      ctx.stroke();

      const gradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, supernovaRadius);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.15, '#00ffff');
      gradient.addColorStop(0.35, '#ff00ff');
      gradient.addColorStop(0.65, '#ffaa00');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.globalAlpha = supernovaAlpha;
      ctx.beginPath();
      ctx.arc(centerX, centerY, supernovaRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1.0;

      const maxDiagonal = Math.hypot(canvas.width, canvas.height);
      if (supernovaRadius > maxDiagonal) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(animate);
  }

  setTimeout(() => { currentPhase = 1; generate3DStars(); }, 1000);
  setTimeout(() => { currentPhase = 2; spawnSlowStars(1000); }, 2000);
  setTimeout(() => { speedMultiplier = 2.8; }, 2500);

  (data.lines || []).forEach((line, idx) => {
    setTimeout(() => {
      if (idx === 0) speedMultiplier = 1.0;
      triggerText(line.id);
    }, line.delayMs);
  });

  setTimeout(() => {
    introImg.classList.add('animate-img');
    nebula.style.opacity = '1';
  }, data.imageDelayMs || 8500);

  setTimeout(() => { currentPhase = 3; triggerHyperDrive(); }, data.hyperDriveDelayMs || 10500);
  setTimeout(() => { triggerSupernovaComets(); }, data.supernovaDelayMs || 13100);
  setTimeout(() => { window.location.href = data.redirectHref || 'Home.html'; }, data.redirectDelayMs || 15000);

  animate();
}

async function initIntro() {
  const receiver = document.getElementById('intro-receiver');
  if (!receiver) return;

  const data = await fetchJSON('data/intro.json');

  const canvas = document.createElement('canvas');
  canvas.id = 'spaceCanvas';

  const nebula = document.createElement('div');
  nebula.className = 'nebula-overlay';
  nebula.id = 'nebula';

  const mainContent = document.createElement('div');
  mainContent.className = 'content-container';
  mainContent.id = 'mainContent';

  const img = document.createElement('img');
  img.src = safeAssetPath(data.introImage.src);
  img.alt = data.introImage.alt || 'Intro Image';
  img.className = 'intro-img';
  img.id = 'introImg';
  mainContent.appendChild(img);

  (data.lines || []).forEach((line) => {
    const div = document.createElement('div');
    div.className = 'text-line';
    div.id = line.id;
    div.textContent = line.text;
    mainContent.appendChild(div);
  });

  receiver.textContent = '';
  receiver.appendChild(canvas);
  receiver.appendChild(nebula);
  receiver.appendChild(mainContent);

  startSpaceIntro(data);
}

initIntro().catch(console.error);
