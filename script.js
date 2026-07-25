/* ==========================================================================
   Shreesh Dwivedi - Portfolio
   Shared script: theme (light/dark/auto), mobile sidebar, time-aware
   headline, keyboard navigation.
   ========================================================================== */

/* ---------- Theme: light / dark / auto ---------- */
const THEME_KEY = "shreesh-portfolio-theme";
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeButtons = themeToggle
  ? [...themeToggle.querySelectorAll("button")]
  : [];

function applyTheme(mode) {
  const resolved =
    mode === "auto"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : mode;
  root.setAttribute("data-theme", resolved);
  themeButtons.forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.themeSet === mode),
  );
}

function setTheme(mode) {
  localStorage.setItem(THEME_KEY, mode);
  applyTheme(mode);
}

const savedTheme = localStorage.getItem(THEME_KEY) || "auto";
applyTheme(savedTheme);

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setTheme(btn.dataset.themeSet));
});

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", () => {
    if ((localStorage.getItem(THEME_KEY) || "auto") === "auto")
      applyTheme("auto");
  });

/* ---------- Mobile sidebar ---------- */
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
  sidebar.querySelectorAll(".nav-item").forEach((link) => {
    link.addEventListener("click", () => sidebar.classList.remove("open"));
  });
}

/* ---------- Time-aware headline (home page only) ---------- */
const headline = document.getElementById("headline");
if (headline) {
  const hour = new Date().getHours();
  const statuses = {
    night: "Heads down, building right now.",
    morning: "Good morning - already deep in the work.",
    afternoon: "Mid-afternoon, mid-build.",
    evening: "Winding down, still shipping.",
  };
  let key = "night";
  if (hour >= 5 && hour < 12) key = "morning";
  else if (hour >= 12 && hour < 17) key = "afternoon";
  else if (hour >= 17 && hour < 22) key = "evening";
  headline.textContent = statuses[key];
}

/* ---------- Live local time (about page + contact modal) ---------- */
const localTimeEls = document.querySelectorAll(".js-localtime");
if (localTimeEls.length) {
  const updateLocalTime = () => {
    const now = new Date().toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    localTimeEls.forEach((el) => {
      el.textContent = `My local time: ${now} IST`;
    });
  };
  updateLocalTime();
  setInterval(updateLocalTime, 30000);
}

/* ---------- Copy email to clipboard ---------- */
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const label = btn.querySelector(".clabel");
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      if (label) {
        const original = label.textContent;
        label.textContent = "Copied";
        setTimeout(() => {
          label.textContent = original;
        }, 1600);
      }
    } catch {
      /* clipboard unavailable - no-op */
    }
  });
});

/* ---------- Contact modal ---------- */
const contactOverlay = document.getElementById("contactModal");
const contactTriggers = document.querySelectorAll("[data-contact-trigger]");

function openContactModal(event) {
  if (!contactOverlay) return;
  if (event) event.preventDefault();
  contactOverlay.classList.add("open");
}

function closeContactModal() {
  if (!contactOverlay) return;
  contactOverlay.classList.remove("open");
}

contactTriggers.forEach((trigger) =>
  trigger.addEventListener("click", openContactModal),
);

if (contactOverlay) {
  contactOverlay
    .querySelectorAll("[data-modal-close]")
    .forEach((btn) => btn.addEventListener("click", closeContactModal));
  contactOverlay.addEventListener("click", (event) => {
    if (event.target === contactOverlay) closeContactModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeContactModal();
  });
}

/* ---------- Keyboard shortcuts: 1-6 jump to pages, 7 opens contact ---------- */
const pageShortcuts = {
  1: "index.html",
  2: "about.html",
  3: "projects.html",
  4: "experience.html",
  5: "trajectory.html",
  6: "toolkit.html",
};

document.addEventListener("keydown", (event) => {
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.target.matches("input, textarea, select")
  )
    return;
  if (event.key === "7") {
    openContactModal();
    return;
  }
  const target = pageShortcuts[event.key];
  if (target) window.location.href = target;
});
