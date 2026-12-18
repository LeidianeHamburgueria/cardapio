/* ==========================================================================
   CONFIG & HELPERS — Carregamento de dados (HTTP + fallback offline file://)
   ========================================================================== */

window.TacaApp = window.TacaApp || {};

(function (App) {
  async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ao carregar ${path}`);
    }
    return response.json();
  }

  async function loadAppData() {
    const canFetch = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    if (canFetch) {
      try {
        const [config, menu] = await Promise.all([
          loadJson('./data/config.json'),
          loadJson('./data/cardapio.json'),
        ]);
        return { config, menu };
      } catch (err) {
        console.warn('[Taca Bacon] Usando dados fallback locais:', err.message);
      }
    }

    if (window.TACA_FALLBACK_DATA) {
      return window.TACA_FALLBACK_DATA;
    }

    throw new Error('Dados do cardápio não encontrados.');
  }

  function formatPrice(value) {
    if (value === null || value === undefined || value === '') {
      return 'A definir';
    }
    const num = Number(value);
    if (Number.isNaN(num)) return 'A definir';
    return `R$ ${num.toFixed(2).replace('.', ',')}`;
  }

  function formatPriceHtml(value) {
    if (value === null || value === undefined || value === '') {
      return `<span class="preco-definir">A DEFINIR</span>`;
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      return `<span class="preco-definir">A DEFINIR</span>`;
    }
    const [intPart, decPart] = num.toFixed(2).split('.');
    return `<small class="preco-moeda">R$</small><span class="preco-int">${intPart}</span><small class="preco-cent">,${decPart}</small>`;
  }

  function formatPriceNumber(value) {
    const num = Number(value) || 0;
    return num.toFixed(2).replace('.', ',');
  }

  function formatPriceRange(item) {
    if (item && Array.isArray(item.variants) && item.variants.length > 1) {
      const prices = item.variants
        .filter((v) => v.price !== null && v.price !== undefined && v.price !== '')
        .map((v) => Number(v.price))
        .filter((n) => !Number.isNaN(n));
      if (prices.length) {
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        if (min !== max) {
          return `${formatPrice(min)} – ${formatPrice(max)}`;
        }
        return formatPrice(min);
      }
    }
    return formatPrice(item?.price);
  }

  /* Evita quebra de "g"/"ml" em linha separada e deixa a unidade menor e elegante (ex.: 150g) */
  function formatItemTitleHtml(name) {
    const safe = escapeHtml(name || '');
    return safe.replace(
      /(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l)\b/gi,
      (_, num, unit) => `<span class="unit-keep">${num}<span class="unit-suffix">${unit.toLowerCase()}</span></span>`
    );
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Destaca gramaturas e medidas em dourado no modal ticket (como no American Bulls) */
  function highlightWeights(text) {
    const safe = escapeHtml(text);
    return safe.replace(/(\b\d+(?:[.,]\d+)?\s?(?:g|kg|ml|l|un\.?|unidades?)\b)/gi, '<span class="peso-destaque">$1</span>');
  }

  function buildWhatsAppUrl(number, message) {
    const digits = String(number || '').replace(/\D/g, '');
    const encoded = encodeURIComponent(message || '');
    return `https://wa.me/${digits}?text=${encoded}`;
  }

  function getIconSvg(type) {
    const icons = {
      can: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="7" y="4" width="10" height="16" rx="2"/><path d="M9 4V2.5h6V4M7 9h10M7 15h10"/></svg>',
      glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 4h12l-1.5 16h-9L6 4Z"/><path d="M7 10h10M15 4l2-2"/></svg>',
      bottle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 2h4v4l2.5 3.5V20a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V9.5L10 6V2Z"/><path d="M7.5 13h9"/></svg>',
      drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11Z"/></svg>',
      addon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></svg>',
    };
    return icons[type] || icons.addon;
  }

  function renderBadgeHtml(item) {
    if (!item || !item.badge) return '';
    if (item.badgeType === 'new') {
      return `<div class="badge-new"><span>${escapeHtml(item.badge)}</span></div>`;
    }
    return `<div class="badge-champion"><span>★</span><span>${escapeHtml(item.badge)}</span></div>`;
  }

  App.config = {
    loadAppData,
    formatPrice,
    formatPriceHtml,
    formatPriceNumber,
    formatPriceRange,
    formatItemTitleHtml,
    escapeHtml,
    highlightWeights,
    buildWhatsAppUrl,
    getIconSvg,
    renderBadgeHtml,
  };
})(window.TacaApp);
