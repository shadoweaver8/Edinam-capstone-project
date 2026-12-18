// 1. Saved theme toggle (persists across pages via localStorage)
const THEME_KEY = "edinam_theme";
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (themeBtn) {
    themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", String(isDark));
  }
}

applyTheme(localStorage.getItem(THEME_KEY) || "light");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
}

// 2. Interactive habit completion + filter on #steps
const habitItems = document.querySelectorAll("#steps li");
const filterBar = document.getElementById("habit-filter");

habitItems.forEach((item) => {
  item.style.cursor = "pointer";
  item.addEventListener("click", () => {
    item.classList.toggle("done");
  });
});

if (filterBar) {
  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-filter]");
    if (!btn) return;
    const mode = btn.dataset.filter;

    habitItems.forEach((item) => {
      const isDone = item.classList.contains("done");
      const show =
        mode === "all" ||
        (mode === "done" && isDone) ||
        (mode === "todo" && !isDone);
      item.hidden = !show;
    });
  });
}