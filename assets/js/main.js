const themeBtn = document.getElementById("theme");

function applyTheme(name) {
  document.body.classList.toggle("dark", name === "dark");
  if (themeBtn) themeBtn.textContent = name === "dark" ? "[light]" : "[dark]";
}

const saved = localStorage.getItem("theme");
const preferred =
  saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

applyTheme(preferred);

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
}
