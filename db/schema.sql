CREATE TABLE IF NOT EXISTS servicios (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  precio INTEGER NOT NULL,
  duracion INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS citas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  servicio TEXT NOT NULL REFERENCES servicios(id),
  inicio TEXT NOT NULL,
  fin TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'pendiente',
  vence INTEGER NOT NULL
);

-- DURACIONES DE PRUEBA (minutos). Cambiar con los datos del salón.
INSERT OR IGNORE INTO servicios (id, nombre, precio, duracion) VALUES
  ('esmaltado-semipermanente', 'Esmaltado semipermanente', 300, 60),
  ('bano-acrilico', 'Baño de acrílico sobre uña natural', 300, 60),
  ('unas-soft-gel', 'Uñas Soft Gel', 400, 120),
  ('disenos-mano-alzada', 'Diseños a mano alzada', 300, 120),
  ('pedicura-spa', 'Pedicura Spa con esmaltado en gel', 600, 120),
  ('unas-acrilicas-cover', 'Uñas acrílicas cover o sencillas', 400, 120),
  ('unas-acrilicas-disenos', 'Uñas acrílicas con diseños', 450, 180),
  ('keratin-frances', 'Keratin en gel más francés', 350, 60),
  ('keratin-gel', 'Keratin en gel', 300, 60);
