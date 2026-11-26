const SAFE_INLINE_TAGS = new Set(['STRONG', 'B', 'EM', 'I', 'BR', 'U', 'SMALL', 'SPAN']);

export function safeAssetPath(rawPath) {
  if (!rawPath) return '';
  if (/^https?:\/\//i.test(rawPath)) return rawPath;
  return encodeURI(String(rawPath).replace(/^\.\//, ''));
}

export async function fetchJSON(path) {
  const response = await fetch(safeAssetPath(path), { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Failed to fetch JSON (${response.status}): ${path}`);
  }
  return response.json();
}

export function appendFormattedText(targetEl, htmlString) {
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
        const el = document.createElement(tag.toLowerCase());
        for (const child of node.childNodes) {
          el.appendChild(cloneSafeNode(child));
        }
        return el;
      }
      const span = document.createDocumentFragment();
      for (const child of node.childNodes) {
        span.appendChild(cloneSafeNode(child));
      }
      return span;
    }
    return document.createTextNode('');
  }

  for (const child of root.childNodes) {
    targetEl.appendChild(cloneSafeNode(child));
  }
}

export function renderNavbar(activeHref, config, targetEl) {
  if (!targetEl || !config) return;
  targetEl.textContent = '';

  const nav = document.createElement('nav');
  nav.className = 'navbar navbar-expand-lg';

  const container = document.createElement('div');
  container.className = 'container-fluid';

  const brand = document.createElement('a');
  brand.className = 'navbar-brand';
  brand.href = config.brandHref || '#';
  brand.textContent = config.brandTitle || '🌐 Imagine the Directions of AI';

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

  const ul = document.createElement('ul');
  ul.className = 'navbar-nav ms-auto';

  (config.navLinks || []).forEach((item) => {
    const li = document.createElement('li');
    li.className = 'nav-item';

    const a = document.createElement('a');
    const isActive = item.href.toLowerCase() === String(activeHref || '').toLowerCase();
    a.className = isActive ? 'nav-link special' : 'nav-link';
    a.href = isActive ? '#' : safeAssetPath(item.href);
    a.textContent = item.label;

    li.appendChild(a);
    ul.appendChild(li);
  });

  collapse.appendChild(ul);
  container.appendChild(brand);
  container.appendChild(toggler);
  container.appendChild(collapse);
  nav.appendChild(container);
  targetEl.appendChild(nav);
}

export function renderFooter(config, targetEl) {
  if (!targetEl || !config) return;
  targetEl.textContent = '';

  const footer = document.createElement('footer');
  const p = document.createElement('p');
  p.textContent = config.footerText || '© IDAI: Inspiring Trust Through Innovation. All rights reserved.';
  footer.appendChild(p);
  targetEl.appendChild(footer);
}

function wrapCentered(el, centered) {
  if (!centered) return el;
  const center = document.createElement('center');
  center.appendChild(el);
  return center;
}

export function renderBlock(block, context = {}) {
  if (!block || !block.type) return null;

  switch (block.type) {
    case 'audio': {
      const audio = document.createElement('audio');
      if (block.id) audio.id = block.id;
      audio.autoplay = true;
      audio.loop = true;
      audio.muted = true;
      const source = document.createElement('source');
      source.src = safeAssetPath(block.src);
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
      img.src = safeAssetPath(block.logoSrc);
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
      const allowedTags = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
      const tag = allowedTags.has(String(block.tag).toLowerCase()) ? String(block.tag).toLowerCase() : 'h2';
      const h = document.createElement(tag);
      appendFormattedText(h, block.html);
      return wrapCentered(h, block.centered);
    }

    case 'image': {
      const img = document.createElement('img');
      img.src = safeAssetPath(block.src);
      img.alt = block.alt || '';
      img.loading = 'lazy';
      if (block.width) img.setAttribute('width', block.width);
      if (block.id) img.id = block.id;

      let node = img;
      if (block.linkHref) {
        const a = document.createElement('a');
        a.href = block.linkHref;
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
      appendFormattedText(p, block.html);
      return p;
    }

    case 'span': {
      const frag = document.createDocumentFragment();
      const span = document.createElement('span');
      appendFormattedText(span, block.html);
      frag.appendChild(span);
      frag.appendChild(document.createElement('br'));
      frag.appendChild(document.createElement('br'));
      return frag;
    }

    case 'blockquote': {
      const bq = document.createElement('blockquote');
      appendFormattedText(bq, block.html);
      return bq;
    }

    case 'list': {
      const list = document.createElement(block.ordered ? 'ol' : 'ul');
      if (block.className) list.className = block.className;
      (block.items || []).forEach((item) => {
        if (item.type === 'li') {
          const li = document.createElement('li');
          appendFormattedText(li, item.html);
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
      form.action = block.action || '#';
      const btn = document.createElement('button');
      btn.type = 'submit';
      if (block.buttonStyle) btn.setAttribute('style', block.buttonStyle);
      btn.textContent = block.buttonText || 'Explore';
      const inner = block.centered ? wrapCentered(btn, true) : btn;
      form.appendChild(inner);
      return form;
    }

    case 'formButton': {
      const form = document.createElement('form');
      form.action = block.action || '#';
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
      a.href = block.href || '#';
      if (block.className) a.className = block.className;
      a.textContent = block.text || 'Explore';
      return wrapCentered(a, block.centered);
    }

    case 'exploreButtons': {
      const div = document.createElement('div');
      div.className = 'explore-container';
      (block.buttons || []).forEach((btn) => {
        const a = document.createElement('a');
        a.href = safeAssetPath(btn.href);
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
          String(link.pageKey || link.href).toLowerCase() ===
          String(context.activePage || '').toLowerCase();
        const a = document.createElement('a');
        a.href = isActive ? '#' : safeAssetPath(link.href);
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

export function renderBlocks(blocks, container, context = {}) {
  if (!container || !Array.isArray(blocks)) return;
  container.textContent = '';
  const frag = document.createDocumentFragment();
  blocks.forEach((block) => {
    const el = renderBlock(block, context);
    if (el) frag.appendChild(el);
  });
  container.appendChild(frag);
}

export async function initStandardPage({
  jsonPaths,
  activePage,
  navSelector = '#app-navbar',
  mainSelector = '#main-content-receiver',
  footerSelector = '#app-footer'
}) {
  const navEl = document.querySelector(navSelector);
  const mainEl = document.querySelector(mainSelector);
  const footerEl = document.querySelector(footerSelector);

  try {
    const [siteConfig, ...datasets] = await Promise.all([
      fetchJSON('data/site-config.json'),
      ...jsonPaths.map((p) => fetchJSON(p))
    ]);

    renderNavbar(activePage, siteConfig, navEl);

    const mergedBlocks = [];
    datasets.forEach((data) => {
      if (Array.isArray(data.blocks)) {
        mergedBlocks.push(...data.blocks);
      }
    });

    renderBlocks(mergedBlocks, mainEl, { siteConfig, activePage });
    renderFooter(siteConfig, footerEl);
    return { siteConfig, datasets };
  } catch (err) {
    if (mainEl) {
      const errorBox = document.createElement('div');
      errorBox.className = 'section';
      const p = document.createElement('p');
      p.textContent = `Unable to load IDAI Universe content: ${err.message}`;
      errorBox.appendChild(p);
      mainEl.textContent = '';
      mainEl.appendChild(errorBox);
    }
    throw err;
  }
}
