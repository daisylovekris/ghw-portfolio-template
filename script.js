// Portfolio template — small bits of behaviour, no dependencies.

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Contact form: demo only — wire this up to your own backend or form service.
const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent = "Thanks! This is a demo form — connect it to your own backend or form service to receive messages.";
  form.reset();
});
