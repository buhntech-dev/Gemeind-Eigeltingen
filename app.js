/* Leaks werden in data/leaks.json gepflegt. Nur öffentliche Inhalte eintragen. */
const fallbackLeaks = [];
let leaks = [];
let activeFilter = "all";
const grid = document.getElementById("leakGrid");
const search = document.getElementById("searchInput");

async function loadLeaks() {
  try {
    const response = await fetch("data/leaks.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Leak-Datei nicht gefunden");
    const data = await response.json();
    leaks = Array.isArray(data) ? data : fallbackLeaks;
  } catch (error) {
    leaks = fallbackLeaks;
  }
  renderLeaks();
}

function safeText(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
function renderLeaks() {
  const term = search.value.trim().toLowerCase();
  const shown = leaks.filter(item => {
    const matchesType = activeFilter === "all" || item.type === activeFilter;
    const matchesText = [item.title, item.description, item.date].join(" ").toLowerCase().includes(term);
    return matchesType && matchesText;
  });
  document.getElementById("leakCount").textContent = leaks.length;
  document.getElementById("resultCount").textContent = shown.length + " EINTRÄGE";
  if (!shown.length) {
    grid.innerHTML = '<div class="empty-state"><span class="empty-icon">✦</span><h3>' + (leaks.length ? "Keine passenden Einträge" : "Noch keine Leaks veröffentlicht") + '</h3><p>' + (leaks.length ? "Versuche einen anderen Suchbegriff oder Filter." : "Sobald neue Einblicke hinzugefügt werden, erscheinen sie hier.") + '</p></div>';
    return;
  }
  grid.innerHTML = shown.map((item, index) => {
    const typeLabel = item.type === "video" ? "VIDEO" : item.type === "news" ? "NEWS" : "BILD";
    const media = item.type === "video" && item.media
      ? '<video src="' + safeText(item.media) + '" muted playsinline preload="metadata"></video>'
      : item.media
        ? '<img src="' + safeText(item.media) + '" alt="' + safeText(item.title) + '" loading="lazy">'
        : '<span class="media-placeholder">EIGELTINGEN</span>';
    return '<article class="leak-card" data-index="' + index + '" tabindex="0" role="button" aria-label="' + safeText(item.title) + '"><div class="card-media">' + media + '<span class="type-tag">' + typeLabel + '</span></div><div class="card-body"><div class="card-date">' + safeText(item.date || "NEUIGKEIT") + '</div><h3>' + safeText(item.title) + '</h3><p>' + safeText(item.description || "") + '</p><span class="card-open">ANSEHEN ↗</span></div></article>';
  }).join("");
  grid.querySelectorAll(".leak-card").forEach((card, index) => {
    const open = () => openLeak(shown[index]);
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
  });
}
function openLeak(item) {
  const content = document.getElementById("lightboxContent");
  if (item.media && item.type === "video") content.innerHTML = '<video src="' + safeText(item.media) + '" controls autoplay playsinline></video>';
  else if (item.media) content.innerHTML = '<img src="' + safeText(item.media) + '" alt="' + safeText(item.title) + '">';
  else content.innerHTML = '<div class="empty-state"><h3>' + safeText(item.title) + '</h3><p>' + safeText(item.description || "") + '</p></div>';
  const box = document.getElementById("lightbox");
  box.classList.add("open"); box.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  const box = document.getElementById("lightbox");
  box.classList.remove("open"); box.setAttribute("aria-hidden", "true");
  document.getElementById("lightboxContent").innerHTML = "";
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active"); activeFilter = button.dataset.filter; renderLeaks();
}));
search.addEventListener("input", renderLeaks);
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightbox").addEventListener("click", event => { if (event.target.id === "lightbox") closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click", () => document.querySelector(".topbar nav").classList.toggle("open"));
loadLeaks();
