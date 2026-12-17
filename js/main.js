/* ==========================================================================
   MAIN BOOTSTRAP — Hidratação da Marca + Conexão dos Módulos
   ========================================================================== */

(function (App) {
  function hydrateBrand(config) {
    const { escapeHtml, buildWhatsAppUrl } = App.config;
    const brand = config.brand || {};
    const contact = config.contact || {};
    const unit = config.units?.[0] || {};

    if (brand.theme) {
      document.documentElement.dataset.theme = brand.theme;
    }

    const setText = (selector, text) => {
      if (!text) return;
      document.querySelectorAll(selector).forEach((el) => {
        el.textContent = text;
      });
    };

    setText('[data-brand-top]', brand.shortTop);
    setText('[data-brand-bottom]', brand.shortBottom);
    setText('[data-hero-eyebrow]', brand.heroEyebrow);
    setText('[data-hero-headline]', brand.heroHeadline);
    setText('[data-hero-subtitle]', brand.heroSubtitle);
    setText('[data-footer-tagline]', brand.tagline);
    setText('[data-unit-short]', unit.shortName || 'UBERABA');
    setText('[data-unit-banner]', (brand.name || 'TACA BACON').toUpperCase());
    setText('[data-rating-score]', brand.ratingScore);
    setText('[data-rating-max]', brand.ratingOutOf);
    setText('[data-rating-caption]', brand.ratingCaption);
    setText('[data-footer-address]', unit.address);

    const waHref = buildWhatsAppUrl(unit.whatsapp || contact.whatsappNumber, contact.whatsappDefaultMessage);
    document.querySelectorAll('[data-whatsapp-link]').forEach((a) => {
      a.href = waHref;
    });

    const app99Href = unit.delivery99Url || contact.delivery99Url || '#';
    document.querySelectorAll('[data-99-link]').forEach((a) => {
      a.href = app99Href;
    });

    const googleHref = unit.mapsUrl || contact.googleProfileUrl || contact.googleReviewUrl || '#';
    document.querySelectorAll('[data-google-link]').forEach((a) => {
      a.href = googleHref;
    });

    const reviewLink = document.querySelector('[data-review-link]');
    if (reviewLink) {
      reviewLink.href = unit.reviewUrl || contact.googleReviewUrl || googleHref;
    }

    ['instagram', 'facebook', 'tiktok'].forEach((net) => {
      const url = contact[`${net}Url`];
      document.querySelectorAll(`[data-social="${net}"]`).forEach((a) => {
        if (url) a.href = url;
      });
    });

    /* Seção Destaques / Diferenciais (com atalho direto para o cardápio) */
    const highlightsGrid = document.querySelector('[data-highlights-grid]');
    if (highlightsGrid && Array.isArray(config.highlights)) {
      highlightsGrid.innerHTML = config.highlights
        .map(
          (h) => `
          <article class="award-card reveal">
            <span class="award-card__tag">${escapeHtml(h.tag)}</span>
            <h3 class="award-card__title">${escapeHtml(h.title)}</h3>
            <p class="award-card__sub">${escapeHtml(h.subtitle)}</p>
            <p class="award-card__desc">${escapeHtml(h.description)}</p>
            ${
              h.targetCategory && h.ctaLabel
                ? `<a href="#cardapio" class="award-card__cta" data-jump-category="${escapeHtml(h.targetCategory)}">${escapeHtml(h.ctaLabel)} <span aria-hidden="true">&rarr;</span></a>`
                : ''
            }
          </article>
        `
        )
        .join('');
    }
  }

  async function bootstrap() {
    try {
      const { config, menu } = await App.config.loadAppData();
      hydrateBrand(config);

      const interactions = App.interactions.initInteractions();
      let menuController = null;

      const modals = App.modals.initModals(config, menu, {
        onSelectItemFromQuickList: (itemId) => menuController?.focusItem(itemId),
      });

      menuController = App.menu.initMenu(menu, config, {
        onOpenItem: modals.openItemDetail,
        onTicketTear: interactions.triggerTicketTear,
        onRegisterReveals: interactions.registerReveals,
      });

      /* Re-observa cards de destaque injetados dinamicamente */
      interactions.registerReveals(document.querySelectorAll('.award-card.reveal'));

      /* Atalhos de categoria no rodapé/fechamento (ex.: PORÇÕES ->) */
      document.querySelectorAll('[data-jump-category]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          menuController?.jumpToCategory(el.dataset.jumpCategory);
        });
      });

      /* Deep-link direto para #cardapio se vier pela URL */
      if (window.location.hash === '#cardapio') {
        setTimeout(() => {
          document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
        }, 700);
      }
    } catch (error) {
      console.error('[Taca Bacon] Erro ao inicializar aplicação:', error);
      document.getElementById('loader')?.classList.add('is-done');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window.TacaApp);
