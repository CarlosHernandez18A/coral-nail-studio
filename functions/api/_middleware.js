// Muestra el error de la API (quitar antes de publicar en main)
export async function onRequest(context) {
  try {
    return await context.next();
  } catch (error) {
    return Response.json(
      { error: error.message, tieneDB: Boolean(context.env.DB) },
      { status: 500 }
    );
  }
}
