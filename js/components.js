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

  function resolveHref(href) {
    if (!href) return '#';
    const str = String(href).trim();
    if (str === '#' || /^(https?:)?\/\//i.test(str) || str.startsWith('#')) {
      return str;
    }
    return encodeURI(str.replace(/^\.\//, ''));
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

  function renderNavbar(siteConfig, activePage, container) {
    if (!container || !siteConfig) return;
    container.textContent = '';

    const nav = document.createElement('nav');
    nav.className = 'navbar navbar-expand-lg';

    const fluid = document.createElement('div');
    fluid.className = 'container-fluid';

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
    fluid.appendChild(brand);
    fluid.appendChild(toggler);
    fluid.appendChild(collapse);
    nav.appendChild(fluid);
    container.appendChild(nav);
  }

  function renderFooter(siteConfig, container) {
    if (!container || !siteConfig) return;
    container.textContent = '';

    const footer = document.createElement('footer');
    const p = document.createElement('p');
    p.textContent = siteConfig.footerText || '© IDAI: Inspiring Trust Through Innovation. All rights reserved.';
    footer.appendChild(p);
    container.appendChild(footer);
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

  window.IDAIComponents = {
    safeAssetPath,
    resolveHref,
    appendFormattedText,
    wrapCentered,
    renderNavbar,
    renderFooter,
    renderBlock,
    renderBlocks
  };
})();
