# Asistnt — legal.insomnio.pe

Landing de campaña para **Asistnt**: consulta de información de expediente judicial por WhatsApp.

## URLs

| Entorno | URL |
| --- | --- |
| Firebase Hosting (actual) | https://asistnt-21beb.web.app |
| Dominio definitivo (SEO) | https://legal.insomnio.pe |

El SEO (`SITE_ORIGIN`, `robots.txt`, `sitemap`, OG) ya apunta a `legal.insomnio.pe`. Todavía no está conectado al Hosting; mientras tanto el deploy vive en la URL de Firebase.

## Instalación

```bash
npm i
npm run dev
```

```bash
npm run build   # producción
npm run preview # preview del build
npm run deploy  # build + Firebase Hosting
```

## Stack

- Vue 3 + TypeScript + Vite
- Tailwind CSS v4
- Vue Router + vue-i18n (ES / EN)
- Three.js (WebGL)
- html-to-image (textura del documento para el crumple)
- Lucide (íconos del carrusel)

## Qué incluye

| Parte | Qué es |
| --- | --- |
| Hero | Copy + lámpara; hay que jalar la tira para “encender” |
| Documento | Tour con scroll: expediente, notas, chat WhatsApp |
| Beneficios | Cards glass (grid mobile / marquee desktop) |
| Testimonios | Carrusel glass |
| CTA + footer | WhatsApp real + links legales |
| `/terminos` | Términos, privacidad, costos, contacto |
| Nav | Top bar (desktop) + menú modal (mobile) |

También: persistencia de luz/scroll en sesión, SEO básico (`robots.txt`, `sitemap.xml`, OG, JSON-LD).

## Animación / movimiento

- **Hero (Three.js):** cuerda física + luz al jalar
- **Documento (scroll + CSS):** zoom/lift del papel, highlighter, notas
- **Crumple (Three.js):** el papel se arruga y da paso al chat
- **Chat:** burbujas que aparecen con el progreso de scroll
- **Beneficios:** auto-scroll horizontal en desktop
- **Testimonios:** transición entre cards

No usa GSAP. El scroll storytelling es manual (listeners + progreso).

## Estructura

```
src/
  features/   # hero, document, chat, crumple, guide, testimonials, cta, nav
  views/      # HomeView, TermsView
  components/ # LanguageSwitcher
  composables/
  utils/
  i18n/
public/       # favicon, og-image, robots, sitemap
```

Amadeo Flores
# asistnt-website
