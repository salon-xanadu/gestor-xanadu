# Gestor Salón Xanadú

Archivos: `index.html`, `css/styles.css`, `js/config.js`, `js/app.js`, `assets/logo.webp`.

## 1. Publicar en GitHub Pages
Sube el contenido de esta carpeta al repositorio (index.html en la raíz) y activa Settings → Pages → `main` / root.

## 2. Conectar Supabase
1. En `js/config.js` pega la **URL** del proyecto (`https://xxxx.supabase.co`) y la **anon / publishable key**.
2. En Supabase → SQL Editor, ejecuta todo esto:

```sql
create table if not exists xanadu_state (id text primary key, data jsonb not null);
alter table xanadu_state enable row level security;
create policy "leer" on xanadu_state for select to authenticated using (true);
create policy "crear admin" on xanadu_state for insert to authenticated
  with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "actualizar" on xanadu_state for update to authenticated using (true) with check (true);
```

3. Authentication → Users → Add user (correo y contraseña, marca "Auto confirm user").
4. Para que un usuario sea administrador, en el SQL Editor:

```sql
update auth.users set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}' where email = 'tucorreo@ejemplo.com';
```

Los demás usuarios entran como Ventas. La esquina inferior del menú muestra "Conectado a Supabase" o el error exacto.

Nota: todo el sistema se guarda en una sola fila, así que las restricciones de Ventas son solo visuales. Para separarlas de verdad hay que pasar a tablas distintas.
