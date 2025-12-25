// Dark / Light Mode
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Mobile Menu
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}


