    (function () {
      "use strict";

      const CONFIG = {
        whatsapp: "5492901000000", // Tu número real (sin + ni espacios)
        fallbackRate: 1628.92,     // Referencia USD/ARS tomada de tu precios.html (20/12/2026)
        fallbackDate: "20/12/2026"
      };

      // Enlaces de WhatsApp
      document.querySelectorAll("[data-wa-ariel]").forEach((el) => {
        el.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(el.getAttribute("data-wa-ariel"))}`;
      });

      // Resaltar plan desde index.html (?plan=catalogo, puntual, completa, pack, logo)
      try {
        const plan = (new URLSearchParams(window.location.search).get("plan") || "")
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, "");
        if (plan) {
          const card = document.querySelector(`[data-plan-id="${plan}"]`);
          if (card) {
            card.classList.add("recommended");
            setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "center" }), 180);
          }
        }
      } catch (_) {}

      const fxRateEl = document.getElementById("fx-rate");
      const fxStatusEl = document.getElementById("fx-status");
      const fxDotEl = document.getElementById("fx-dot");

      function renderPrices(rate, dateLabel, isLive) {
        fxRateEl.textContent = rate.toLocaleString("es-AR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
        fxStatusEl.textContent = isLive
          ? `Actualizado en vivo · ${dateLabel}`
          : `Referencia al ${dateLabel}`;
        fxDotEl.classList.toggle("live", isLive);

        document.querySelectorAll(".ars-calc").forEach((el) => {
          const usd = parseFloat(el.getAttribute("data-usd"));
          const ars = Math.round((usd * rate) / 1000) * 1000;
          el.textContent = ars.toLocaleString("es-AR");
        });
      }

      // Respaldo inmediato offline
      renderPrices(CONFIG.fallbackRate, CONFIG.fallbackDate, false);

      // Actualización en vivo con timeout de 4 segundos
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : null;

      fetch("https://dolarapi.com/v1/dolares/oficial", ctrl ? { signal: ctrl.signal } : undefined)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (timer) clearTimeout(timer);
          if (!data) return;
          const rate =
            typeof data.compra === "number" && typeof data.venta === "number" && data.compra > 0 && data.venta > 0
              ? (data.compra + data.venta) / 2
              : typeof data.venta === "number" && data.venta > 0
              ? data.venta
              : 0;
          if (rate > 0) {
            let dateStr = CONFIG.fallbackDate;
            if (data.fechaActualizacion) {
              const dt = new Date(data.fechaActualizacion);
              if (!Number.isNaN(dt.getTime())) dateStr = dt.toLocaleDateString("es-AR");
            }
            renderPrices(rate, dateStr, true);
          }
        })
        .catch(() => {
          if (timer) clearTimeout(timer);
        });
    })();