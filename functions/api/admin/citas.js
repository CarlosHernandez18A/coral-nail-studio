// Panel de la dueña. La clave se guarda en Cloudflare como secreto ADMIN_CLAVE
function autorizado(context) {
  const clave = context.env.ADMIN_CLAVE;
  if (!clave) return false;
  return context.request.headers.get("x-clave") === encodeURIComponent(clave);
}

// GET /api/admin/citas : citas desde hoy
export async function onRequestGet(context) {
  if (!autorizado(context)) {
    return Response.json({ error: "Clave incorrecta" }, { status: 401 });
  }

  // Fecha de hoy en Honduras (UTC-6)
  const hoy = new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const consulta = await context.env.DB.prepare(
    "SELECT citas.id, citas.nombre, telefono, servicios.nombre AS servicio, inicio, fin, estado, vence " +
    "FROM citas JOIN servicios ON servicios.id = citas.servicio " +
    "WHERE inicio >= ? OR estado = 'reembolso_pendiente' ORDER BY inicio"
  ).bind(hoy).all();

  return Response.json({ citas: consulta.results });
}

// POST /api/admin/citas  { id, accion }
export async function onRequestPost(context) {
  if (!autorizado(context)) {
    return Response.json({ error: "Clave incorrecta" }, { status: 401 });
  }

  const datos = await context.request.json();
  const db = context.env.DB;
  const ahora = Math.floor(Date.now() / 1000);
  let consulta;

  if (datos.accion === "confirmar") {
    // Solo confirma si ninguna otra cita ocupa ese horario
    consulta = db.prepare(
      "UPDATE citas SET estado = 'confirmada' WHERE id = ?1 AND estado = 'pendiente' AND NOT EXISTS (" +
      "SELECT 1 FROM citas AS otra WHERE otra.id <> ?1 AND (otra.estado IN ('confirmada', 'completada') " +
      "OR (otra.estado = 'pendiente' AND otra.vence > ?2)) " +
      "AND otra.inicio < citas.fin AND otra.fin > citas.inicio)"
    ).bind(datos.id, ahora);
  } else if (datos.accion === "cancelar") {
    consulta = db.prepare(
      "UPDATE citas SET estado = 'cancelada' WHERE id = ? AND estado IN ('pendiente', 'confirmada')"
    ).bind(datos.id);
  } else if (datos.accion === "devolver") {
    consulta = db.prepare(
      "UPDATE citas SET estado = 'reembolso_pendiente' WHERE id = ? AND estado = 'confirmada'"
    ).bind(datos.id);
  } else if (datos.accion === "devuelto") {
    consulta = db.prepare(
      "UPDATE citas SET estado = 'reembolsada' WHERE id = ? AND estado = 'reembolso_pendiente'"
    ).bind(datos.id);
  } else {
    return Response.json({ error: "Acción no válida" }, { status: 400 });
  }

  const resultado = await consulta.run();
  if (resultado.meta.changes === 0) {
    return Response.json({ error: "No se pudo: la hora está ocupada o la cita ya cambió" }, { status: 409 });
  }
  return Response.json({ ok: true });
}
