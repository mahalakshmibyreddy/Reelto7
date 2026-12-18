const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
document.querySelectorAll("[data-package]").forEach(link => {
  link.addEventListener("click", () => {
    const chosen = link.dataset.package;
    const packageSelect = document.querySelector("#package");
    packageSelect.value = chosen === "PLUS" ? "PLUS – ₹11,999/month" :
      chosen === "PRO" ? "PRO – ₹19,999/month" : "DIAMOND – ₹24,999/month";
    document.querySelector("#interest").value = "Business monthly package";
  });
});
document.querySelector("#enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Hello REELTO7, I would like to make an enquiry.",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Interested in: ${form.get("interest")}`,
    `Package: ${form.get("package")}`,
    `Requirement: ${form.get("message") || "Not specified"}`
  ].join("\n");
  const whatsappNumber = "918328453901";
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("load", () => {
  if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process();
});
