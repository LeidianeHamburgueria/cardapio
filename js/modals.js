/* ==========================================================================
   MODAIS & GAVETA — Ticket de Detalhes, Lista Rápida, Unidade/Pedido, Drawer
   ========================================================================== */

window.TacaApp = window.TacaApp || {};

(function (App) {
  function initModals(config, menu, { onSelectItemFromQuickList }) {
    const {
      formatPrice,
      formatPriceRange,
      formatItemTitleHtml,
      escapeHtml,
      highlightWeights,
      buildWhatsAppUrl,
      getIconSvg,
      renderBadgeHtml,
    } = App.config;

    const veils = {
      detail: document.querySelector('[data-modal="detail"]'),
      quicklist: document.querySelector('[data-modal="quicklist"]'),
      unit: document.querySelector('[data-modal="unit"]'),
      privacy: document.querySelector('[data-modal="privacy"]'),
    };

    const drawer = document.querySelector('[data-drawer]');
    const drawerBackdrop = document.querySelector('[data-drawer-backdrop]');
    const drawerOpenBtn = document.querySelector('[data-open-drawer]');
    const quicklistSearch = document.querySelector('[data-quicklist-search]');
    const quicklistBody = document.querySelector('[data-quicklist-body]');
    const unitBody = document.querySelector('[data-unit-body]');
    const drawerAddressBody = document.querySelector('[data-drawer-address-body]');
    const drawerAddressToggle = document.querySelector('[data-drawer-address-toggle]');

    let activeModal = null;

    function lockBody(locked) {
      document.body.style.overflow = locked ? 'hidden' : '';
    }

    function openModal(key) {
      closeAllModals();
      closeDrawer();
      const el = veils[key];
      if (!el) return;
      el.hidden = false;
      activeModal = key;
      lockBody(true);
    }

    function closeAllModals() {
      Object.values(veils).forEach((el) => {
        if (el) el.hidden = true;
      });
      activeModal = null;
      if (!drawer?.classList.contains('is-open')) {
        lockBody(false);
      }
    }

    function openDrawer() {
      closeAllModals();
      if (!drawer || !drawerBackdrop) return;
      drawerBackdrop.hidden = false;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      drawerOpenBtn?.setAttribute('aria-expanded', 'true');
      lockBody(true);
    }

    function closeDrawer() {
      if (!drawer || !drawerBackdrop) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      drawerBackdrop.hidden = true;
      drawerOpenBtn?.setAttribute('aria-expanded', 'false');
      if (!activeModal) lockBody(false);
    }

    /* 1) Modal Ticket de Detalhes */
    function openItemDetail(item, category) {
      if (!item || !veils.detail) return;
      const mediaBox = veils.detail.querySelector('[data-detail-media]');
      const catEl = veils.detail.querySelector('[data-detail-cat]');
      const titleEl = veils.detail.querySelector('[data-detail-title]');
      const descEl = veils.detail.querySelector('[data-detail-desc]');
      const variantsEl = veils.detail.querySelector('[data-detail-variants]');
      const priceEl = veils.detail.querySelector('[data-detail-price]');
      const measureEl = veils.detail.querySelector('[data-detail-measure]');
      const waEl = veils.detail.querySelector('[data-detail-wa]');
      const app99El = veils.detail.querySelector('[data-detail-99]');

      const imgClass = item.cutout
        ? 'is-cutout'
        : item.imageTreatment === 'crop-letterbox'
        ? 'img-crop-letterbox'
        : '';
      const gallery = Array.isArray(item.gallery) && item.gallery.length > 1 ? item.gallery : null;

      if (item.image) {
        const thumbsHtml = gallery
          ? `<div class="modal-ticket__thumbs">${gallery
              .map(
                (src, idx) =>
                  `<button type="button" class="modal-ticket__thumb ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${escapeHtml(src)}" aria-label="Ver foto ${idx + 1}"><img src="${escapeHtml(src)}" alt=""></button>`
              )
              .join('')}</div>`
          : '';

        mediaBox.innerHTML = `
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="${imgClass}" data-detail-main-img>
          ${item.badge ? `<div class="cl-card__badge">${renderBadgeHtml(item)}</div>` : ''}
          ${thumbsHtml}
        `;

        if (gallery) {
          mediaBox.querySelectorAll('[data-thumb-src]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const mainImg = mediaBox.querySelector('[data-detail-main-img]');
              if (mainImg) {
                mainImg.src = btn.dataset.thumbSrc;
                mainImg.classList.toggle('is-cutout', btn.dataset.thumbSrc.endsWith('.png'));
              }
              mediaBox.querySelectorAll('[data-thumb-src]').forEach((b) => b.classList.remove('is-active'));
              btn.classList.add('is-active');
            });
          });
        }
      } else {
        mediaBox.innerHTML = `
          <div class="stage-medallion">
            ${getIconSvg(item.icon || 'addon')}
            <span>${escapeHtml(category?.title || 'CARDÁPIO')}</span>
          </div>
        `;
      }

      catEl.textContent = `${category?.number || ''} · ${category?.title || ''}`.trim();
      titleEl.innerHTML = formatItemTitleHtml(item.name);
      descEl.innerHTML = highlightWeights(item.description || '');

      const unit = config.units?.[0] || {};
      const waNumber = unit.whatsapp || config.contact?.whatsappNumber || '';

      const applySelection = (selPrice, selLabel, selImage) => {
        priceEl.textContent = formatPrice(selPrice);
        measureEl.textContent = selLabel || item.measure || '';
        const variantSuffix = selLabel && Array.isArray(item.variants) && item.variants.length ? ` (${selLabel})` : '';
        const priceNote = selPrice !== null && selPrice !== undefined ? ` — ${formatPrice(selPrice)}` : '';
        const msg = `${config.contact?.whatsappDefaultMessage || 'Olá!'} Gostaria de pedir: ${item.name}${variantSuffix}${priceNote}.`;
        waEl.href = buildWhatsAppUrl(waNumber, msg);

        if (selImage) {
          const mainImg = mediaBox.querySelector('[data-detail-main-img]');
          if (mainImg && mainImg.getAttribute('src') !== selImage) {
            mainImg.classList.add('is-swapping');
            const swap = () => {
              mainImg.src = selImage;
              mainImg.classList.toggle('is-cutout', selImage.endsWith('.png'));
              requestAnimationFrame(() => mainImg.classList.remove('is-swapping'));
            };
            setTimeout(swap, 120);
          }
        }
      };

      const variants = Array.isArray(item.variants) && item.variants.length ? item.variants : null;
      if (variantsEl && variants) {
        variantsEl.hidden = false;
        variantsEl.innerHTML = `
          <p class="modal-ticket__variants-label">${variants.length > 1 ? 'ESCOLHA O TAMANHO / OPÇÃO' : 'OPÇÃO DISPONÍVEL'}</p>
          <div class="modal-ticket__variants-grid">
            ${variants
              .map(
                (v, idx) => `
                <button type="button" class="variant-chip ${idx === 0 ? 'is-active' : ''}" data-variant-idx="${idx}">
                  <span class="variant-chip__label">${escapeHtml(v.label)}</span>
                  <strong class="variant-chip__price">${formatPrice(v.price)}</strong>
                </button>
              `
              )
              .join('')}
          </div>
        `;
        variantsEl.querySelectorAll('[data-variant-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const v = variants[Number(btn.dataset.variantIdx)];
            if (!v) return;
            variantsEl.querySelectorAll('[data-variant-idx]').forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            applySelection(v.price, v.label, v.image || item.image);
          });
        });
        applySelection(variants[0].price, variants[0].label, variants[0].image || item.image);
      } else {
        if (variantsEl) {
          variantsEl.hidden = true;
          variantsEl.innerHTML = '';
        }
        applySelection(item.price, item.measure || '', item.image);
      }

      if (app99El) {
        app99El.href = unit.delivery99Url || config.contact?.delivery99Url || '#';
      }

      openModal('detail');
    }

    /* 2) Modal Lista Rápida (Comanda estilo Papel Creme) */
    const ADDON_GROUP_LABELS = {
      CARNES: 'Carnes & Proteínas',
      QUEIJOS: 'Queijos',
      MOLHOS: 'Molhos & Geleias',
      COMPLEMENTOS: 'Complementos',
      SALADAS: 'Saladas & Frescos',
    };

    function renderQuickList(filterQuery = '') {
      if (!quicklistBody) return;
      const q = filterQuery.trim().toLowerCase();

      const html = menu.categories
        .map((cat) => {
          const matched = cat.items.filter((item) => {
            if (!q) return true;
            const groupText = (ADDON_GROUP_LABELS[item.badge] || item.badge || '').toLowerCase();
            return (
              item.name.toLowerCase().includes(q) ||
              (item.description || '').toLowerCase().includes(q) ||
              cat.title.toLowerCase().includes(q) ||
              groupText.includes(q)
            );
          });

          if (!matched.length) return '';

          const isGroupedAddons = cat.id === 'adicionais';
          let lastGroup = null;
          const rows = matched
            .map((item) => {
              let subHead = '';
              if (isGroupedAddons) {
                const gk = item.badge || 'OUTROS';
                if (gk !== lastGroup) {
                  lastGroup = gk;
                  subHead = `<p class="receipt-subcat">${escapeHtml(ADDON_GROUP_LABELS[gk] || gk)}</p>`;
                }
              }
              return `${subHead}
              <button type="button" class="receipt-row" data-receipt-item="${escapeHtml(item.id)}">
                <span class="receipt-row__name">${escapeHtml(item.name)}${Array.isArray(item.variants) && item.variants.length > 1 ? ` <em class="receipt-row__meta">(${escapeHtml(item.measure || '')})</em>` : ''}</span>
                <span class="receipt-row__dots" aria-hidden="true"></span>
                <span class="receipt-row__price">${formatPriceRange(item)}</span>
              </button>
            `;
            })
            .join('');

          return `
            <div class="receipt-cat">
              <h4 class="receipt-cat__title">${escapeHtml(cat.number)} · ${escapeHtml(cat.title)}</h4>
              ${rows}
            </div>
          `;
        })
        .join('');

      quicklistBody.innerHTML =
        html || '<p style="text-align:center;padding:1.5rem 0;color:#6b5537;">Nenhum item encontrado para essa busca.</p>';

      quicklistBody.querySelectorAll('[data-receipt-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const itemId = btn.dataset.receiptItem;
          closeAllModals();
          if (typeof onSelectItemFromQuickList === 'function') {
            onSelectItemFromQuickList(itemId);
          }
        });
      });
    }

    function openQuickList() {
      if (quicklistSearch) quicklistSearch.value = '';
      renderQuickList('');
      openModal('quicklist');
      setTimeout(() => quicklistSearch?.focus(), 80);
    }

    /* 3) Modal Unidade & Pedido + Endereço na Gaveta */
    function renderUnits() {
      const units = config.units || [];
      if (unitBody) {
        unitBody.innerHTML = units
          .map((u) => {
            const waUrl = buildWhatsAppUrl(
              u.whatsapp || config.contact?.whatsappNumber,
              config.contact?.whatsappDefaultMessage
            );
            const delivery99Url = u.delivery99Url || config.contact?.delivery99Url || '#';
            const mapsUrl = u.mapsUrl || config.contact?.googleMapsUrl || '#';
            const phoneLine = u.phoneDisplay ? `<br><strong>Telefone / WhatsApp:</strong> ${escapeHtml(u.phoneDisplay)}` : '';
            return `
              <div class="unit-card">
                <p class="eyebrow">${escapeHtml(u.badge || 'UNIDADE')}</p>
                <h4 class="unit-card__title">${escapeHtml(u.name)}</h4>
                <p class="unit-card__info">
                  ${escapeHtml(u.address)}<br>
                  <strong>Horário:</strong> ${escapeHtml(u.hours)}${phoneLine}
                </p>
                <div class="unit-card__actions">
                  <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cta">
                    PEDIR NO WHATSAPP
                  </a>
                  <a href="${escapeHtml(delivery99Url)}" target="_blank" rel="noopener noreferrer" class="btn-ticket">
                    <span class="btn-ticket__body">PEDIR NA 99FOOD</span>
                    <span class="btn-ticket__stub" aria-hidden="true">&rarr;</span>
                  </a>
                </div>
                <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="unit-card__map">
                  Ver no Google / Como chegar &rarr;
                </a>
              </div>
            `;
          })
          .join('');
      }

      if (drawerAddressBody && units[0]) {
        const u = units[0];
        const mapsUrl = u.mapsUrl || config.contact?.googleMapsUrl || '#';
        drawerAddressBody.innerHTML = `
          <p><strong>${escapeHtml(u.name)}</strong></p>
          <p>${escapeHtml(u.address)}</p>
          ${u.phoneDisplay ? `<p style="margin-top:0.35rem;"><strong>Tel/WhatsApp:</strong> ${escapeHtml(u.phoneDisplay)}</p>` : ''}
          <p style="margin-top:0.35rem;color:var(--accent-main);">${escapeHtml(u.hours)}</p>
          <p style="margin-top:0.55rem;"><a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="unit-card__map">Abrir no Google / Como chegar &rarr;</a></p>
        `;
      }
    }

    renderUnits();

    /* Event listeners globais dos modais e gaveta */
    quicklistSearch?.addEventListener('input', (e) => renderQuickList(e.target.value));

    document.querySelectorAll('[data-open-quicklist]').forEach((btn) => {
      btn.addEventListener('click', openQuickList);
    });

    document.querySelector('[data-drawer-quicklist]')?.addEventListener('click', () => {
      closeDrawer();
      openQuickList();
    });

    document.querySelectorAll('[data-open-unit]').forEach((btn) => {
      btn.addEventListener('click', () => openModal('unit'));
    });

    document.querySelectorAll('[data-open-privacy]').forEach((btn) => {
      btn.addEventListener('click', () => openModal('privacy'));
    });

    drawerOpenBtn?.addEventListener('click', openDrawer);
    document.querySelector('[data-close-drawer]')?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', closeDrawer);

    document.querySelectorAll('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    drawerAddressToggle?.addEventListener('click', () => {
      const expanded = drawerAddressToggle.getAttribute('aria-expanded') === 'true';
      drawerAddressToggle.setAttribute('aria-expanded', String(!expanded));
      if (drawerAddressBody) drawerAddressBody.hidden = expanded;
    });

    Object.values(veils).forEach((veil) => {
      if (!veil) return;
      veil.addEventListener('click', (e) => {
        if (e.target === veil) closeAllModals();
      });
      veil.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', closeAllModals);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        closeDrawer();
      }
    });

    return {
      openItemDetail,
      openQuickList,
      openUnitModal: () => openModal('unit'),
      closeAllModals,
      closeDrawer,
    };
  }

  App.modals = { initModals };
})(window.TacaApp);
