# Encaja

Planificador visual bilingüe para comprobar si objetos rectangulares caben en maletas, cajas, cajones o áreas de carga. Calcula distribución 2D, altura, volumen y peso.

## Desarrollo local

```powershell
npm install
npm run dev
```

## Cloudflare Pages

- Comando de compilación: `npm run build`
- Directorio de salida: `dist`
- No requiere variables de entorno, API keys ni servicios externos.

Antes de publicar, sustituye `https://encaja.example/` en `index.html`, `public/robots.txt` y `public/sitemap.xml`.

Los resultados son estimaciones rectangulares. Deja margen para cierres, asas, paredes, acolchado y formas irregulares.
