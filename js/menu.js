/* ==========================================================================
   MENU ENGINE DUAL RESPONSIVO — Fiel ao American Bulls!
   • Tela Larga (width/height >= 1): Palco Desktop 100dvh em destaque (1 item por vez,
     scroll sincronizado, < >, régua de 11 traços visíveis, overlay SEÇÕES)
   • Tela Estreita / Mobile (width/height < 1): Lista vertical com barra sticky de pílulas
   ========================================================================== */

window.TacaApp = window.TacaApp || {};

(function (App) {
  const RULER_TICKS = 11;
  const ADDON_GROUP_LABELS = {
    CARNES: 'Carnes & Proteínas',
    QUEIJOS: 'Queijos',
    MOLHOS: 'Molhos & Geleias',
    COMPLEMENTOS: 'Complementos',
    SALADAS: 'Saladas & Frescos',
  };

  function getAddonGroupLabel(key) {
    return ADDON_GROUP_LABELS[key] || key || 'Outros';
  }

  function smoothStep(e0, e1, x) {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  function initMenu(menuData, configData, { onOpenItem, onTicketTear, onRegisterReveals }) {
    const {
      formatPriceHtml,
      formatItemTitleHtml,
      escapeHtml,
      highlightWeights,
      getIconSvg,
      renderBadgeHtml,
    } = App.config;

    const hubEl = document.getElementById('cardapio');
    const pillsWrap = document.querySelector('[data-category-pills]');
    const chaptersWrap = document.querySelector('[data-menu-chapters]');

    /* Elementos do Palco Desktop 100dvh */
    const stageTrackEl = document.querySelector('[data-stage-track]');
    const stageMesaEl = document.querySelector('[data-stage-mesa]');
    const stageVeilEl = document.querySelector('[data-stage-veil]');
    const stageCatNameEl = document.querySelector('[data-stage-cat-name]');
    const stageCatCounterEl = document.querySelector('[data-stage-cat-counter]');
    const stageNoticeEl = document.querySelector('[data-stage-notice]');
    const stageNoticeTitleEl = document.querySelector('[data-stage-notice-title]');
    const stageNoticeTextEl = document.querySelector('[data-stage-notice-text]');
    const stageBadgeEl = document.querySelector('[data-stage-badge]');
    const stageInfoEl = document.querySelector('[data-stage-info]');
    const stageNameEl = document.querySelector('[data-stage-name]');
    const stageDescEl = document.querySelector('[data-stage-desc]');
    const stagePriceEl = document.querySelector('[data-stage-price]');
    const stageMeasureEl = document.querySelector('[data-stage-measure]');
    const stagePrevBtn = document.querySelector('[data-stage-prev]');
    const stageNextBtn = document.querySelector('[data-stage-next]');
    const stageDetailBtn = document.querySelector('[data-stage-detail]');
    const stageCtaWrapEl = document.querySelector('.stage-cta-wrap');

    /* Régua lateral de 11 traços visíveis */
    const rulerCurrentEl = document.querySelector('[data-ruler-current]');
    const rulerTotalEl = document.querySelector('[data-ruler-total]');
    const rulerTicksEl = document.querySelector('[data-ruler-ticks]');

    /* Overlay SEÇÕES (CATEGORIA X DE 6 v) */
    const catOverlayEl = document.querySelector('[data-cat-overlay]');
    const catOverlayListEl = document.querySelector('[data-cat-overlay-list]');
    const openCatOverlayBtn = document.querySelector('[data-open-cat-overlay]');
    const closeCatOverlayBtn = document.querySelector('[data-close-cat-overlay]');

    const allEntries = [];
    const catStartIndex = {};
    menuData.categories.forEach((cat, catIdx) => {
      catStartIndex[cat.id] = allEntries.length;
      cat.items.forEach((item) => {
        allEntries.push({ item, category: cat, catIndex: catIdx });
      });
    });

    /* No Palco Desktop (tela larga), exibimos somente categorias com fotos (01..07 = 51 itens).
       Os 08 Adicionais (sem foto) ficam organizados em uma seção de lista dedicada no final da página! */
    const stageCategories = menuData.categories.filter((cat) => cat.id !== 'adicionais');
    const stageEntries = [];
    const stageCatStartIndex = {};
    stageCategories.forEach((cat, stageCatIdx) => {
      stageCatStartIndex[cat.id] = stageEntries.length;
      cat.items.forEach((item) => {
        stageEntries.push({ item, category: cat, catIndex: stageCatIdx });
      });
    });

    const totalStageItems = stageEntries.length;
    const totalStageCats = stageCategories.length;
    const totalCats = menuData.categories.length;
    const desktopAddonsBodyEl = document.querySelector('[data-desktop-addons-body]');
    const desktopAddonsSecEl = document.querySelector('[data-desktop-addons]');

    let currentMode = null; /* 'palco' | 'lista' */
    let activeIndex = 0;
    let targetProgress = 0;
    let displayProgress = 0;
    let lastRenderedHudIdx = -1;
    let stageItemNodes = [];
    let rafId = null;
    let infoRevealTimer = null;
    let jumpTimer = null;
    let categoryLockUntil = 0;
    let catLockIdleTimer = null;
    let lastActivePillCat = null;
    let pillSpyRaf = null;

    /* ========================================================================
       1) DETECÇÃO RESPONSIVA DUAL (Aspect-Ratio < 1 => Lista | >= 1 => Palco)
       ======================================================================== */
    function shouldUseStageMode() {
      const ratio = window.innerWidth / Math.max(1, window.innerHeight);
      return ratio >= 1 && window.innerWidth >= 760;
    }

    function applyViewportMode(preservePosition) {
      const nextMode = shouldUseStageMode() ? 'palco' : 'lista';
      if (nextMode === currentMode) {
        if (currentMode === 'palco') {
          syncTargetFromScroll();
          renderStageFrame(true);
        }
        return;
      }

      const wasInsideMenu =
        preservePosition &&
        hubEl &&
        hubEl.getBoundingClientRect().top < window.innerHeight * 0.7 &&
        hubEl.getBoundingClientRect().bottom > window.innerHeight * 0.3;

      currentMode = nextMode;
      document.documentElement.classList.toggle('modo-palco', nextMode === 'palco');
      document.documentElement.classList.toggle('modo-lista', nextMode === 'lista');

      if (nextMode === 'palco') {
        closeCatOverlay();
        ensureStageTrackSizing();
        if (wasInsideMenu) {
          const curItemId = allEntries[activeIndex]?.item?.id;
          const mappedStageIdx = stageEntries.findIndex((e) => e.item.id === curItemId);
          jumpStageInstant(mappedStageIdx >= 0 ? mappedStageIdx : Math.min(activeIndex, totalStageItems - 1));
        } else {
          syncTargetFromScroll();
          displayProgress = targetProgress;
        }
        renderStageFrame(true);
        startStageLoop();
      } else {
        closeCatOverlay();
        stopStageLoop();
        const curStageEntry = stageEntries[activeIndex] || allEntries[activeIndex];
        if (wasInsideMenu && curStageEntry) {
          const el = document.getElementById(`item-${curStageEntry.item.id}`);
          if (el) {
            if (el.classList.contains('reveal-card')) el.classList.add('is-revealed');
            else el.classList.add('is-visible');
            el.scrollIntoView({ behavior: 'auto', block: 'center' });
          }
        }
      }
    }

    /* ========================================================================
       2) CONSTRUÇÃO DO MODO LISTA (Tela Estreita / Mobile)
       ======================================================================== */
    function buildListMode() {
      const totalCatsPad = String(totalCats).padStart(2, '0');

      if (pillsWrap) {
        pillsWrap.innerHTML = menuData.categories
          .map(
            (cat, idx) => `
            <button type="button" class="cl-pill ${idx === 0 ? 'is-active' : ''}" data-pill-cat="${escapeHtml(cat.id)}" role="tab">
              <span>${escapeHtml(cat.number)}</span>${escapeHtml(cat.title)}
            </button>
          `
          )
          .join('');

        pillsWrap.querySelectorAll('[data-pill-cat]').forEach((pill) => {
          pill.addEventListener('click', (e) => {
            if (e.detail > 0) pill.blur();
            jumpToCategory(pill.dataset.pillCat);
          });
        });
      }

      if (!chaptersWrap) return;

      chaptersWrap.innerHTML = menuData.categories
        .map((cat) => {
          const noticeHtml =
            cat.noticeTitle && cat.noticeText
              ? `<div class="cl-notice-pill"><strong>★ ${escapeHtml(cat.noticeTitle)}</strong> ${escapeHtml(cat.noticeText)}</div>`
              : '';

          const isGroupedAddons = cat.id === 'adicionais';
          let lastGroupKey = null;

          const itemsHtml = cat.items
            .map((item) => {
              const globalIndex = allEntries.findIndex((e) => e.item.id === item.id);
              const isEditorialRow = cat.layout === 'editorial-list' || !item.image;

              const hasMultiVariants = Array.isArray(item.variants) && item.variants.length > 1;
              const pricePrefixHtml = hasMultiVariants ? '<span class="price-from-label">A PARTIR DE</span>' : '';

              let groupHeadHtml = '';
              if (isGroupedAddons) {
                const groupKey = item.badge || 'OUTROS';
                if (groupKey !== lastGroupKey) {
                  lastGroupKey = groupKey;
                  const groupCount = cat.items.filter((x) => (x.badge || 'OUTROS') === groupKey).length;
                  groupHeadHtml = `
                    <div class="addon-group-head reveal" data-addon-group="${escapeHtml(groupKey)}">
                      <span class="addon-group-head__line" aria-hidden="true"></span>
                      <span class="addon-group-head__label">★ ${escapeHtml(getAddonGroupLabel(groupKey))}</span>
                      <span class="addon-group-head__count">${groupCount}</span>
                      <span class="addon-group-head__line" aria-hidden="true"></span>
                    </div>
                  `;
                }
              }

              if (isEditorialRow) {
                const detailBtnHtml = cat.hideDetails
                  ? ''
                  : `
                      <button type="button" class="btn-ticket" data-open-item="${escapeHtml(item.id)}">
                        <span class="btn-ticket__body">VER DETALHES</span>
                        <span class="btn-ticket__stub" aria-hidden="true">&rarr;</span>
                      </button>
                    `;
                const showRowTag = item.badge && !isGroupedAddons;
                return `${groupHeadHtml}
                  <article class="addon-row reveal ${cat.hideDetails ? 'addon-row--compact' : ''}" id="item-${escapeHtml(item.id)}" data-product-index="${globalIndex}">
                    <div class="addon-row__info">
                      <div class="addon-row__head">
                        <h4 class="addon-row__nome">${formatItemTitleHtml(item.name)}</h4>
                        ${showRowTag ? `<span class="addon-row__tag">${escapeHtml(item.badge)}</span>` : ''}
                      </div>
                      <p class="addon-row__desc">${escapeHtml(item.description || '')}</p>
                    </div>
                    <div class="addon-row__actions">
                      <div class="cl-card__price-group">
                        ${pricePrefixHtml}
                        <div class="cl-card__preco">${formatPriceHtml(item.price)}</div>
                        ${item.measure ? `<span class="cl-card__medida">${escapeHtml(item.measure)}</span>` : ''}
                      </div>
                      ${detailBtnHtml}
                    </div>
                  </article>
                `;
              }

              const imgLoadAttrs =
                globalIndex < 2
                  ? 'loading="eager" fetchpriority="high" decoding="async"'
                  : 'loading="lazy" decoding="async"';

              return `
                <article class="showcase-card reveal-card ${globalIndex === 0 ? 'is-focused' : ''}" id="item-${escapeHtml(item.id)}" data-product-index="${globalIndex}">
                  <div class="showcase-card__stage" data-open-item-direct="${escapeHtml(item.id)}">
                    <div class="stage__orbit-accent" aria-hidden="true"><span></span></div>
                    <div class="showcase-card__media">
                      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" ${imgLoadAttrs}>
                    </div>
                    ${item.badge ? `<div class="cl-card__badge">${renderBadgeHtml(item)}</div>` : ''}
                  </div>

                  <div class="showcase-card__body">
                    <h4 class="showcase-card__nome">${formatItemTitleHtml(item.name)}</h4>
                    <p class="showcase-card__desc">${escapeHtml(item.description || '')}</p>
                    <div class="showcase-card__foot">
                      <div class="cl-card__price-group">
                        ${pricePrefixHtml}
                        <div class="cl-card__preco">${formatPriceHtml(item.price)}</div>
                        ${item.measure ? `<span class="cl-card__medida">${escapeHtml(item.measure)}</span>` : ''}
                      </div>
                      <button type="button" class="btn-ticket" data-open-item="${escapeHtml(item.id)}">
                        <span class="btn-ticket__body">VER DETALHES</span>
                        <span class="btn-ticket__stub" aria-hidden="true">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('');

          return `
            <div class="cl-capitulo" id="cat-${escapeHtml(cat.id)}" data-chapter="${escapeHtml(cat.id)}">
              <div class="cl-cap-head reveal-head">
                <p class="cl-cap-num">CATEGORIA ${escapeHtml(cat.number)} DE ${totalCatsPad}</p>
                <h3 class="cl-cap-titulo">${escapeHtml(cat.title)}</h3>
                <div class="star-divider cl-cap-stars" aria-hidden="true">
                  <span class="star-divider__line"></span>
                  <span class="star-divider__stars">★ ★ ★</span>
                  <span class="star-divider__line"></span>
                </div>
                ${noticeHtml}
                <div class="cl-subhead"><span>${escapeHtml(cat.eyebrow || cat.title)}</span></div>
              </div>
              <div class="cl-lista-individual">
                ${itemsHtml}
              </div>
            </div>
          `;
        })
        .join('');

      chaptersWrap.querySelectorAll('[data-open-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const entry = allEntries.find((e) => e.item.id === btn.dataset.openItem);
          if (!entry) return;
          onTicketTear(btn, () => onOpenItem(entry.item, entry.category));
        });
      });

      chaptersWrap.querySelectorAll('[data-open-item-direct]').forEach((stage) => {
        stage.addEventListener('click', () => {
          const entry = allEntries.find((e) => e.item.id === stage.dataset.openItemDirect);
          if (entry) onOpenItem(entry.item, entry.category);
        });
      });

      if (typeof onRegisterReveals === 'function') {
        onRegisterReveals(chaptersWrap.querySelectorAll('.reveal, .reveal-head, .reveal-card'));
      }
    }

    /* ========================================================================
       2B) SEÇÃO DE ADICIONAIS EM LISTA NO FINAL DA PÁGINA (Modo Palco / Tela Larga)
       ======================================================================== */
    function buildDesktopAddonsSection() {
      if (!desktopAddonsBodyEl) return;
      const addonsCat = menuData.categories.find((c) => c.id === 'adicionais');
      if (!addonsCat) return;

      const groups = [];
      addonsCat.items.forEach((item) => {
        const key = item.badge || 'OUTROS';
        let grp = groups.find((g) => g.key === key);
        if (!grp) {
          grp = { key, label: getAddonGroupLabel(key), items: [] };
          groups.push(grp);
        }
        grp.items.push(item);
      });

      desktopAddonsBodyEl.innerHTML = groups
        .map(
          (grp) => `
          <div class="addons-desktop__group">
            <div class="addon-group-head reveal" data-addon-group="${escapeHtml(grp.key)}">
              <span class="addon-group-head__line" aria-hidden="true"></span>
              <span class="addon-group-head__label">★ ${escapeHtml(grp.label)}</span>
              <span class="addon-group-head__count">${grp.items.length}</span>
              <span class="addon-group-head__line" aria-hidden="true"></span>
            </div>
            <div class="addons-desktop__grid">
              ${grp.items
                .map(
                  (item) => `
                <article class="addon-row addon-row--compact reveal" id="desktop-item-${escapeHtml(item.id)}">
                  <div class="addon-row__info">
                    <div class="addon-row__head">
                      <h4 class="addon-row__nome">${formatItemTitleHtml(item.name)}</h4>
                    </div>
                    <p class="addon-row__desc">${escapeHtml(item.description || '')}</p>
                  </div>
                  <div class="addon-row__actions">
                    <div class="cl-card__price-group">
                      <div class="cl-card__preco">${formatPriceHtml(item.price)}</div>
                      ${item.measure ? `<span class="cl-card__medida">${escapeHtml(item.measure)}</span>` : ''}
                    </div>
                  </div>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
        `
        )
        .join('');

      if (typeof onRegisterReveals === 'function' && desktopAddonsSecEl) {
        onRegisterReveals(desktopAddonsSecEl.querySelectorAll('.reveal, .reveal-head'));
      }
    }

    /* ========================================================================
       3) CONSTRUÇÃO DO PALCO DESKTOP 100dvh + RÉGUA 11 TRAÇOS + OVERLAY SEÇÕES
       ======================================================================== */
    function ensureStageTrackSizing() {
      if (!stageTrackEl) return;
      stageTrackEl.style.setProperty('--stage-count', String(Math.max(1, totalStageItems - 1)));
      stageTrackEl.style.setProperty('--stage-step', '40vh');
    }

    function buildStageMode() {
      ensureStageTrackSizing();

      /* 3A) 51 containers de vitrine fotografados (categorias 01..07; Adicionais em lista dedicada abaixo!) */
      if (stageMesaEl) {
        stageMesaEl.innerHTML = stageEntries
          .map((entry, idx) => {
            const { item, category } = entry;
            if (item.image) {
              return `
                <div class="stage-item" data-stage-idx="${idx}" data-img-src="${escapeHtml(item.image)}" data-img-alt="${escapeHtml(item.name)}">
                  <img class="stage-item__img" alt="${escapeHtml(item.name)}" decoding="async">
                </div>
              `;
            }
            return `
              <div class="stage-item" data-stage-idx="${idx}">
                <div class="stage-item__medallion">
                  ${getIconSvg(item.icon || 'addon')}
                  <span>${escapeHtml(category.title)}</span>
                </div>
              </div>
            `;
          })
          .join('');

        stageItemNodes = Array.from(stageMesaEl.querySelectorAll('.stage-item'));
        stageItemNodes.forEach((node) => {
          node.addEventListener('click', () => {
            const idx = Number(node.dataset.stageIdx);
            if (idx === activeIndex && stageEntries[idx] && !stageEntries[idx].category?.hideDetails) {
              onOpenItem(stageEntries[idx].item, stageEntries[idx].category);
            }
          });
        });
      }

      /* 3B) Régua lateral direita fixa com 11 traços sempre visíveis (N° 01 | 11 traços | 51) */
      if (rulerTotalEl) {
        rulerTotalEl.textContent = String(totalStageItems).padStart(2, '0');
      }
      if (rulerTicksEl) {
        rulerTicksEl.innerHTML = Array.from({ length: RULER_TICKS }, (_, k) => {
          const mappedIdx = Math.round((k / (RULER_TICKS - 1)) * (totalStageItems - 1));
          const labelItem = stageEntries[mappedIdx]?.item?.name || `Item ${mappedIdx + 1}`;
          return `<button type="button" class="regua-tick ${k === 0 ? 'is-active' : ''}" data-regua-tick="${k}" title="${escapeHtml(labelItem)}" aria-label="Ir para item ${mappedIdx + 1} de ${totalStageItems}"></button>`;
        }).join('');

        rulerTicksEl.querySelectorAll('[data-regua-tick]').forEach((tickBtn) => {
          tickBtn.addEventListener('click', () => {
            const k = Number(tickBtn.dataset.reguaTick);
            const targetIdx = Math.round((k / (RULER_TICKS - 1)) * (totalStageItems - 1));
            goToStageIndex(targetIdx);
          });
        });
      }

      /* 3C) Overlay de categorias SEÇÕES (01..07 no palco + 08 Adicionais na lista abaixo) */
      if (catOverlayListEl) {
        catOverlayListEl.innerHTML = menuData.categories
          .map(
            (cat, idx) => `
            <button type="button" class="cat-overlay__row ${idx === 0 ? 'is-active' : ''}" data-overlay-cat="${escapeHtml(cat.id)}">
              <span class="cat-overlay__row-left">
                <span class="cat-overlay__num">${escapeHtml(cat.number)}</span>
                <span class="cat-overlay__name">${escapeHtml(cat.title)}</span>
              </span>
              <span class="cat-overlay__count">${cat.id === 'adicionais' ? `${cat.items.length} itens · Lista ↓` : `${cat.items.length} ${cat.items.length === 1 ? 'item' : 'itens'}`}</span>
            </button>
          `
          )
          .join('');

        catOverlayListEl.querySelectorAll('[data-overlay-cat]').forEach((row) => {
          row.addEventListener('click', () => {
            const catId = row.dataset.overlayCat;
            closeCatOverlay();
            jumpToCategory(catId);
          });
        });
      }

      openCatOverlayBtn?.addEventListener('click', openCatOverlay);
      closeCatOverlayBtn?.addEventListener('click', closeCatOverlay);
      catOverlayEl?.addEventListener('click', (e) => {
        if (e.target === catOverlayEl) closeCatOverlay();
      });

      /* 3D) Controles < >, Ticket VER DETALHES e teclado */
      stagePrevBtn?.addEventListener('click', () => goToStageIndex(Math.max(0, activeIndex - 1)));
      stageNextBtn?.addEventListener('click', () => goToStageIndex(Math.min(totalStageItems - 1, activeIndex + 1)));

      stageDetailBtn?.addEventListener('click', () => {
        const entry = stageEntries[activeIndex];
        if (!entry) return;
        onTicketTear(stageDetailBtn, () => onOpenItem(entry.item, entry.category));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && catOverlayEl && !catOverlayEl.hidden) {
          closeCatOverlay();
          return;
        }
        if (currentMode !== 'palco') return;
        if (catOverlayEl && !catOverlayEl.hidden) return;
        if (document.body.style.overflow === 'hidden') return;
        if (!stageTrackEl) return;

        const rect = stageTrackEl.getBoundingClientRect();
        const inStage = rect.top <= 40 && rect.bottom >= window.innerHeight - 40;
        if (!inStage) return;

        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToStageIndex(Math.min(totalStageItems - 1, activeIndex + 1));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToStageIndex(Math.max(0, activeIndex - 1));
        }
      });
    }

    function openCatOverlay() {
      if (!catOverlayEl) return;
      catOverlayEl.hidden = false;
      openCatOverlayBtn?.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeCatOverlay() {
      if (!catOverlayEl || catOverlayEl.hidden) return;
      catOverlayEl.hidden = true;
      openCatOverlayBtn?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    function preloadStageNeighbors(centerIdx) {
      for (let i = Math.max(0, centerIdx - 2); i <= Math.min(totalStageItems - 1, centerIdx + 3); i++) {
        const node = stageItemNodes[i];
        if (!node || !node.dataset.imgSrc) continue;
        const img = node.querySelector('img');
        if (img && !img.getAttribute('src')) {
          img.setAttribute('src', node.dataset.imgSrc);
        }
      }
    }

    function updateStageHUD(idx) {
      if (idx === lastRenderedHudIdx) return;
      lastRenderedHudIdx = idx;
      activeIndex = idx;

      const entry = stageEntries[idx];
      if (!entry) return;
      const { item, category, catIndex } = entry;

      preloadStageNeighbors(idx);

      /* Topo Esquerdo: categoria + aviso + selo */
      if (stageCatNameEl) {
        const nextCatLabel = `★ ${category.title.toUpperCase()} ★`;
        if (stageCatNameEl.textContent !== nextCatLabel) {
          stageCatNameEl.textContent = nextCatLabel;
          stageCatNameEl.classList.remove('is-pop');
          void stageCatNameEl.offsetWidth;
          stageCatNameEl.classList.add('is-pop');
        }
      }
      if (stageCatCounterEl) {
        stageCatCounterEl.textContent = `CATEGORIA ${catIndex + 1} DE ${totalStageCats}`;
      }
      if (stageNoticeEl) {
        /* No modo Palco Desktop o bloco de aviso ("FEITOS NA HORA") permanece oculto para um visual mais limpo */
        stageNoticeEl.hidden = true;
      }
      if (stageBadgeEl) {
        stageBadgeEl.innerHTML = item.badge ? renderBadgeHtml(item) : '';
      }

      /* Base Esquerda: texto com entrada escalonada suave */
      if (stageInfoEl) {
        const hasMultiVariants = Array.isArray(item.variants) && item.variants.length > 1;
        stageInfoEl.classList.remove('is-shown');
        if (stageNameEl) stageNameEl.innerHTML = formatItemTitleHtml(item.name);
        if (stageDescEl) stageDescEl.innerHTML = highlightWeights(item.description || '');
        if (stagePriceEl) {
          stagePriceEl.innerHTML = `${hasMultiVariants ? '<span class="price-from-label">A PARTIR DE</span>' : ''}${formatPriceHtml(item.price)}`;
        }
        if (stageMeasureEl) stageMeasureEl.textContent = item.measure || '';

        clearTimeout(infoRevealTimer);
        infoRevealTimer = setTimeout(() => {
          stageInfoEl.classList.add('is-shown');
        }, 28);
      }

      if (stageCtaWrapEl) {
        stageCtaWrapEl.hidden = Boolean(category.hideDetails);
      }

      /* Setas < > */
      if (stagePrevBtn) stagePrevBtn.disabled = idx <= 0;
      if (stageNextBtn) stageNextBtn.disabled = idx >= totalStageItems - 1;

      /* Régua de 11 traços sempre visíveis + micro-roll vertical no dígito N° */
      if (rulerCurrentEl) {
        const nextNum = String(idx + 1).padStart(2, '0');
        if (rulerCurrentEl.textContent !== nextNum) {
          rulerCurrentEl.textContent = nextNum;
          rulerCurrentEl.classList.remove('is-tick');
          void rulerCurrentEl.offsetWidth;
          rulerCurrentEl.classList.add('is-tick');
        }
      }
      if (rulerTicksEl) {
        const activeTick = Math.round((idx / Math.max(1, totalStageItems - 1)) * (RULER_TICKS - 1));
        rulerTicksEl.querySelectorAll('[data-regua-tick]').forEach((btn, k) => {
          btn.classList.toggle('is-active', k === activeTick);
        });
      }

      /* Destaque da categoria ativa no overlay SEÇÕES */
      catOverlayListEl?.querySelectorAll('[data-overlay-cat]').forEach((row) => {
        row.classList.toggle('is-active', row.dataset.overlayCat === category.id);
      });

      /* Mantém pill sincronizada caso usuário redimensione para modo lista */
      setActiveCategoryPill(category.id, false);
    }

    function syncTargetFromScroll() {
      if (!stageTrackEl || currentMode !== 'palco') return;
      const rect = stageTrackEl.getBoundingClientRect();
      const scrollable = Math.max(1, stageTrackEl.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(scrollable, -rect.top));
      targetProgress = (scrolled / scrollable) * (totalStageItems - 1);
    }

    function renderStageFrame(forceSnap) {
      if (currentMode !== 'palco' || !stageItemNodes.length) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (forceSnap || reduced || Math.abs(targetProgress - displayProgress) < 0.0009) {
        displayProgress = targetProgress;
      } else {
        displayProgress += (targetProgress - displayProgress) * 0.16;
      }

      const nearestIdx = Math.max(0, Math.min(totalStageItems - 1, Math.round(displayProgress)));
      updateStageHUD(nearestIdx);

      const shiftSpan = Math.min(window.innerWidth * 0.52, 760);

      for (let i = 0; i < stageItemNodes.length; i++) {
        const node = stageItemNodes[i];
        const d = i - displayProgress;

        if (Math.abs(d) > 1.35) {
          if (node.style.visibility !== 'hidden') {
            node.style.visibility = 'hidden';
            node.style.opacity = '0';
            node.classList.remove('is-current');
          }
          continue;
        }

        const shiftX = d * shiftSpan;
        const scale = 1 - 0.06 * Math.min(1, Math.abs(d));
        let opacity = 1;
        if (d < 0) {
          /* Sai cedo à esquerda para nunca sobrepor o texto da base esquerda */
          opacity = 1 - smoothStep(0.05, 0.36, -d);
        } else if (d > 0) {
          /* Entra suave pela direita assentando sobre o balcão */
          opacity = 1 - smoothStep(0.45, 0.96, d);
        }

        node.style.visibility = 'visible';
        node.style.opacity = opacity.toFixed(3);
        node.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(1)}px), -50%, 0) scale(${scale.toFixed(4)})`;
        node.classList.toggle('is-current', i === nearestIdx && Math.abs(d) < 0.35);
      }
    }

    function startStageLoop() {
      if (rafId !== null || currentMode !== 'palco') return;
      const tick = () => {
        if (currentMode !== 'palco') {
          rafId = null;
          return;
        }
        syncTargetFromScroll();
        renderStageFrame(false);
        if (Math.abs(targetProgress - displayProgress) > 0.0008) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    function stopStageLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function getStageScrollYForIndex(idx) {
      if (!stageTrackEl) return 0;
      const trackTop = stageTrackEl.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, stageTrackEl.offsetHeight - window.innerHeight);
      const ratio = idx / Math.max(1, totalStageItems - 1);
      return Math.round(trackTop + ratio * scrollable);
    }

    function jumpStageInstant(idx) {
      const clamped = Math.max(0, Math.min(totalStageItems - 1, idx));
      const targetY = getStageScrollYForIndex(clamped);
      window.scrollTo({ top: targetY, behavior: 'auto' });
      targetProgress = clamped;
      displayProgress = clamped;
      lastRenderedHudIdx = -1;
      renderStageFrame(true);
    }

    function goToStageIndex(idx) {
      const clamped = Math.max(0, Math.min(totalStageItems - 1, idx));
      const dist = Math.abs(clamped - activeIndex);
      const targetY = getStageScrollYForIndex(clamped);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      /* Saltos curtos (<= 3 itens): rolagem suave contínua; saltos longos: véu elegante de 170ms */
      if (dist <= 3 && !reduced) {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        startStageLoop();
        return;
      }

      if (stageVeilEl && !reduced) {
        clearTimeout(jumpTimer);
        stageVeilEl.classList.add('is-active');
        jumpTimer = setTimeout(() => {
          jumpStageInstant(clamped);
          setTimeout(() => stageVeilEl.classList.remove('is-active'), 70);
        }, 170);
      } else {
        jumpStageInstant(clamped);
      }
    }

    /* ========================================================================
       4) OBSERVERS DO MODO LISTA + SINCRONIZAÇÃO GLOBAL
       ======================================================================== */
    function setActiveCategoryPill(catId, scrollPill = true) {
      if (!catId || !pillsWrap) return;
      if (catId === lastActivePillCat && !scrollPill) return;
      const changed = catId !== lastActivePillCat;
      lastActivePillCat = catId;
      pillsWrap.querySelectorAll('[data-pill-cat]').forEach((pill) => {
        const active = pill.dataset.pillCat === catId;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active && scrollPill && changed && currentMode === 'lista') {
          pill.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        }
      });
    }

    function syncActiveListCategory() {
      if (currentMode !== 'lista') return;
      if (performance.now() < categoryLockUntil) return;
      const chapters = chaptersWrap?.querySelectorAll('[data-chapter]');
      if (!chapters || !chapters.length) return;

      const hudEl = document.querySelector('[data-hud]');
      const barEl = document.querySelector('[data-sticky-bar]');
      const hudH = hudEl ? hudEl.getBoundingClientRect().height : 84;
      const barH = barEl ? barEl.getBoundingClientRect().height : 62;
      const anchorY = hudH + barH + 54;

      let chosen = chapters[0].dataset.chapter;
      for (let i = 0; i < chapters.length; i++) {
        const rect = chapters[i].getBoundingClientRect();
        if (rect.top <= anchorY) {
          chosen = chapters[i].dataset.chapter;
        } else {
          break;
        }
      }
      setActiveCategoryPill(chosen, true);
    }

    function setupListObservers() {
      if ('IntersectionObserver' in window) {
        const productNodes = document.querySelectorAll('[data-product-index]');
        let prevFocusedCard = document.querySelector('.showcase-card.is-focused');
        const productObserver = new IntersectionObserver(
          (entries) => {
            if (currentMode !== 'lista') return;
            for (let i = 0; i < entries.length; i++) {
              const entry = entries[i];
              if (!entry.isIntersecting) continue;
              const idx = Number(entry.target.dataset.productIndex);
              if (!Number.isNaN(idx)) {
                activeIndex = idx;
                if (entry.target.classList.contains('showcase-card') && prevFocusedCard !== entry.target) {
                  prevFocusedCard?.classList.remove('is-focused');
                  entry.target.classList.add('is-focused');
                  prevFocusedCard = entry.target;
                }
              }
            }
          },
          { rootMargin: '-32% 0px -42% 0px', threshold: 0 }
        );
        productNodes.forEach((node) => productObserver.observe(node));
      }

      /* Scroll-spy determinístico único para as pílulas (zero troca-e-destroca em fronteiras!) */
      window.addEventListener(
        'scroll',
        () => {
          if (currentMode !== 'lista') return;
          if (performance.now() < categoryLockUntil) {
            /* Mantém trava enquanto a rolagem programática ainda estiver em movimento */
            clearTimeout(catLockIdleTimer);
            catLockIdleTimer = setTimeout(() => {
              categoryLockUntil = 0;
            }, 220);
            return;
          }
          if (pillSpyRaf !== null) return;
          pillSpyRaf = requestAnimationFrame(() => {
            pillSpyRaf = null;
            syncActiveListCategory();
          });
        },
        { passive: true }
      );

      /* Destrava imediatamente se o usuário rolar manualmente durante um salto suave */
      const unlockOnUserScroll = () => {
        if (performance.now() < categoryLockUntil) {
          clearTimeout(catLockIdleTimer);
          categoryLockUntil = 0;
        }
      };
      window.addEventListener('wheel', unlockOnUserScroll, { passive: true });
      window.addEventListener('touchstart', unlockOnUserScroll, { passive: true });
    }

    /* Salto direto para um item (da Lista Rápida ou da Régua) — funciona nos 2 modos! */
    function focusItem(itemId) {
      if (currentMode === 'palco') {
        const stageIdx = stageEntries.findIndex((e) => e.item.id === itemId);
        if (stageIdx >= 0) {
          goToStageIndex(stageIdx);
          return;
        }
        /* Item de 08 Adicionais na tela larga -> rola para a lista dedicada no final da página! */
        const deskEl = document.getElementById(`desktop-item-${itemId}`);
        if (deskEl) {
          desktopAddonsSecEl?.querySelectorAll('.reveal, .reveal-head').forEach((n) => n.classList.add('is-visible'));
          deskEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          deskEl.classList.remove('is-target-pulse');
          void deskEl.offsetWidth;
          deskEl.classList.add('is-target-pulse');
        }
        return;
      }

      const idx = allEntries.findIndex((e) => e.item.id === itemId);
      if (idx < 0) return;

      const el = document.getElementById(`item-${itemId}`);
      if (!el) return;
      activeIndex = idx;
      if (allEntries[idx]?.category?.id) {
        clearTimeout(catLockIdleTimer);
        categoryLockUntil = performance.now() + 2600;
        setActiveCategoryPill(allEntries[idx].category.id, true);
      }

      if (el.classList.contains('reveal-card')) el.classList.add('is-revealed');
      else el.classList.add('is-visible');

      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('is-target-pulse');
      void el.offsetWidth;
      el.classList.add('is-target-pulse');
    }

    /* Salto direto para uma categoria (Pílulas, Overlay SEÇÕES, Destaques, Rodapé) — funciona nos 2 modos! */
    function jumpToCategory(catId) {
      if (currentMode === 'palco') {
        setActiveCategoryPill(catId, false);
        if (catId === 'adicionais' && desktopAddonsSecEl) {
          desktopAddonsSecEl.querySelectorAll('.reveal, .reveal-head').forEach((n) => n.classList.add('is-visible'));
          const hudEl = document.querySelector('[data-hud]');
          const offset = (hudEl ? hudEl.getBoundingClientRect().height : 84) + 12;
          const y = Math.max(0, desktopAddonsSecEl.getBoundingClientRect().top + window.scrollY - offset);
          window.scrollTo({ top: y, behavior: 'smooth' });
          return;
        }
        const firstIdx = stageCatStartIndex[catId];
        if (typeof firstIdx === 'number') {
          goToStageIndex(firstIdx);
        }
        return;
      }

      /* Trava o scroll-spy até o fim real da rolagem para a pílula NUNCA voltar à anterior */
      clearTimeout(catLockIdleTimer);
      categoryLockUntil = performance.now() + 3000;
      setActiveCategoryPill(catId, true);

      const section = document.getElementById(`cat-${catId}`);
      if (!section) return;
      section.querySelector('.reveal-head')?.classList.add('is-visible');
      section.querySelectorAll('.addon-group-head, .addon-row').forEach((node) => node.classList.add('is-visible'));
      const hudEl = document.querySelector('[data-hud]');
      const barEl = document.querySelector('[data-sticky-bar]');
      const offset =
        (hudEl ? hudEl.getBoundingClientRect().height : 84) +
        (barEl ? barEl.getBoundingClientRect().height : 58) -
        6;
      const getTargetY = () => Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
      const targetY = getTargetY();
      const delta = targetY - window.scrollY;

      /* Saltos longos (> 2200px): aproxima instantaneamente e desliza suavemente os últimos 280px (rápido e zero flicker!) */
      if (Math.abs(delta) > 2200) {
        const preY = Math.max(0, targetY - Math.sign(delta) * 280);
        window.scrollTo({ top: preY, behavior: 'auto' });
        requestAnimationFrame(() => {
          window.scrollTo({ top: getTargetY(), behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }

      setTimeout(() => {
        if (Math.abs(section.getBoundingClientRect().top - offset) > 40) {
          window.scrollTo({ top: getTargetY(), behavior: 'smooth' });
        }
      }, 420);
    }

    /* Inicializa ambos os modos + seção de Adicionais Desktop + listener de redimensionamento ao vivo */
    buildListMode();
    buildDesktopAddonsSection();
    buildStageMode();
    setupListObservers();
    applyViewportMode(false);

    let resizeDebounce = null;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeDebounce);
        resizeDebounce = setTimeout(() => applyViewportMode(true), 80);
      },
      { passive: true }
    );

    /* Snap magnético suave + animação on-demand no Palco Desktop (0% CPU quando parado!) */
    let snapTimer = null;
    window.addEventListener(
      'scroll',
      () => {
        if (currentMode !== 'palco' || !stageTrackEl) return;
        startStageLoop();
        clearTimeout(snapTimer);
        snapTimer = setTimeout(() => {
          if (currentMode !== 'palco') return;
          const rect = stageTrackEl.getBoundingClientRect();
          const insideTrack = rect.top < -8 && rect.bottom > window.innerHeight + 8;
          if (!insideTrack) return;
          syncTargetFromScroll();
          const nearest = Math.max(0, Math.min(totalStageItems - 1, Math.round(targetProgress)));
          if (Math.abs(targetProgress - nearest) > 0.045) {
            window.scrollTo({ top: getStageScrollYForIndex(nearest), behavior: 'smooth' });
          }
        }, 190);
      },
      { passive: true }
    );

    return { focusItem, jumpToCategory };
  }

  App.menu = { initMenu };
})(window.TacaApp);
