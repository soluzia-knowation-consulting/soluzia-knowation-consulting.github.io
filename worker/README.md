# Formulario de contacto con persistencia propia (Cloudflare Worker + D1)

El formulario de `/contacto` y `/en/contact` envía los datos a `https://api.soluzia.com.co/contacto`,
un Worker de Cloudflare que los guarda en la base de datos D1 de SoluzIA. El sitio sigue 100%
en GitHub Pages; el Worker vive en un subdominio propio con dominio personalizado.

## Despliegue (una sola vez, ~15 minutos)

1. **Crear la base de datos** — Cloudflare dashboard → *Storage & Databases* → *D1* → *Create*:
   - Database name: `soluzia-contacto`
   - Copia el **database ID** y pégalo en `worker/wrangler.toml` (campo `database_id`).

2. **Crear la tabla** — en el dashboard D1 → *Console* → pega el contenido de `worker/schema.sql`
   → *Run*. (Alternativa: `npx wrangler d1 execute soluzia-contacto --file=schema.sql --remote`)

3. **Desplegar el Worker**:
   ```
   cd worker
   npx wrangler login      # abre el navegador y autoriza con tu cuenta Cloudflare
   npx wrangler deploy
   ```

4. **Dominio propio** — dashboard → *Workers & Pages* → `soluzia-contacto` → *Settings* →
   *Domains & Routes* → *Add* → *Custom domain*: `api.soluzia.com.co`.
   Cloudflare crea el registro DNS automáticamente. Los registros del sitio
   (GitHub Pages) no se tocan para nada.

5. **Probar**:
   ```
   curl -X POST https://api.soluzia.com.co/contacto -H "Content-Type: application/json" \
     -d '{"name":"Prueba","email":"tu@correo.com","message":"Hola"}'
   ```
   Debe responder `{"ok":true}`. El registro queda visible en el dashboard D1 →
   `soluzia-contacto` → Console → `SELECT * FROM submissions ORDER BY id DESC LIMIT 10;`

## Opcionales

- **Notificaciones por correo a varios destinatarios** (recomendado para no perder leads):
  cada envío notifica a los correos de `NOTIFY_TO` (`federico.urzola@soluzia.co,jose.rosales@soluzia.co`,
  configurable en `wrangler.toml`, separados por coma) con un resumen de todos los datos:
  nombre, correo, teléfono, empresa, país, idioma, fecha de recepción y el mensaje.
  Pasos: crea cuenta gratis en [resend.com](https://resend.com) (3.000 correos/mes) →
  *Domains* → **Add domain**: `soluzia.click` → agrega los registros SPF/DKIM que indica
  en el DNS de Cloudflare (la zona ya está allí) → *Verify* → crea una **API key** →
  `npx wrangler secret put RESEND_API_KEY` (desde la carpeta `worker/`).
  Con el dominio verificado, el remitente es `notificaciones@soluzia.click` (`NOTIFY_FROM`).

- **Turnstile anti-spam** (además del honeypot y el límite por IP que ya trae):
  dashboard → *Turnstile` → widget para `soluzia.com.co` → copia la *secret key* →
  `npx wrangler secret put TURNSTILE_SECRET`. (El widget del lado del sitio se añade después,
  pidiéndomelo.)

## Datos que se guardan por envío

`name`, `email`, `phone`, `company`, `country`, `message`, `locale` + `ip`, `user_agent`
(solo para prevenir abuso) y `created_at`. Ver `worker/schema.sql`.

## Consultar los envíos

- Dashboard: D1 → `soluzia-contacto` → Console:
  `SELECT created_at, name, email, phone, company, country, message FROM submissions ORDER BY id DESC;`
- Terminal: `npx wrangler d1 execute soluzia-contacto --remote --command "SELECT * FROM submissions ORDER BY id DESC LIMIT 20"`
