// ==================== CONFIGURACIÓN PRINCIPAL ====================
const TELEFONO_WHATSAPP = "527295119339";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTheme();
  initQuoteForm();
  initPWAInstall();
});

// ==================== 1. NAVEGACIÓN ENTRE VENTANAS ====================
function initNavigation() {
  const routeTriggers = document.querySelectorAll("[data-route]");
  const navLinks = document.getElementById("navLinks");
  const hamburgerBtn = document.getElementById("hamburgerBtn");

  routeTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetView = trigger.getAttribute("data-route");
      navigateTo(targetView);
      navLinks.classList.remove("mobile-open");
    });
  });

  hamburgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
  });
}

function navigateTo(viewName) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.remove("active");
  });

  const activeSection = document.getElementById(`view-${viewName}`);
  if (activeSection) {
    activeSection.classList.add("active");
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-route") === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.cotizarServicio = function (nombreServicio) {
  navigateTo("cotizar");
  const selectTipo = document.getElementById("fTipo");
  if (selectTipo) {
    for (const option of selectTipo.options) {
      if (option.value.includes(nombreServicio.split(" ")[0])) {
        selectTipo.value = option.value;
        break;
      }
    }
  }
};

// ==================== 2. MODO OSCURO Y MODO CLARO ====================
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("ms_theme") || "light";

  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("ms_theme", next);
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

// ==================== 3. COTIZADOR DIRECTO A WHATSAPP ====================
function initQuoteForm() {
  const fullForm = document.getElementById("fullQuoteForm");
  if (fullForm) {
    fullForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("fNombre").value.trim();
      const fecha = document.getElementById("fFecha").value;
      const origen = document.getElementById("fOrigen").value.trim();
      const destino = document.getElementById("fDestino").value.trim();
      const tipo = document.getElementById("fTipo").value;
      const empaque = document.getElementById("fEmpaque").value;
      const detalles = document.getElementById("fDetalles").value.trim();

      const mensaje =
        `Hola *Mudanzas Seguras*, solicito cotización formal:\n\n` +
        `👤 *Cliente:* ${nombre}\n` +
        `📅 *Fecha:* ${fecha}\n` +
        `🚚 *Servicio:* ${tipo}\n` +
        `📍 *Origen:* ${origen}\n` +
        `🏁 *Destino:* ${destino}\n` +
        `📦 *Empaque:* ${empaque}\n` +
        `📝 *Detalles:* ${detalles || "Sin detalles adicionales"}`;

      const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank", "noopener");
    });
  }
}

// ==================== 4. INSTALACIÓN COMO APP MÓVIL (PWA) ====================
function initPWAInstall() {
  let deferredPrompt;
  const installBtn = document.getElementById("installAppBtn");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = "grid";
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.style.display = "none";
  });
}
