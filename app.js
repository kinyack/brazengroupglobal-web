/* ==========================================================================
   BRAZEN GROUP GLOBAL — Interactive Logic (ROI Calculator + Booking Flow)
   ========================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "59177301758";

  // 1. Mobile navigation drawer
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Interactive Revenue-Leak / ROI Calculator
  const calcRubro = document.getElementById("calcRubro");
  const calcConsultas = document.getElementById("calcConsultas");
  const calcTicket = document.getElementById("calcTicket");
  const calcConsultasVal = document.getElementById("calcConsultasVal");
  const calcTicketVal = document.getElementById("calcTicketVal");
  const calcMonto = document.getElementById("calcMonto");
  const calcDetalle = document.getElementById("calcDetalle");
  const calcCtaBtn = document.getElementById("calcCtaBtn");

  const RUBRO_DEFAULTS = {
    clinica: { consultas: 45, ticket: 280, label: "Clínica / Estética / Dental" },
    inmobiliaria: { consultas: 35, ticket: 900, label: "Inmobiliaria / Bienes Raíces" },
    seguros: { consultas: 40, ticket: 320, label: "Corredora de Seguros" },
    automotriz: { consultas: 50, ticket: 240, label: "Taller / Automotriz" },
    servicios: { consultas: 30, ticket: 450, label: "Servicios Profesionales / Empresa" },
  };

  function formatUsd(n) {
    return "USD " + Math.round(n).toLocaleString("en-US");
  }

  function updateCalculator() {
    if (!calcConsultas || !calcTicket || !calcMonto) return;
    const consultasSem = Number(calcConsultas.value) || 40;
    const ticket = Number(calcTicket.value) || 300;
    const rubroKey = calcRubro ? calcRubro.value : "clinica";
    const rubroInfo = RUBRO_DEFAULTS[rubroKey] || RUBRO_DEFAULTS.servicios;

    calcConsultasVal.textContent = consultasSem + " consultas / semana";
    calcTicketVal.textContent = formatUsd(ticket);

    // Conservative B2B assumption: ~28% inquiries arrive off-hours or cool down without instant reply;
    // recovering 15% to 25% of those lost inquiries converts into real monthly revenue.
    const consultasMes = consultasSem * 4.3;
    const perdidasMes = consultasMes * 0.28;
    const minUsd = Math.max(350, Math.round((perdidasMes * 0.14 * ticket) / 50) * 50);
    const maxUsd = Math.max(minUsd + 400, Math.round((perdidasMes * 0.24 * ticket) / 50) * 50);

    calcMonto.textContent = formatUsd(minUsd) + " – " + formatUsd(maxUsd) + " / mes";
    if (calcDetalle) {
      calcDetalle.textContent =
        "Con ~" + Math.round(consultasMes) + " consultas mensuales en " + rubroInfo.label +
        ", responder en segundos 24/7 con un Bot de IA en WhatsApp evita que esos clientes elijan a la competencia.";
    }
    if (calcCtaBtn) {
      const msg =
        "Hola Jaime, vengo de brazengroupglobal.com. Calculé una fuga estimada de " +
        formatUsd(minUsd) + " a " + formatUsd(maxUsd) + "/mes en mi negocio (" + rubroInfo.label +
        "). Quisiera coordinar el Diagnóstico sin costo + el Bot para WhatsApp de regalo.";
      calcCtaBtn.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    }
  }

  if (calcRubro) {
    calcRubro.addEventListener("change", function () {
      const preset = RUBRO_DEFAULTS[calcRubro.value];
      if (preset && calcConsultas && calcTicket) {
        calcConsultas.value = String(preset.consultas);
        calcTicket.value = String(preset.ticket);
      }
      updateCalculator();
    });
  }
  if (calcConsultas) calcConsultas.addEventListener("input", updateCalculator);
  if (calcTicket) calcTicket.addEventListener("input", updateCalculator);
  updateCalculator();

  // 3. Diagnostic / Contact Form -> Opens pre-filled WhatsApp directly to Jaime
  const diagForm = document.getElementById("diagForm");
  if (diagForm) {
    diagForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const nombre = (document.getElementById("fNombre").value || "").trim();
      const empresa = (document.getElementById("fEmpresa").value || "").trim();
      const rubro = (document.getElementById("fRubro").value || "").trim();
      const pais = (document.getElementById("fPais").value || "").trim();
      const interes = (document.getElementById("fInteres").value || "").trim();

      const lines = [
        "Hola Jaime, te escribo desde brazengroupglobal.com.",
        nombre ? "• Nombre: " + nombre : "",
        empresa ? "• Empresa: " + empresa : "",
        rubro ? "• Rubro: " + rubro : "",
        pais ? "• País / Ciudad: " + pais : "",
        interes ? "• Interés principal: " + interes : "",
        "",
        "Quisiera coordinar la sesión breve de diagnóstico sin costo (20–30 min) + el primer Bot configurado de regalo para WhatsApp.",
      ].filter(Boolean);

      const waUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
