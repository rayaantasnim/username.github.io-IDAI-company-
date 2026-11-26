import { fetchJSON, safeAssetPath } from './app.js';

function startOpeningAnimations(redirectHref) {
  const starContainer = document.querySelector('.stars');
  if (starContainer) {
    for (let i = 0; i < 300; i++) {
      const s = document.createElement('div');
      const size = Math.random() * 2 + 1;
      s.style.cssText = `position:absolute;width:${size}px;height:${size}px;border-radius:50%;background:white;box-shadow:0 0 6px white,0 0 12px #00ffff;left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;animation:twinkle ${2 + Math.random() * 3}s infinite alternate;`;
      starContainer.appendChild(s);
    }

    const driftStyle = document.createElement('style');
    driftStyle.textContent = '@keyframes drift{0%{transform:translateY(0px)}100%{transform:translateY(-20px)}}';
    document.head.appendChild(driftStyle);

    setTimeout(() => {
      document.querySelectorAll('.stars div').forEach((el) => {
        const t = Math.random() * 6 + 4;
        el.style.animation += `, drift ${t}s linear infinite alternate`;
      });
    }, 500);
  }

  function burst(x, y) {
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div');
      p.className = 'explode';
      const a = Math.random() * 2 * Math.PI;
      const d = Math.random() * 120 + 40;
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.setProperty('--x', `${Math.cos(a) * d}px`);
      p.style.setProperty('--y', `${Math.sin(a) * d}px`);
      p.style.boxShadow = '0 0 10px #00ffff';
      p.style.animation = 'explodeAnim 0.5s linear forwards';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 500);
    }
  }

  function shootStar() {
    const star = document.createElement('div');
    star.style.cssText = 'position:absolute;width:2px;height:2px;background:#00ffff;box-shadow:0 0 10px #00ffff;border-radius:50%';
    const sx = window.innerWidth + 50;
    const sy = Math.random() * window.innerHeight;
    const ex = Math.random() * window.innerWidth * 0.3;
    const ey = Math.random() * window.innerHeight;
    star.style.left = `${sx}px`;
    star.style.top = `${sy}px`;
    document.body.appendChild(star);

    const steps = 25;
    let i = 0;
    const dx = (ex - sx) / steps;
    const dy = (ey - sy) / steps;
    let cx = sx;
    let cy = sy;

    const move = setInterval(() => {
      cx += dx;
      cy += dy;
      i++;
      star.style.left = `${cx}px`;
      star.style.top = `${cy}px`;
      burst(cx, cy);
      if (i >= steps) {
        clearInterval(move);
        star.remove();
      }
    }, 30);
  }

  function superNova() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    for (let i = 0; i < 300; i++) {
      const p = document.createElement('div');
      p.className = 'explode';
      const angle = Math.random() * 2 * Math.PI;
      const dist = Math.random() * 800 + 300;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--y', `${Math.sin(angle) * dist}px`);
      p.style.boxShadow = '0 0 20px #00ffff,0 0 60px #00ffff';
      p.style.animation = 'explodeAnim 1s linear forwards';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    }
  }

  function startLoading() {
    const screen = document.getElementById('loadingScreen');
    const bar = document.getElementById('barFill');
    const percent = document.getElementById('percent');
    if (!screen || !bar || !percent) return;
    screen.classList.add('active');

    let p = 0;
    const timer = setInterval(() => {
      p += 2;
      if (p > 100) p = 100;
      bar.style.width = `${p}%`;
      percent.textContent = `${p}%`;
      if (p === 100) {
        clearInterval(timer);
        window.location.assign(redirectHref || 'Intro.html');
      }
    }, 100);
  }

  let count = 0;
  const interval = setInterval(() => {
    shootStar();
    count++;
    if (count >= 8) {
      clearInterval(interval);
      setTimeout(() => {
        superNova();
        setTimeout(() => {
          startLoading();
        }, 900);
      }, 400);
    }
  }, 400);
}

async function initOpening() {
  const receiver = document.getElementById('opening-receiver');
  if (!receiver) return;

  const data = await fetchJSON('data/opening.json');

  const stars = document.createElement('div');
  stars.className = 'stars';
  const particles = document.createElement('div');
  particles.className = 'particles';

  const intro = document.createElement('div');
  intro.className = 'intro';

  const img = document.createElement('img');
  img.src = safeAssetPath(data.logo.src);
  img.alt = data.logo.alt || 'IDAI Logo';
  img.className = 'small-logo';
  intro.appendChild(img);

  const logoWrap = document.createElement('div');
  logoWrap.className = 'logo';
  for (let i = 0; i < (data.decorativeLines || 3); i++) {
    const line = document.createElement('div');
    line.className = 'line';
    logoWrap.appendChild(line);
  }
  intro.appendChild(logoWrap);

  const title = document.createElement('h1');
  title.className = 'title';
  title.textContent = data.title || 'IDAI: Cosmic Covenant';
  intro.appendChild(title);

  (data.taglines || []).forEach((text) => {
    const p = document.createElement('p');
    p.className = 'tagline';
    p.textContent = text;
    intro.appendChild(p);
  });

  const loadingScreen = document.createElement('div');
  loadingScreen.id = 'loadingScreen';
  const loaderBox = document.createElement('div');
  loaderBox.className = 'loaderBox';
  const spinner = document.createElement('div');
  spinner.className = 'spinner';
  const loadingText = document.createElement('div');
  loadingText.className = 'loadingText';
  loadingText.textContent = data.loadingText || 'IDAI UNIVERSE INITIALIZING...';
  const barContainer = document.createElement('div');
  barContainer.className = 'barContainer';
  const barFill = document.createElement('div');
  barFill.className = 'barFill';
  barFill.id = 'barFill';
  barContainer.appendChild(barFill);
  const percent = document.createElement('div');
  percent.className = 'percent';
  percent.id = 'percent';
  percent.textContent = '0%';

  loaderBox.appendChild(spinner);
  loaderBox.appendChild(loadingText);
  loaderBox.appendChild(barContainer);
  loaderBox.appendChild(percent);
  loadingScreen.appendChild(loaderBox);

  receiver.textContent = '';
  receiver.appendChild(stars);
  receiver.appendChild(particles);
  receiver.appendChild(intro);
  receiver.appendChild(loadingScreen);

  startOpeningAnimations(data.redirectHref);
}

initOpening().catch(console.error);
