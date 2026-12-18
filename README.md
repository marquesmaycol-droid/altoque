# altoque — Ventas al instante

Aplicación web SPA para agencias de turismo organizada en 3 espacios por intención, onboarding en 4 pasos y portal operativo.

## Rutas principales

- `/` — **Inicio**: Propuesta principal + bloque con pestañas `[El problema real | Cómo funciona (85/15)]`
- `/demo` (`/portal`) — **Pruébalo en vivo**: Selector `[Simulador WhatsApp | Portal de agencia]`
- `/planes` — **Planes y respaldo**: Planes Simbiótico / Escala Mixto, comparativa, validación Cusco y FAQ
- `/registro` — Onboarding de agencia (4 pasos)
- `/app` — Portal operativo (`hoy`, `reservas`, `tours`, `precios`, `cupos`, `cuenta`)

## Desarrollo local

```bash
npm install
npm run dev
```

## Verificación y compilación

```bash
npm run lint
npm run build
```

## Despliegue

- **Vercel**: [vercel.json](vercel.json)
- **Netlify**: [netlify.toml](netlify.toml) y [public/_redirects](public/_redirects)
- **Cloudflare Pages**: `npm run build` (`dist`) + [public/_redirects](public/_redirects)
- **Node.js (Render / Railway / Cloud Run / VPS)**: `npm run build` y `npm start` (`node server.mjs`, escucha en `process.env.PORT || 3000` y expone `/health`)
