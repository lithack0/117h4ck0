// theme is already applied by the inline snippet in <head> —
// this just wires up the toggle button and keeps its label in sync.
const themeBtn = document.getElementById("theme");

function syncLabel() {
  if (themeBtn) {
    themeBtn.textContent = document.documentElement.classList.contains("dark")
      ? "[light]"
      : "[dark]";
  }
}

syncLabel();

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const goingDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", goingDark);
    try {
      localStorage.setItem("theme", goingDark ? "dark" : "light");
    } catch (e) {}
    syncLabel();
  });
}
