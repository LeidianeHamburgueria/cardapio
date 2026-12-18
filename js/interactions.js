/* ==========================================================================
   INTERAÇÕES — Preloader, HUD Scroll-Spy, Rasgo de Ticket e Reveals
   ========================================================================== */

window.TacaApp = window.TacaApp || {};

(function (App) {
  function initInteractions() {
    /* 1) Preloader temático + entrada coreografada do Hero */
    const loader = document.getElementById('loader');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (loader && !reduced) {
      setTimeout(() => {
        loader.classList.add('is-done');
        requestAnimationFrame(() => document.body.classList.add('is-ready'));
      }, 620);
    } else {
      loader?.classList.add('is-done');
      document.body.classList.add('is-ready');
    }

    /* 2) HUD transparente no topo -> gradiente escuro no scroll + barra de progresso + estado stuck */
    const hud = document.querySelector('[data-hud]');
    const stickyBar = document.querySelector('[data-sticky-bar]');
    const destaquesEl = document.getElementById('destaques');
    const adicionaisDeskEl = document.getElementById('adicionais-desktop');
    const progressEl = document.querySelector('[data-scroll-progress]');
    if (hud || stickyBar || destaquesEl || adicionaisDeskEl || progressEl) {
      let chromeRaf = null;
      let cachedHudHeight = hud ? hud.offsetHeight : 86;
      let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      let lastMaxScrollCheck = 0;

      const refreshMetrics = () => {
        cachedHudHeight = hud ? hud.offsetHeight : 86;
        cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        lastMaxScrollCheck = performance.now();
      };

      const syncScrollChrome = () => {
        chromeRaf = null;
        const y = window.scrollY;
        if (hud) hud.classList.toggle('is-scrolled', y > 36);
        const isPalco = document.documentElement.classList.contains('modo-palco');
        if (stickyBar && !isPalco) {
          const barTop = stickyBar.getBoundingClientRect().top;
          stickyBar.classList.toggle('is-stuck', barTop <= cachedHudHeight + 2);
        }
        if (isPalco) {
          const firstAfterStage = adicionaisDeskEl || destaquesEl;
          if (firstAfterStage) {
            document.documentElement.classList.toggle(
              'depois-visivel',
              firstAfterStage.getBoundingClientRect().top <= cachedHudHeight + 48
            );
          }
        } else {
          document.documentElement.classList.remove('depois-visivel');
        }
        if (progressEl) {
          const now = performance.now();
          if (now - lastMaxScrollCheck > 500) {
            cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            lastMaxScrollCheck = now;
          }
          const ratio = Math.max(0, Math.min(1, y / cachedMaxScroll));
          progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
          progressEl.classList.toggle('is-active', y > 24);
        }
      };
      const scheduleChrome = () => {
        if (chromeRaf !== null) return;
        chromeRaf = requestAnimationFrame(syncScrollChrome);
      };
      const onResize = () => {
        refreshMetrics();
        scheduleChrome();
      };
      refreshMetrics();
      syncScrollChrome();
      window.addEventListener('scroll', scheduleChrome, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('load', onResize, { passive: true });
    }

    /* 3) Active underline na navegação desktop conforme a seção visível */
    const navLinks = document.querySelectorAll('[data-nav-link]');
    const sections = ['cardapio', 'destaques', 'avaliacoes']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
      const navSpy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.navLink === entry.target.id);
            });
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((sec) => navSpy.observe(sec));
    }

    /* 4) Observer de revelação suave no scroll (.reveal, .reveal-head, .reveal-card) */
    function markRevealed(el) {
      if (!el) return;
      if (el.classList.contains('reveal-card')) {
        el.classList.add('is-revealed');
      } else {
        el.classList.add('is-visible');
      }
    }

    const revealObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries, observer) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                markRevealed(entry.target);
                observer.unobserve(entry.target);
              });
            },
            { rootMargin: '0px 0px -4% 0px', threshold: 0.03 }
          )
        : null;

    function registerReveals(nodeList) {
      nodeList.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          markRevealed(el);
          return;
        }
        if (revealObserver) {
          revealObserver.observe(el);
        } else {
          markRevealed(el);
        }
      });
    }

    registerReveals(document.querySelectorAll('.reveal, .reveal-head, .reveal-card'));

    /* 5) Microinteração assinatura: rasgar o canhoto direito do botão Ticket */
    function triggerTicketTear(btn, callback) {
      if (!btn || btn.classList.contains('is-tearing')) {
        if (typeof callback === 'function') callback();
        return;
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        if (typeof callback === 'function') callback();
        return;
      }

      btn.classList.add('is-tearing');
      setTimeout(() => {
        if (typeof callback === 'function') callback();
        setTimeout(() => btn.classList.remove('is-tearing'), 320);
      }, 280);
    }

    /* 6) Navegação suave robusta para âncoras (#inicio, #cardapio, #destaques, #avaliacoes)
       Compensa altura do HUD fixo e reajusta caso imagens lazy carreguem durante o percurso */
    function scrollToSection(target) {
      if (!target) return;
      const isStageCardapio =
        target.id === 'cardapio' && document.documentElement.classList.contains('modo-palco');
      const offset = isStageCardapio ? 0 : hud ? hud.getBoundingClientRect().height + 8 : 88;
      const revealInside = () => {
        if (target.matches('.reveal, .reveal-head, .reveal-card')) markRevealed(target);
        target.querySelectorAll('.reveal, .reveal-head, .reveal-card').forEach(markRevealed);
      };
      const align = (behavior) => {
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
        window.scrollTo({ top, behavior });
      };

      revealInside();
      align('smooth');

      setTimeout(() => {
        const delta = Math.abs(target.getBoundingClientRect().top - offset);
        if (delta > 36) align('smooth');
        revealInside();
      }, 480);

      setTimeout(() => {
        const delta = Math.abs(target.getBoundingClientRect().top - offset);
        if (delta > 28) align('auto');
        revealInside();
      }, 960);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      if (anchor.hasAttribute('data-jump-category')) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();

        if (anchor.dataset.navLink) {
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.navLink === anchor.dataset.navLink);
          });
        }

        if (anchor.classList.contains('btn-ticket')) {
          triggerTicketTear(anchor, () => scrollToSection(target));
        } else {
          /* Pequeno frame caso a gaveta mobile esteja fechando e destravando o body */
          requestAnimationFrame(() => scrollToSection(target));
        }
      });
    });

    return { registerReveals, triggerTicketTear, scrollToSection };
  }

  App.interactions = { initInteractions };
})(window.TacaApp);
