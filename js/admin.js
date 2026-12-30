(function () {
  const login = document.getElementById("adminLogin");
  const keyField = document.getElementById("adminKey");
  const message = document.getElementById("adminMessage");
  const list = document.getElementById("adminList");

  const estados = {
    pendiente: "Pendiente de pago",
    confirmada: "Confirmada",
    cancelada: "Cancelada",
    reembolso_pendiente: "Falta devolver el adelanto",
    reembolsada: "Adelanto devuelto"
  };

  function addLine(card, text) {
    const p = document.createElement("p");
    p.textContent = text;
    card.append(p);
  }

  function addButton(card, text, id, accion) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button";
    button.textContent = text;
    button.addEventListener("click", () => {
      if (!window.confirm(text + ": ¿seguro?")) return;
      changeAppointment(id, accion);
    });
    card.append(button);
  }

  function showAppointments(citas) {
    list.replaceChildren();
    if (citas.length === 0) message.textContent = "No hay citas próximas.";

    for (const cita of citas) {
      const card = document.createElement("article");
      card.className = "admin-card";

      let estado = estados[cita.estado];
      if (cita.estado === "pendiente" && cita.vence < Date.now() / 1000) estado = "Venció el plazo de pago";

      addLine(card, cita.inicio + " a " + cita.fin.slice(11) + " · " + estado);
      addLine(card, cita.nombre + " · " + cita.telefono);
      addLine(card, cita.servicio);

      if (cita.estado === "pendiente") {
        addButton(card, "Confirmar pago", cita.id, "confirmar");
        addButton(card, "Cancelar", cita.id, "cancelar");
      }
      if (cita.estado === "confirmada") {
        addButton(card, "Cancelar con devolución", cita.id, "devolver");
        addButton(card, "Cancelar sin devolución", cita.id, "cancelar");
      }
      if (cita.estado === "reembolso_pendiente") {
        addButton(card, "Ya devolví el dinero", cita.id, "devuelto");
      }
      list.append(card);
    }
  }

  function loadAppointments() {
    fetch("/api/admin/citas", { headers: { "x-clave": encodeURIComponent(keyField.value) } })
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        if (datos.error) {
          message.textContent = datos.error;
          list.replaceChildren();
          return;
        }
        login.hidden = true;
        showAppointments(datos.citas);
      })
      .catch(() => {
        message.textContent = "No se pudieron cargar las citas.";
      });
  }

  function changeAppointment(id, accion) {
    fetch("/api/admin/citas", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-clave": encodeURIComponent(keyField.value) },
      body: JSON.stringify({ id: id, accion: accion })
    })
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        message.textContent = "";
        if (datos.error) message.textContent = datos.error;
        loadAppointments();
      })
      .catch(() => {
        message.textContent = "No se pudo guardar el cambio.";
      });
  }

  login.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "";
    loadAppointments();
  });
})();
