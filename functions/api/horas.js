// GET /api/horas?fecha=2027-01-05&servicio=keratin-gel
export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const fecha = url.searchParams.get("fecha");
  const servicioId = url.searchParams.get("servicio");
  const db = context.env.DB;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return Response.json({ error: "Fecha no válida" }, { status: 400 });
  }

  const servicio = await db.prepare("SELECT duracion FROM servicios WHERE id = ?")
    .bind(servicioId).first();
  if (!servicio) {
    return Response.json({ error: "Servicio no válido" }, { status: 400 });
  }

  // Domingo cerrado
  if (new Date(fecha + "T12:00:00Z").getUTCDay() === 0) {
    return Response.json({ horas: [] });
  }

  const ahora = Math.floor(Date.now() / 1000);
  const consulta = await db.prepare(
    "SELECT inicio, fin FROM citas WHERE substr(inicio, 1, 10) = ? " +
    "AND (estado IN ('confirmada', 'completada') OR (estado = 'pendiente' AND vence > ?))"
  ).bind(fecha, ahora).all();

  // Hora actual en Honduras (UTC-6)
  const ahoraLocal = new Date(Date.now() - 6 * 60 * 60 * 1000)
    .toISOString().slice(0, 16).replace("T", " ");

  const horas = [];
  for (let hora = 8; hora <= 16; hora++) {
    const inicio = fecha + " " + String(hora).padStart(2, "0") + ":00";
    const minutos = hora * 60 + servicio.duracion;
    if (minutos > 17 * 60 || inicio <= ahoraLocal) continue;

    const fin = fecha + " " + String(Math.floor(minutos / 60)).padStart(2, "0") +
      ":" + String(minutos % 60).padStart(2, "0");

    let ocupada = false;
    for (const cita of consulta.results) {
      if (inicio < cita.fin && fin > cita.inicio) ocupada = true;
    }
    if (!ocupada) horas.push(inicio.slice(11));
  }

  return Response.json({ horas: horas });
}
