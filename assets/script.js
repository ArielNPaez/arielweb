  (function () {
      "use strict";

      // =========================================================================
      // CONFIGURACIÓN ÚNICA (editá solo este bloque)
      // =========================================================================
      const CONFIG = {
        whatsapp: "5493815454742", // Tu número real (sin + ni espacios)
        siteUrl: "https://arielnpaez.github.io/arielweb/",
        photoFile: "mi-foto.jpeg",
        qrFile: "qr-arielweb.png",
        fallbackRate: 1628.92,
        pendingProjects: {
          electricista: {
            linkId: "link-electricista",
            urlId: "url-electricista",
            url: "" // Ej: "https://elelectricista.com.ar/"
          },
          lidherma: {
            linkId: "link-lidherma",
            urlId: "url-lidherma",
            url: "" // Ej: "https://arielnpaez.github.io/skinhouse.paseodelfuego/"
          }
        },
        clientsRef: {
          "la-herencia": "La Herencia",
          "numeros-claros": "Números Claros",
          "estudio": "Estudio Dra. Mercedes Páez",
          "kiri-allichay": "Fundación Kiri Allichay",
          "el-electricista": "El Electricista",
          "lidherma": "Lidherma Ushuaia Skinhouse"
        },
        plans: {
          catalogo: {
            title: "Catálogo con WhatsApp",
            tags: ["30 a 50 productos", "Buscador simple", "Sin comisiones"],
            usd: 260,
            msg: "Hola Ariel, vi arielweb y me interesa un Catálogo con pedidos por WhatsApp"
          },
          puntual: {
            title: "Página de presentación",
            tags: ["Directa y rápida", "Pensada p/ celular", "Botón WhatsApp"],
            usd: 120,
            msg: "Hola Ariel, vi arielweb y quiero consultar por una Página puntual de presentación"
          },
          pack: {
            title: "Combo Marca + Web",
            tags: ["Logo + colores", "Página o catálogo", "Todo listo junto"],
            usd: 330,
            msg: "Hola Ariel, vi arielweb y me interesa el combo Marca + Web o Catálogo"
          },
          logo: {
            title: "Logo e imagen de marca",
            tags: ["Logo principal", "Colores y tipografía", "Listo para redes"],
            usd: 100,
            msg: "Hola Ariel, vi arielweb y quiero mejorar el logo y la imagen de mi marca"
          }
        }
      };

      let liveRate = CONFIG.fallbackRate;

      const buildWaUrl = (msg) =>
        `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

      const formatArs = (usd, rate) =>
        (Math.round((usd * rate) / 1000) * 1000).toLocaleString("es-AR");

      // 1. Header shadow on scroll
      const header = document.getElementById("site-header");
      window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 12);
      }, { passive: true });

      // 2. Foto de perfil con respaldo automático a "AP"
      const photoWrap = document.getElementById("photo-wrap");
      const profileImg = document.getElementById("profile-img");
      if (photoWrap && profileImg) {
        const showFallback = () => photoWrap.classList.add("no-photo");
        profileImg.addEventListener("error", showFallback);
        profileImg.src = CONFIG.photoFile;
        if (profileImg.complete && profileImg.naturalWidth === 0) showFallback();
      }

      // 3. Enlaces de WhatsApp globales
      document.querySelectorAll("[data-wa-ariel]").forEach((el) => {
        el.href = buildWaUrl(el.getAttribute("data-wa-ariel"));
      });

      // 4. Proyectos pendientes auto-activables
      Object.values(CONFIG.pendingProjects).forEach((proj) => {
        const url = proj.url.trim();
        if (!url) return;
        const link = document.getElementById(proj.linkId);
        const label = document.getElementById(proj.urlId);
        if (!link || !label) return;
        link.href = url;
        link.removeAttribute("data-wa-ariel");
        link.textContent = "Abrir página en vivo →";
        link.classList.remove("btn-demo-pending");
        label.textContent = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
      });

      // 5. Banner referido desde footer de cliente (?ref=...)
      try {
        const refRaw = (new URLSearchParams(window.location.search).get("ref") || "")
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, "");
        if (refRaw) {
          const refBanner = document.getElementById("ref-banner");
          const refText = document.getElementById("ref-banner-text");
          const refCta = document.getElementById("ref-banner-cta");
          const clientName = CONFIG.clientsRef[refRaw];
          refText.textContent = clientName
            ? `¡Hola! Llegaste desde una web hecha para ${clientName}.`
            : "¡Hola! Llegaste desde una web creada por arielweb.";
          refCta.href = buildWaUrl(
            clientName
              ? `Hola Ariel, vi tu trabajo en ${clientName} y quiero consultar por una página`
              : "Hola Ariel, vi una página hecha por arielweb y quiero consultar"
          );
          refCta.target = "_blank";
          refCta.rel = "noopener noreferrer";
          refBanner.classList.add("visible");
          document.getElementById("ref-close").addEventListener("click", () => {
            refBanner.classList.remove("visible");
          });
        }
      } catch (_) {}

      // 6. Menú móvil
      const menuToggle = document.getElementById("menu-toggle");
      const mobileMenu = document.getElementById("mobile-menu");
      const closeMobileMenu = () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      };
      menuToggle.addEventListener("click", () => {
        const open = mobileMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      mobileMenu.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", closeMobileMenu);
      });

      // 7. Simulador interactivo del Hero
      const simState = { a: 1, b: 0 };
      const simPrices = { a: 12000, b: 24000 };
      const simNames = { a: "Producto A", b: "Combo B" };
      const simQtyA = document.getElementById("sim-qty-a");
      const simQtyB = document.getElementById("sim-qty-b");
      const simText = document.getElementById("sim-text");
      const simSend = document.getElementById("sim-send");

      function updateSim() {
        simQtyA.textContent = simState.a;
        simQtyB.textContent = simState.b;
        const lines = [];
        let total = 0;
        Object.keys(simState).forEach((k) => {
          if (simState[k] > 0) {
            lines.push(`${simState[k]}x ${simNames[k]}`);
            total += simState[k] * simPrices[k];
          }
        });
        if (lines.length === 0) {
          simText.textContent = "Tocá + para armar un pedido de prueba";
          simSend.disabled = true;
        } else {
          simText.textContent = `${lines.join(" + ")} · Total: $${total.toLocaleString("es-AR")}`;
          simSend.disabled = false;
        }
      }

      document.querySelectorAll("[data-sim]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-sim");
          const delta = Number(btn.getAttribute("data-delta"));
          simState[key] = Math.max(0, Math.min(9, simState[key] + delta));
          updateSim();
        });
      });

      simSend.addEventListener("click", () => {
        const msg = `Hola Ariel, probé el simulador en arielweb (${simText.textContent}) y quiero un catálogo así para mi negocio`;
        window.open(buildWaUrl(msg), "_blank", "noopener,noreferrer");
      });

      // 8. Switch móvil Antes / Después
      const baBtns = document.querySelectorAll("[data-ba]");
      const baBefore = document.getElementById("ba-before");
      const baAfter = document.getElementById("ba-after");
      baBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          baBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const isBefore = btn.getAttribute("data-ba") === "before";
          baBefore.classList.toggle("ba-hidden-mobile", !isBefore);
          baAfter.classList.toggle("ba-hidden-mobile", isBefore);
        });
      });

      // 9. Filtros de portafolio
      const filterBtns = document.querySelectorAll(".filter-btn");
      const projectCards = document.querySelectorAll(".project-card");
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-filter");
          filterBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          projectCards.forEach((card) => {
            const match = target === "todos" || card.getAttribute("data-category") === target;
            card.classList.toggle("is-hidden", !match);
          });
        });
      });

      // 10. Selector rápido en 10 segundos
      let currentPlanKey = "catalogo";
      const pickerCards = document.querySelectorAll(".picker-card");
      const prTitle = document.getElementById("pr-title");
      const prTags = document.getElementById("pr-tags");
      const prUsd = document.getElementById("pr-usd");
      const prArs = document.getElementById("pr-ars");
      const prLink = document.getElementById("pr-link");
      const prWa = document.getElementById("pr-wa");

      function renderPlan(key) {
        const plan = CONFIG.plans[key];
        if (!plan) return;
        currentPlanKey = key;
        prTitle.textContent = plan.title;
        prTags.replaceChildren(
          ...plan.tags.map((t) => {
            const sp = document.createElement("span");
            sp.textContent = t;
            return sp;
          })
        );
        prUsd.textContent = `USD ${plan.usd}`;
        prArs.textContent = formatArs(plan.usd, liveRate);
        prLink.href = `precios.html?plan=${encodeURIComponent(key)}`;
        prWa.href = buildWaUrl(plan.msg);
      }

      pickerCards.forEach((card) => {
        card.addEventListener("click", () => {
          pickerCards.forEach((c) => c.classList.remove("active"));
          card.classList.add("active");
          renderPlan(card.getAttribute("data-plan"));
        });
      });
      renderPlan(currentPlanKey);

      // Actualización liviana de cotización oficial (timeout 4s)
      if (typeof AbortController !== "undefined") {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 4000);
        fetch("https://dolarapi.com/v1/dolares/oficial", { signal: ctrl.signal })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            clearTimeout(timer);
            if (!d) return;
            const rate =
              d.compra > 0 && d.venta > 0 ? (d.compra + d.venta) / 2 : d.venta || 0;
            if (rate > 0) {
              liveRate = rate;
              renderPlan(currentPlanKey);
            }
          })
          .catch(() => clearTimeout(timer));
      }

      // 11. Modal compartir
      const shareModal = document.getElementById("share-modal");
      const shareClose = document.getElementById("share-close");
      const shareWaForward = document.getElementById("share-wa-forward");
      const shareCopy = document.getElementById("share-copy");
      const shareNative = document.getElementById("share-native");
      const copyFeedback = document.getElementById("copy-feedback");
      const qrBox = document.getElementById("qr-box");
      const qrImg = document.getElementById("qr-img");
      let lastTrigger = null;

      shareWaForward.href =
        "https://wa.me/?text=" +
        encodeURIComponent(
          `Te paso arielweb (Ariel Páez), programador web. Arma páginas y catálogos simples por WhatsApp: ${CONFIG.siteUrl}`
        );

      if (CONFIG.qrFile) {
        qrImg.addEventListener("load", () => qrBox.classList.add("visible"));
        qrImg.addEventListener("error", () => qrBox.classList.remove("visible"));
        qrImg.src = CONFIG.qrFile;
      }

      if (navigator.share) {
        shareNative.style.display = "inline-flex";
        shareNative.addEventListener("click", () => {
          navigator.share({
            title: "arielweb | Programación Web",
            text: "Páginas web simples y catálogos con WhatsApp.",
            url: CONFIG.siteUrl
          }).catch(() => {});
        });
      }

      const openShare = (trigger) => {
        lastTrigger = trigger || null;
        copyFeedback.textContent = "";
        shareModal.classList.add("open");
        shareClose.focus();
      };
      const closeShare = () => {
        shareModal.classList.remove("open");
        if (lastTrigger) lastTrigger.focus();
      };

      document.querySelectorAll("[data-open-share]").forEach((btn) => {
        btn.addEventListener("click", () => openShare(btn));
      });
      shareClose.addEventListener("click", closeShare);
      shareModal.addEventListener("click", (e) => {
        if (e.target === shareModal) closeShare();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          if (shareModal.classList.contains("open")) closeShare();
          if (mobileMenu.classList.contains("open")) closeMobileMenu();
        }
      });

      shareCopy.addEventListener("click", () => {
        const ok = () => {
          copyFeedback.textContent = "¡Enlace copiado!";
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(CONFIG.siteUrl).then(ok).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
        function fallbackCopy() {
          const ta = document.createElement("textarea");
          ta.value = CONFIG.siteUrl;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
            ok();
          } catch (_) {
            copyFeedback.textContent = CONFIG.siteUrl;
          }
          document.body.removeChild(ta);
        }
      });

      // 12. Reveal al hacer scroll
      const reveals = document.querySelectorAll(".reveal");
      if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        reveals.forEach((el) => io.observe(el));
      } else {
        reveals.forEach((el) => el.classList.add("in"));
      }
    })();

       // Selector animado de problemas y soluciones: funciona sin dependencias externas.
    (() => {
      const tabs = [...document.querySelectorAll('[data-lab]')];
      const scenes = [...document.querySelectorAll('[data-scene]')];
      if (!tabs.length || !scenes.length) return;
      const content = {
        find: { index:'SITUACIÓN 01 / 05', title:'Te buscan, pero no encuentran información clara.', problem:'Tu negocio aparece mencionado, pero faltan datos para decidir: qué hacés, dónde estás o cómo contactarte.', solutionTitle:'Una página que reúne todo.', solutionText:'Tu información principal, ubicación y contacto en un enlace fácil de compartir.', label:'ASÍ TE BUSCA UN CLIENTE' },
        questions: { index:'SITUACIÓN 02 / 05', title:'Respondés las mismas preguntas una y otra vez.', problem:'Horarios, dirección, medios de pago y servicios: datos que hoy tenés que repetir por chat.', solutionTitle:'Información disponible en cualquier momento.', solutionText:'Una página clara para resolver dudas frecuentes y dejar WhatsApp para consultas reales.', label:'MENOS IDAS Y VUELTAS' },
        catalog: { index:'SITUACIÓN 03 / 05', title:'Tus productos o servicios no se ven ordenados.', problem:'Fotos mezcladas, precios desactualizados y publicaciones que el cliente tiene que buscar.', solutionTitle:'Un catálogo simple, visual y fácil de recorrer.', solutionText:'Categorías, imágenes, precios y consultas o pedidos enviados directamente a WhatsApp.', label:'DE FOTOS SUELTAS A CATÁLOGO' },
        appointments: { index:'SITUACIÓN 04 / 05', title:'Coordinar una consulta o un turno lleva demasiados mensajes.', problem:'El cliente pregunta disponibilidad, vuelve a escribir y tenés que reconstruir toda la información.', solutionTitle:'Solicitudes claras desde tu propia página.', solutionText:'Formularios o botones preparados para que la consulta llegue con los datos necesarios.', label:'UNA CONSULTA MEJOR ORGANIZADA' },
        trust: { index:'SITUACIÓN 05 / 05', title:'Tu presencia digital no muestra la calidad de tu trabajo.', problem:'Tus proyectos, experiencia y recomendaciones quedan repartidos entre publicaciones y conversaciones.', solutionTitle:'Una presentación profesional que te respalda.', solutionText:'Una web con identidad, trabajos, servicios y testimonios en un solo lugar.', label:'MOSTRÁ LO QUE SABÉS HACER' }
      };
      const title = document.getElementById('lab-title');
      const problem = document.getElementById('lab-problem');
      const index = document.getElementById('lab-index');
      const solutionTitle = document.getElementById('lab-solution-title');
      const solutionText = document.getElementById('lab-solution-text');
      const demoLabel = document.getElementById('lab-demo-label');
      const progress = [...document.querySelectorAll('.lab-progress span')];
      const play = document.querySelector('.lab-play');
      let current = 0;
      let timer = null;
      let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const show = (next) => {
        current = (next + tabs.length) % tabs.length;
        const key = tabs[current].dataset.lab;
        const item = content[key];
        tabs.forEach((tab, i) => { const active = i === current; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
        scenes.forEach(scene => scene.classList.toggle('active', scene.dataset.scene === key));
        index.textContent = item.index; title.textContent = item.title; problem.textContent = item.problem;
        solutionTitle.textContent = item.solutionTitle; solutionText.textContent = item.solutionText; demoLabel.textContent = item.label;
        progress.forEach((dot, i) => dot.classList.toggle('active', i === current));
      };
      const stop = () => { if (timer) clearInterval(timer); timer = null; };
      const start = () => { stop(); if (!paused) timer = setInterval(() => show(current + 1), 6500); };
      tabs.forEach((tab, i) => tab.addEventListener('click', () => { paused = true; if (play) { play.textContent = '▶ Reproducir'; play.setAttribute('aria-pressed','true'); } show(i); stop(); }));
      document.querySelector('.lab-prev')?.addEventListener('click', () => { show(current - 1); start(); });
      document.querySelector('.lab-next')?.addEventListener('click', () => { show(current + 1); start(); });
      play?.addEventListener('click', () => { paused = !paused; play.textContent = paused ? '▶ Reproducir' : 'Ⅱ Pausar'; play.setAttribute('aria-pressed', String(paused)); start(); });
      document.querySelector('.lab-shell')?.addEventListener('mouseenter', () => { if (!paused) stop(); });
      document.querySelector('.lab-shell')?.addEventListener('mouseleave', () => { if (!paused) start(); });
      document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (!paused) start(); });
      show(0); start();
    })();


        // Modo presentación para visitas comerciales desde tablet o computadora.
    (() => {
      const toggle = document.getElementById('presentation-toggle');
      const exit = document.getElementById('presentation-exit');
      const setMode = (active) => {
        document.body.classList.toggle('presentation-mode', active);
        if (toggle) { toggle.setAttribute('aria-pressed', String(active)); toggle.textContent = active ? '✓ Presentando' : '▶ Presentar'; }
        if (active && document.documentElement.requestFullscreen && !document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (!active && document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      };
      toggle?.addEventListener('click', () => setMode(!document.body.classList.contains('presentation-mode')));
      exit?.addEventListener('click', () => setMode(false));
      document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMode(false); });
    })();