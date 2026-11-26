(() => {
  'use strict';

  const SAFE_INLINE_TAGS = new Set(['STRONG', 'B', 'EM', 'I', 'BR', 'U', 'SMALL', 'SPAN']);
  const ALLOWED_HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

  function safeAssetPath(rawPath) {
    if (!rawPath) return '';
    const trimmed = String(rawPath).trim();
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
      return trimmed;
    }
    return encodeURI(trimmed.replace(/^\.\//, ''));
  }

  async function fetchJSON(url) {
    const response = await fetch(encodeURI(url), { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while loading ${url}`);
    }
    return response.json();
  }

  function appendFormattedText(targetEl, htmlString) {
    if (htmlString === undefined || htmlString === null) return;
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${String(htmlString)}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    if (!root) return;

    function cloneSafeNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.textContent || '');
      }
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toUpperCase();
        if (tag === 'BRR') {
          return document.createElement('br');
        }
        if (SAFE_INLINE_TAGS.has(tag)) {
          const safeEl = document.createElement(tag.toLowerCase());
          for (const child of node.childNodes) {
            safeEl.appendChild(cloneSafeNode(child));
          }
          return safeEl;
        }
        const frag = document.createDocumentFragment();
        for (const child of node.childNodes) {
          frag.appendChild(cloneSafeNode(child));
        }
        return frag;
      }
      return document.createTextNode('');
    }

    for (const child of root.childNodes) {
      targetEl.appendChild(cloneSafeNode(child));
    }
  }

  function wrapCentered(el, centered) {
    if (!centered) return el;
    const center = document.createElement('center');
    center.appendChild(el);
    return center;
  }

  function resolveHref(href) {
    if (!href) return '#';
    const str = String(href).trim();
    if (str === '#' || /^(https?:)?\/\//i.test(str) || str.startsWith('#')) {
      return str;
    }
    return encodeURI(str.replace(/^\.\//, ''));
  }

  function renderNavbar(siteConfig, activePage, navReceiver) {
    if (!navReceiver || !siteConfig) return;
    navReceiver.textContent = '';

    const nav = document.createElement('nav');
    nav.className = 'navbar navbar-expand-lg';

    const container = document.createElement('div');
    container.className = 'container-fluid';

    const brand = document.createElement('a');
    brand.className = 'navbar-brand';
    brand.href = resolveHref(siteConfig.brandHref || 'Home.html');
    brand.textContent = siteConfig.brandTitle || '🌐 Imagine the Directions of AI';

    const toggler = document.createElement('button');
    toggler.className = 'navbar-toggler';
    toggler.type = 'button';
    toggler.setAttribute('data-bs-toggle', 'collapse');
    toggler.setAttribute('data-bs-target', '#navbarNav');
    toggler.setAttribute('aria-controls', 'navbarNav');
    toggler.setAttribute('aria-expanded', 'false');
    toggler.setAttribute('aria-label', 'Toggle navigation');

    const togglerIcon = document.createElement('span');
    togglerIcon.className = 'navbar-toggler-icon';
    toggler.appendChild(togglerIcon);

    const collapse = document.createElement('div');
    collapse.className = 'collapse navbar-collapse';
    collapse.id = 'navbarNav';

    toggler.addEventListener('click', () => {
      if (typeof window.bootstrap === 'undefined') {
        collapse.classList.toggle('show');
      }
    });

    const ul = document.createElement('ul');
    ul.className = 'navbar-nav ms-auto';

    (siteConfig.navLinks || []).forEach((item) => {
      const li = document.createElement('li');
      li.className = 'nav-item';

      const a = document.createElement('a');
      const itemPage = String(item.page || '').toLowerCase();
      const isActive = itemPage && itemPage === String(activePage || '').toLowerCase();
      a.className = isActive ? 'nav-link special' : 'nav-link';
      a.href = isActive ? '#' : resolveHref(item.href);
      a.textContent = item.label || '';

      li.appendChild(a);
      ul.appendChild(li);
    });

    collapse.appendChild(ul);
    container.appendChild(brand);
    container.appendChild(toggler);
    container.appendChild(collapse);
    nav.appendChild(container);
    navReceiver.appendChild(nav);
  }

  function renderFooter(siteConfig, footerReceiver) {
    if (!footerReceiver || !siteConfig) return;
    footerReceiver.textContent = '';

    const footer = document.createElement('footer');
    const p = document.createElement('p');
    p.textContent = siteConfig.footerText || '© IDAI: Inspiring Trust Through Innovation. All rights reserved.';
    footer.appendChild(p);
    footerReceiver.appendChild(footer);
  }

  function renderBlock(block, context) {
    if (!block || !block.type) return null;

    switch (block.type) {
      case 'audio': {
        const audio = document.createElement('audio');
        if (block.id) audio.id = block.id;
        audio.autoplay = true;
        audio.loop = true;
        audio.muted = true;
        const source = document.createElement('source');
        source.src = safeAssetPath(block.src || block.image);
        source.type = 'audio/mpeg';
        audio.appendChild(source);
        audio.appendChild(document.createTextNode('Your browser does not support the audio element.'));
        return audio;
      }

      case 'idaiIntro': {
        const wrap = document.createElement('div');
        wrap.className = 'idai-intro';

        const logoDiv = document.createElement('div');
        logoDiv.className = 'idai-logo';
        const img = document.createElement('img');
        img.src = safeAssetPath(block.logoSrc || block.image || block.src);
        img.alt = block.logoAlt || 'IDAI Logo';
        logoDiv.appendChild(img);

        const h2 = document.createElement('h2');
        h2.className = 'idai-heading';
        appendFormattedText(h2, block.heading);

        const details = document.createElement('div');
        details.className = 'idai-details';
        appendFormattedText(details, block.detailsHtml);

        wrap.appendChild(logoDiv);
        wrap.appendChild(h2);
        wrap.appendChild(details);
        return wrap;
      }

      case 'welcomeBanner': {
        const div = document.createElement('div');
        div.className = 'welcome';
        div.id = 'welcomeBanner';
        const p = document.createElement('p');
        p.id = 'welcomeText';
        appendFormattedText(p, block.html);
        div.appendChild(p);
        return div;
      }

      case 'quoteBanner': {
        const div = document.createElement('div');
        div.className = 'idai-quote';
        const h2 = document.createElement('h2');
        h2.textContent = block.text || '';
        div.appendChild(h2);
        return div;
      }

      case 'heading': {
        const tagCandidate = String(block.tag || 'h2').toLowerCase();
        const tag = ALLOWED_HEADING_TAGS.has(tagCandidate) ? tagCandidate : 'h2';
        const h = document.createElement(tag);
        appendFormattedText(h, block.html || block.text || '');
        return wrapCentered(h, block.centered);
      }

      case 'image': {
        const img = document.createElement('img');
        img.src = safeAssetPath(block.src || block.image);
        img.alt = block.alt || '';
        img.loading = 'lazy';
        if (block.width) img.setAttribute('width', block.width);
        if (block.id) img.id = block.id;

        let node = img;
        if (block.linkHref) {
          const a = document.createElement('a');
          a.href = resolveHref(block.linkHref);
          if (block.linkId) a.id = block.linkId;
          a.appendChild(img);
          node = a;
        }
        return wrapCentered(node, block.centered);
      }

      case 'paragraph': {
        const p = document.createElement('p');
        if (block.id) p.id = block.id;
        if (block.className) p.className = block.className;
        appendFormattedText(p, block.html || block.text || '');
        return p;
      }

      case 'span': {
        const frag = document.createDocumentFragment();
        const span = document.createElement('span');
        appendFormattedText(span, block.html || block.text || '');
        frag.appendChild(span);
        frag.appendChild(document.createElement('br'));
        frag.appendChild(document.createElement('br'));
        return frag;
      }

      case 'blockquote': {
        const bq = document.createElement('blockquote');
        appendFormattedText(bq, block.html || block.text || '');
        return bq;
      }

      case 'list': {
        const list = document.createElement(block.ordered ? 'ol' : 'ul');
        if (block.className) list.className = block.className;
        (block.items || []).forEach((item) => {
          if (item.type === 'li') {
            const li = document.createElement('li');
            appendFormattedText(li, item.html || item.text || '');
            list.appendChild(li);
          } else {
            const child = renderBlock(item, context);
            if (child) list.appendChild(child);
          }
        });
        return list;
      }

      case 'panel': {
        const panel = document.createElement('div');
        panel.className = 'panel';

        const h2 = document.createElement('h2');
        h2.textContent = block.title || '';

        const p = document.createElement('p');
        p.textContent = block.subtitle || '';

        const small = document.createElement('small');
        small.textContent = block.small || '';

        panel.appendChild(h2);
        panel.appendChild(p);
        panel.appendChild(small);
        return panel;
      }

      case 'actionForm': {
        const form = document.createElement('form');
        form.action = resolveHref(block.action || '#');
        const btn = document.createElement('button');
        btn.type = 'submit';
        if (block.buttonStyle) btn.setAttribute('style', block.buttonStyle);
        btn.textContent = block.buttonText || 'Explore';
        form.appendChild(block.centered ? wrapCentered(btn, true) : btn);
        return form;
      }

      case 'formButton': {
        const form = document.createElement('form');
        form.action = resolveHref(block.action || '#');
        const center = document.createElement('center');
        const btn = document.createElement('button');
        btn.type = 'submit';
        btn.textContent = block.text || 'See More';
        center.appendChild(btn);
        form.appendChild(center);
        return form;
      }

      case 'link': {
        const a = document.createElement('a');
        a.href = resolveHref(block.href || '#');
        if (block.className) a.className = block.className;
        a.textContent = block.text || 'Explore';
        return wrapCentered(a, block.centered);
      }

      case 'exploreButtons': {
        const div = document.createElement('div');
        div.className = 'explore-container';
        (block.buttons || []).forEach((btn) => {
          const a = document.createElement('a');
          a.href = resolveHref(btn.href);
          a.className = btn.className || 'explore-btn';
          a.textContent = btn.label || '';
          div.appendChild(a);
        });
        return div;
      }

      case 'transportExploreBox': {
        const cfg = context.siteConfig && context.siteConfig.transportExplore;
        if (!cfg) return null;
        const form = document.createElement('form');
        form.className = 'super';
        const center = document.createElement('center');
        const h1 = document.createElement('h1');
        h1.textContent = cfg.heading || 'Explore More:';
        center.appendChild(h1);

        (cfg.links || []).forEach((link, idx) => {
          const isActive =
            String(link.pageKey || '').toLowerCase() === String(context.activePage || '').toLowerCase();
          const a = document.createElement('a');
          a.href = isActive ? '#' : resolveHref(link.href);
          a.className = isActive ? 'btn-special s' : 'btn-special';
          a.textContent = link.label;
          center.appendChild(a);
          if (idx < cfg.links.length - 1) {
            center.appendChild(document.createElement('br'));
          }
        });

        form.appendChild(center);
        return form;
      }

      case 'section': {
        const section = document.createElement('div');
        section.className = block.className || 'section';
        (block.blocks || []).forEach((child) => {
          const rendered = renderBlock(child, context);
          if (rendered) section.appendChild(rendered);
        });
        return section;
      }

      default:
        return null;
    }
  }

  function renderBlocks(blocks, container, context) {
    if (!container || !Array.isArray(blocks)) return;
    container.textContent = '';
    const frag = document.createDocumentFragment();
    blocks.forEach((block) => {
      const el = renderBlock(block, context);
      if (el) frag.appendChild(el);
    });
    container.appendChild(frag);
  }

  function startOpeningSequence(data, receiver) {
    const stars = document.createElement('div');
    stars.className = 'stars';
    const particles = document.createElement('div');
    particles.className = 'particles';

    const intro = document.createElement('div');
    intro.className = 'intro';

    const img = document.createElement('img');
    img.src = safeAssetPath((data.logo && (data.logo.src || data.logo.image)) || '');
    img.alt = (data.logo && data.logo.alt) || 'IDAI Logo';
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

    for (let i = 0; i < 300; i++) {
      const s = document.createElement('div');
      const size = Math.random() * 2 + 1;
      s.style.cssText = `position:absolute;width:${size}px;height:${size}px;border-radius:50%;background:white;box-shadow:0 0 6px white,0 0 12px #00ffff;left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;animation:twinkle ${2 + Math.random() * 3}s infinite alternate;`;
      stars.appendChild(s);
    }

    setTimeout(() => {
      document.querySelectorAll('.stars div').forEach((el) => {
        const t = Math.random() * 6 + 4;
        el.style.animation += `, drift ${t}s linear infinite alternate`;
      });
    }, 500);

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
      loadingScreen.classList.add('active');
      let p = 0;
      const timer = setInterval(() => {
        p += 2;
        if (p > 100) p = 100;
        barFill.style.width = `${p}%`;
        percent.textContent = `${p}%`;
        if (p === 100) {
          clearInterval(timer);
          window.location.assign(resolveHref(data.redirectHref || 'Intro.html'));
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
          setTimeout(() => startLoading(), 900);
        }, 400);
      }
    }, 400);
  }

  function startIntroSequence(data, receiver) {
    const canvas = document.createElement('canvas');
    canvas.id = 'spaceCanvas';

    const nebula = document.createElement('div');
    nebula.className = 'nebula-overlay';
    nebula.id = 'nebula';

    const mainContent = document.createElement('div');
    mainContent.className = 'content-container';
    mainContent.id = 'mainContent';

    const introImg = document.createElement('img');
    introImg.src = safeAssetPath((data.introImage && (data.introImage.src || data.introImage.image)) || '');
    introImg.alt = (data.introImage && data.introImage.alt) || 'Intro Image';
    introImg.className = 'intro-img';
    introImg.id = 'introImg';
    mainContent.appendChild(introImg);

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

    const ctx = canvas.getContext('2d');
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
    setTimeout(() => triggerSupernovaComets(), data.supernovaDelayMs || 13100);
    setTimeout(() => {
      window.location.href = resolveHref(data.redirectHref || 'Home.html');
    }, data.redirectDelayMs || 15000);

    animate();
  }

  function initHomeInteractiveEffects() {
    window.addEventListener(
      'click',
      () => {
        const audio = document.getElementById('bgMusic');
        if (audio) {
          audio.muted = false;
          audio.play().catch(() => {});
        }
      },
      { once: true }
    );

    const heading = document.querySelector('.idai-heading');
    if (heading) {
      const colors = [
        '#FF4500', '#FFD700', '#00CED1', '#FF69B4', '#32CD32',
        '#8A2BE2', '#FF6347', '#1E90FF', '#FF00FF', '#00FF7F'
      ];
      let idx = 0;
      setInterval(() => {
        heading.style.color = colors[idx];
        heading.style.textShadow = `0 0 15px ${colors[idx]}`;
        idx = (idx + 1) % colors.length;
      }, 2000);
    }
  }

  function injectStructuredData(siteConfig) {
    const descEl = document.querySelector('meta[name="description"]');
    const canonEl = document.querySelector('link[rel="canonical"]');
    const ogImgEl = document.querySelector('meta[property="og:image"]');
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: document.title,
      description: descEl ? descEl.getAttribute('content') : '',
      url: canonEl ? canonEl.getAttribute('href') : window.location.href,
      image: ogImgEl ? ogImgEl.getAttribute('content') : '',
      author: {
        '@type': 'Person',
        name: (siteConfig && siteConfig.founder) || 'Rayaan Tasnim'
      },
      publisher: {
        '@type': 'Organization',
        name: (siteConfig && siteConfig.siteName) || 'IDAI Universe — Cosmic Covenant'
      }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  async function bootstrap() {
    const page = (document.body && document.body.dataset && document.body.dataset.page)
      ? document.body.dataset.page.trim().toLowerCase()
      : 'home';

    const navReceiver = document.getElementById('nav-receiver');
    const contentReceiver = document.getElementById('content-receiver');
    const footerReceiver = document.getElementById('footer-receiver');

    try {
      const [siteConfig, pageData] = await Promise.all([
        fetchJSON('data/site.json'),
        fetchJSON(`data/${page}.json`)
      ]);

      injectStructuredData(siteConfig);

      if (page === 'opening') {
        startOpeningSequence(pageData, contentReceiver || document.body);
        return;
      }

      if (page === 'index' || page === 'intro') {
        startIntroSequence(pageData, contentReceiver || document.body);
        return;
      }

      renderNavbar(siteConfig, page, navReceiver);
      renderBlocks(pageData.blocks || [], contentReceiver, {
        siteConfig,
        activePage: page
      });
      renderFooter(siteConfig, footerReceiver);

      if (page === 'home') {
        initHomeInteractiveEffects();
      }
    } catch (err) {
      if (contentReceiver) {
        const errBox = document.createElement('div');
        errBox.className = 'section';
        const p = document.createElement('p');
        p.textContent = `Unable to load page data (${page}): ${err.message}`;
        errBox.appendChild(p);
        contentReceiver.textContent = '';
        contentReceiver.appendChild(errBox);
      }
      console.error('[IDAI Engine]', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
