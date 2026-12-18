# Mathew's Burger — Sitio Web (Astro + Tailwind CSS)

Proyecto web para **Mathew's Burger (Vélez, Santander)** construido con **Astro** y **Tailwind CSS**, listo para desarrollo local y despliegue en **Cloudflare Pages**.

## Comandos rápidos

```bash
npm install
npm run dev
```

Abre `http://localhost:4321` en tu navegador.

## Dónde editar el contenido

- **Menú, precios, WhatsApp y link de DCR Studio:** `src/data/menu.ts`
- **Logo:** `public/images/logo.png` (ya incluido y recortado en círculo)
- **Fotos de los platos:** reemplaza las URLs en `src/data/menu.ts` por tus fotos locales guardadas en `public/images/` (por ejemplo `/images/papas-mathews.jpg`).
- **Fondo parallax/blur:** `src/styles/global.css` en la clase `.fondo-parallax`.

## Despliegue en Cloudflare Pages

1. Sube este proyecto a un repositorio en GitHub.
2. En Cloudflare Pages selecciona el repositorio.
3. Configura:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
