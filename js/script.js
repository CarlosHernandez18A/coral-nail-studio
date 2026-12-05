(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const previewCard = document.getElementById("previewCard");
  const previewImg = document.getElementById("previewImg");
  const items = document.querySelectorAll(".gallery-item");

  function updatePreview(imgEl) {
    if (!previewImg || !imgEl) return;
    const src = imgEl.getAttribute("src") || imgEl.currentSrc || imgEl.src;
    previewImg.src = src;
    previewImg.alt = imgEl.alt;
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("lightboxClose");

  function openLightbox(imgEl) {
    if (!lightbox || !lightboxImg || !imgEl) return;
    const src = imgEl.getAttribute("src") || imgEl.currentSrc || imgEl.src;
    lightboxImg.src = src;
    lightboxImg.alt = imgEl.alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  items.forEach((item) => {
    const img = item.querySelector("img");
    if (!img) return;

    item.addEventListener("mouseenter", () => {
      updatePreview(img);
    });

    item.addEventListener("click", () => {
      updatePreview(img);
      openLightbox(img);
    });
  });

  if (previewCard && previewImg) {
    previewCard.addEventListener("click", () => {
      openLightbox(previewImg);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
})();