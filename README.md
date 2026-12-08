# Gestor Salón Xanadú

Sitio estático: `index.html`, `css/styles.css`, `js/app.js` y `assets/logo.webp`.

## Publicar en GitHub Pages
1. Sube todo el contenido de esta carpeta a un repositorio.
2. Settings → Pages → Deploy from a branch → `main` / root.

## Conectar Supabase
1. En `js/app.js` pega tu URL y tu anon key en `SB_URL` y `SB_KEY`.
2. En el SQL Editor de Supabase:

```sql
create table xanadu_state (id text primary key, data jsonb);
alter table xanadu_state enable row level security;
```

Con la seguridad activada hace falta una política o login (Supabase Auth) para leer y escribir.
Mientras `SB_URL` esté vacío, los datos se guardan solo en el navegador.
