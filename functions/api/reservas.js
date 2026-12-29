import { onRequestGet as obtenerHoras } from "./horas.js";

// POST /api/reservas  { nombre, telefono, servicio, fecha, hora }
export async function onRequestPost(context) {
  const db = context.env.DB;
  let datos;
  try {
    datos = await context.request.json();
  } catch (error) {
    return Response.json({ error: "Datos no válidos" }, { status: 400 });
  }

  const nombre = String(datos.nombre || "").trim();
  if (nombre.length < 3 || !/^\d{8}$/.test(datos.telefono)) {
    return Response.json({ error: "Revisa tu nombre y teléfono" }, { status: 400 });
  }

  // La hora debe estar en la lista de horas libres
  const url = new URL("/api/horas", context.request.url);
  url.searchParams.set("fecha", datos.fecha);
  url.searchParams.set("servicio", datos.servicio);
  const respuesta = await obtenerHoras({ request: new Request(url), env: context.env });
  const libres = await respuesta.json();
  if (!libres.horas || !libres.horas.includes(datos.hora)) {
    return Response.json({ error: "Esa hora ya no está disponible" }, { status: 409 });
  }

  const inicio = datos.fecha + " " + datos.hora;
  const ahora = Math.floor(Date.now() / 1000);

  // Una sola instrucción: revisa el cruce y guarda, así no entran dos a la vez
  const resultado = await db.prepare(
    "INSERT INTO citas (nombre, telefono, servicio, inicio, fin, vence) " +
    "SELECT ?1, ?2, id, ?3, strftime('%Y-%m-%d %H:%M', ?3, '+' || duracion || ' minutes'), ?4 " +
    "FROM servicios WHERE id = ?5 AND NOT EXISTS (" +
    "SELECT 1 FROM citas WHERE (estado IN ('confirmada', 'completada') " +
    "OR (estado = 'pendiente' AND vence > ?6)) " +
    "AND inicio < strftime('%Y-%m-%d %H:%M', ?3, '+' || servicios.duracion || ' minutes') " +
    "AND fin > ?3)"
  ).bind(nombre, datos.telefono, inicio, ahora + 15 * 60, datos.servicio, ahora).run();

  if (resultado.meta.changes === 0) {
    return Response.json({ error: "Esa hora ya no está disponible" }, { status: 409 });
  }

  return Response.json({ id: resultado.meta.last_row_id }, { status: 201 });
}
