const toggle = document.getElementById("navToggle");
const links = document.getElementById("siteLinks");
toggle?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.textContent = open ? "✕" : "☰";
  toggle.setAttribute("aria-expanded", open);
});