// Pantalla de carga compartida
(function () {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;

  const startedAt = performance.now();
  let dismissed = false;

  function dismissLoader() {
    if (dismissed) return;
    dismissed = true;
    const remaining = Math.max(0, 650 - (performance.now() - startedAt));
    window.setTimeout(() => {
      loader.classList.add("is-hidden");
      window.setTimeout(() => loader.remove(), 400);
    }, remaining);
  }

  if (document.readyState === "complete") dismissLoader();
  else window.addEventListener("load", dismissLoader, { once: true });
  window.setTimeout(dismissLoader, 2500);
})();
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

// Menú desplegable

(function () {

    const nav = document.querySelector('.site-nav');

    if (!nav) return;

    const toggles = Array.from(
        nav.querySelectorAll('.nav-toggle')
    );

    // Abrir o cerrar un submenú

    function setOpen(button, open) {

        button.setAttribute('aria-expanded', String(open));

        document.getElementById(
            button.getAttribute('aria-controls')
        ).hidden = !open;
    }

    // Detectar clic en las flechas

    toggles.forEach(button => {

        button.addEventListener('click', () => {

            const open =
                button.getAttribute('aria-expanded') !== 'true';

            toggles.forEach(other => setOpen(other, false));

            setOpen(button, open);
        });
    });

    // Cerrar al hacer clic fuera del menú

    document.addEventListener('click', event => {

        toggles.forEach(button => {

            if (!button.closest('.nav-group').contains(event.target)) {
                setOpen(button, false);
            }
        });
    });

    // Cerrar cuando el foco salga del submenú

    nav.addEventListener('focusout', event => {

        toggles.forEach(button => {

            if (!button.closest('.nav-group').contains(event.relatedTarget)) {
                setOpen(button, false);
            }
        });
    });

    // Cerrar con la tecla Escape

    nav.addEventListener('keydown', event => {

        if (event.key !== 'Escape') return;

        const button = toggles.find(item =>
            item.getAttribute('aria-expanded') === 'true'
        );

        if (button) {
            setOpen(button, false);
            button.focus();
        }
    });

})();