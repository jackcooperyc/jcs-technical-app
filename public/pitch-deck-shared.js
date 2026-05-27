/** Brand logo paths (served from public/ via Vite). */
window.PITCH_BRAND_LOGOS = {
  cupros: "/cuproslogowhitev2.png",
  cupr: "/CUPRBRANDLOGOWHITE.png",
  budbook: "/BudBookLogoGradientBG.png",
  budbeat: "/BudBeatlogo.png",
};

/**
 * @param {"cupros"|"cupr"|"budbook"|"budbeat"} brandKey
 * @param {{ className?: string, alt?: string }} [opts]
 */
function renderBrandLogo(brandKey, opts) {
  const src = window.PITCH_BRAND_LOGOS[brandKey];
  if (!src) return "";
  const cls = opts?.className ?? "slide-brand-logo";
  const alt = opts?.alt ?? "";
  return `<img src="${src}" class="${cls}" alt="${alt}" decoding="async">`;
}

function initPitchDeckIcons() {
  if (typeof lucide === "undefined" || !lucide.createIcons) return;
  lucide.createIcons({
    attrs: {
      "stroke-width": 1.5,
      fill: "none",
      stroke: "currentColor",
    },
  });
}

function ensureDeckImageLightbox() {
  let root = document.getElementById("deck-image-lightbox");
  if (root) return root;

  root = document.createElement("div");
  root.id = "deck-image-lightbox";
  root.className = "deck-image-lightbox";
  root.hidden = true;
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = `
    <button type="button" class="deck-image-lightbox__backdrop" aria-label="Close full size view"></button>
    <div class="deck-image-lightbox__dialog" role="dialog" aria-modal="true" aria-label="Full size diagram">
      <button type="button" class="deck-image-lightbox__close" aria-label="Close">&times;</button>
      <img class="deck-image-lightbox__img" src="" alt="">
    </div>
  `;
  document.body.appendChild(root);
  return root;
}

function initDeckImageLightbox() {
  const root = ensureDeckImageLightbox();
  const img = root.querySelector(".deck-image-lightbox__img");
  const backdrop = root.querySelector(".deck-image-lightbox__backdrop");
  const closeBtn = root.querySelector(".deck-image-lightbox__close");
  let lastFocus = null;

  function closeLightbox() {
    root.classList.remove("is-open");
    root.hidden = true;
    root.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  }

  function openLightbox(src, alt) {
    if (!src || !img) return;
    lastFocus = document.activeElement;
    img.src = src;
    img.alt = alt || "";
    root.hidden = false;
    root.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      root.classList.add("is-open");
      closeBtn?.focus();
    });
    document.body.style.overflow = "hidden";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-deck-lightbox]");
    if (!trigger) return;
    e.preventDefault();
    e.stopPropagation();
    const src =
      trigger.getAttribute("data-deck-lightbox-src") ||
      trigger.querySelector("img")?.getAttribute("src");
    const alt =
      trigger.getAttribute("data-deck-lightbox-alt") ||
      trigger.querySelector("img")?.getAttribute("alt") ||
      "";
    openLightbox(src, alt);
  });

  backdrop?.addEventListener("click", closeLightbox);
  closeBtn?.addEventListener("click", closeLightbox);

  document.addEventListener(
    "keydown",
    (e) => {
      if (!root.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === " ") {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
}

function initPitchDeckShared() {
  initPitchDeckIcons();
  initDeckImageLightbox();
}

document.addEventListener("DOMContentLoaded", initPitchDeckShared);

window.renderBrandLogo = renderBrandLogo;
window.initPitchDeckIcons = initPitchDeckIcons;
window.initDeckImageLightbox = initDeckImageLightbox;
