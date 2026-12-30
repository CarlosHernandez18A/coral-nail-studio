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

// Vista del servicio elegido y datos que acompañan la solicitud de reserva
(function () {
  const serviceSelect = document.getElementById("bookingService");
  const servicePreview = document.getElementById("servicePreview");
  if (!serviceSelect || !servicePreview) return;

  const services = {
    "esmaltado-semipermanente": {
      name: "Esmaltado semipermanente",
      description: "Contamos con variedad de colores, desde tonos naturales hasta opciones más intensas.",
      price: "HNL 300.00",
      emailPrice: "HNL 300.00",
      image: "assets/images/catalogo-esmaltado-semipermanente.jpg"
    },
    "bano-acrilico": {
      name: "Baño de acrílico sobre tu uña natural",
      description: "Refuerza tus uñas con un baño de acrílico y ayuda a evitar que se quiebren.",
      price: "HNL 300.00",
      emailPrice: "HNL 300.00",
      image: "assets/images/catalogo-bano-acrilico.jpg"
    },
    "unas-soft-gel": {
      name: "Uñas Soft Gel",
      description: "Una opción ligera y natural para realzar tus uñas.",
      price: "HNL 400.00",
      emailPrice: "HNL 400.00",
      image: "assets/images/catalogo-unas-soft-gel.jpg"
    },
    "disenos-mano-alzada": {
      name: "Diseños a mano alzada",
      description: "Diseños personalizados sobre base en gel o acrílico. El precio puede variar según la base elegida.",
      price: "Desde HNL 300.00*",
      emailPrice: "HNL 300.00; puede variar según la base (gel o acrílico)",
      image: "assets/images/catalogo-diseno-mano-alzada.jpg"
    },
    "pedicura-spa": {
      name: "Pedicura Spa con esmaltado en gel",
      description: "El catálogo también ofrece pedicura tradicional y pedicura con baño de acrílico; los precios de esas opciones varían.",
      price: "HNL 600.00",
      emailPrice: "HNL 600.00",
      image: "assets/images/catalogo-pedicura-spa.jpg"
    },
    "unas-acrilicas-cover": {
      name: "Uñas acrílicas cover o sencillas",
      description: "Una opción sencilla y elegante para lucir tus uñas.",
      price: "HNL 400.00",
      emailPrice: "HNL 400.00",
      image: "assets/images/catalogo-unas-acrilicas-cover.jpg"
    },
    "unas-acrilicas-disenos": {
      name: "Uñas acrílicas con diseños personalizados",
      description: "Diseños personalizados. El precio puede variar según la complejidad del diseño.",
      price: "Desde HNL 450.00*",
      emailPrice: "HNL 450.00; puede variar según la complejidad del diseño",
      image: "assets/images/catalogo-unas-acrilicas-diseno.jpg"
    },
    "keratin-frances": {
      name: "Keratin en gel más francés",
      description: "Uñas elegantes con un diseño clásico que nunca pasa de moda.",
      price: "HNL 350.00",
      emailPrice: "HNL 350.00",
      image: "assets/images/catalogo-keratin-frances.jpg"
    },
    "keratin-gel": {
      name: "Keratin en gel",
      description: "Ayuda a fortalecer tus uñas.",
      price: "HNL 300.00",
      emailPrice: "HNL 300.00",
      image: "assets/images/catalogo-keratin-gel.jpg"
    }
  };

  const previewImage = document.getElementById("servicePreviewImage");
  const previewName = document.getElementById("servicePreviewName");
  const previewDescription = document.getElementById("servicePreviewDescription");
  const previewPrice = document.getElementById("servicePreviewPrice");
  const phoneField = document.getElementById("bookingPhone");
  const bookingForm = document.querySelector(".booking-form");
  const dateField = document.getElementById("bookingDate");
  const timeField = document.getElementById("bookingTime");

  if (phoneField) {
    phoneField.addEventListener("input", () => {
      const numericValue = phoneField.value.replace(/[^0-9]/g, "");
      if (phoneField.value !== numericValue) phoneField.value = numericValue;
    });
  }

  // El estudio atiende de lunes a sábado entre las 8:00 a. m. y las 5:00 p. m.
  if (dateField && timeField && bookingForm) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);
    dateField.min = localToday;

    function updateAvailableHours() {
      timeField.replaceChildren();
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.disabled = true;
      placeholder.selected = true;

      if (!dateField.value) {
        placeholder.textContent = "Selecciona primero una fecha";
        timeField.append(placeholder);
        timeField.disabled = true;
        return;
      }

      const selectedDate = new Date(`${dateField.value}T12:00:00`);
      if (selectedDate.getDay() === 0) {
        placeholder.textContent = "El estudio no atiende los domingos";
        timeField.append(placeholder);
        timeField.disabled = true;
        dateField.setCustomValidity("Selecciona un día de lunes a sábado.");
        return;
      }

      dateField.setCustomValidity("");
      timeField.append(placeholder);
      timeField.disabled = true;

      if (!serviceSelect.value) {
        placeholder.textContent = "Selecciona primero un servicio";
        return;
      }

      placeholder.textContent = "Buscando horas libres...";
      const consulta = dateField.value + "&servicio=" + serviceSelect.value;

      fetch("/api/horas?fecha=" + consulta)
        .then((respuesta) => respuesta.json())
        .then((datos) => {
          // Ignorar la respuesta si la clienta ya cambió la fecha o el servicio
          if (consulta !== dateField.value + "&servicio=" + serviceSelect.value) return;

          placeholder.textContent = "Selecciona una hora";
          if (datos.horas.length === 0) placeholder.textContent = "No hay horas libres ese día";
          timeField.length = 1;

          for (const value of datos.horas) {
            const hour = Number(value.slice(0, 2));
            let displayHour = hour;
            let period = "a. m.";
            if (hour >= 12) period = "p. m.";
            if (hour > 12) displayHour = hour - 12;

            const option = document.createElement("option");
            option.value = value;
            option.textContent = displayHour + ":00 " + period;
            timeField.append(option);
          }
          timeField.disabled = datos.horas.length === 0;
        })
        .catch(() => {
          placeholder.textContent = "No se pudieron cargar las horas. Intenta de nuevo.";
        });
    }

    dateField.addEventListener("input", updateAvailableHours);
    dateField.addEventListener("change", updateAvailableHours);
    serviceSelect.addEventListener("change", updateAvailableHours);
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const message = document.getElementById("bookingMessage");
      const button = document.getElementById("bookingSubmit");
      const datos = {
        nombre: document.getElementById("bookingName").value,
        telefono: phoneField.value,
        servicio: serviceSelect.value,
        fecha: dateField.value,
        hora: timeField.value,
        acepta: document.getElementById("bookingTerms").checked
      };

      message.textContent = "";
      button.disabled = true;

      fetch("/api/reservas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
      })
        .then((respuesta) => respuesta.json())
        .then((resultado) => {
          if (resultado.error) {
            message.textContent = resultado.error;
            button.disabled = false;
            updateAvailableHours();
            return;
          }
          const servicio = serviceSelect.options[serviceSelect.selectedIndex].text;
          sessionStorage.setItem("mensajeCita", "Hola, soy " + datos.nombre + ". Reservé: " + servicio +
            ", el " + datos.fecha + " a las " + datos.hora + ". ¿Me envían las cuentas para el adelanto?");
          window.location.href = "confirmacion-reserva.html";
        })
        .catch(() => {
          message.textContent = "No se pudo guardar la cita. Intenta de nuevo.";
          button.disabled = false;
        });
    });
  }

  serviceSelect.addEventListener("change", () => {
    const service = services[serviceSelect.value];
    if (!service) return;

    previewImage.src = service.image;
    previewImage.alt = service.name;
    previewName.textContent = service.name;
    previewDescription.textContent = service.description;
    previewPrice.textContent = service.price;
    servicePreview.hidden = false;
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

// Slides de la galería
(function () {
  const slider = document.getElementById("gallerySlider");
  if (!slider) return;

  const items = slider.querySelectorAll(".gallery-item");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");
  const dots = document.getElementById("galleryDots");
  const previewImg = document.getElementById("previewImg");

  let page = 0;
  let perPage = getPerPage();

  // Fotos por página según el ancho (2 filas)
  function getPerPage() {
    if (window.innerWidth <= 520) return 4;
    if (window.innerWidth <= 760) return 6;
    return 8;
  }

  function showPage(newPage) {
    const totalPages = Math.ceil(items.length / perPage);
    if (newPage < 0 || newPage >= totalPages) return;
    page = newPage;

    const start = page * perPage;
    const end = start + perPage;

    for (let i = 0; i < items.length; i++) {
      items[i].hidden = i < start || i >= end;
    }

    const firstImg = items[start].querySelector("img");
    previewImg.src = firstImg.getAttribute("src");
    previewImg.alt = firstImg.alt;

    prevBtn.disabled = page === 0;
    nextBtn.disabled = page === totalPages - 1;

    dots.innerHTML = "";
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot";
      if (i === page) dot.classList.add("is-active");
      dot.setAttribute("aria-label", "Página " + (i + 1));
      dot.addEventListener("click", () => showPage(i));
      dots.appendChild(dot);
    }
  }

  prevBtn.addEventListener("click", () => showPage(page - 1));
  nextBtn.addEventListener("click", () => showPage(page + 1));

  // Deslizar con el dedo
  let startX = 0;
  slider.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].clientX;
  });
  slider.addEventListener("touchend", (e) => {
    const distance = e.changedTouches[0].clientX - startX;
    if (distance < -50) showPage(page + 1);
    if (distance > 50) showPage(page - 1);
  });

  // Recalcular al cambiar el tamaño de la pantalla
  window.addEventListener("resize", () => {
    const newPerPage = getPerPage();
    if (newPerPage === perPage) return;
    const firstItem = page * perPage;
    perPage = newPerPage;
    showPage(Math.floor(firstItem / perPage));
  });

  showPage(0);
})();

// Botón de WhatsApp en la confirmación
(function () {
  const link = document.getElementById("confirmationWhatsApp");
  if (!link) return;

  const text = sessionStorage.getItem("mensajeCita");
  if (!text) return;

  link.href = "https://wa.me/50488143409?text=" + encodeURIComponent(text);
})();
