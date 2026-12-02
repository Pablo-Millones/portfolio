# Pablo Millones — Portafolio Profesional

Portafolio web interactivo diseñado para centralizar proyectos, experiencia profesional, competencias técnicas y canales de contacto de **Pablo Millones** (*Analista de Automatización y Procesos · AI-Augmented Full Stack Developer*).

## Enlaces

- **Sitio en vivo (Vercel):** https://portfolio-ne8iynwpo-pablo-millones-projects.vercel.app/
- **Repositorio:** https://github.com/Pablo-Millones/portfolio
- **LinkedIn:** https://www.linkedin.com/in/pablo-millones/
- **GitHub:** https://github.com/Pablo-Millones
- **Correo:** `pabloxmillones@gmail.com`

---

## Características principales

- **Hero interactivo (`STUDIO_SIGNAL // PATCH_01`)**: selector de modos (`AUTOMATION`, `AI ENGINEERING`, `AUDIO & HARDWARE`), copiado rápido de correo en un clic y acceso directo a redes y CV en PDF.
- **Pilares profesionales**: Automatización & Flujos con IA, Arquitectura Web Full Stack & Datos, y Audio DSP / I+D / Hardware Maker.
- **Hub de Proyectos filtrable**: filtros por categoría (`Todos`, `Automatización & IA`, `Full Stack & ERP`, `Audio & Hardware`, `Seguridad & Mobile`) y modal de detalle técnico con Desafío, Arquitectura/Solución y Stack.
- **Stack Tecnológico y Trayectoria**: experiencia en PROVEPRO, desarrollo Freelance, formación en AIEP y competencias técnicas agrupadas.
- **Tema Claro / Oscuro** y diseño responsivo (`375px` a `1440px+`).
- **Descarga directa de CV**: disponible en `public/CV-Pablo-Millones.pdf`.

## Proyectos incluidos

| Proyecto | Categoría | Stack principal |
|---|---|---|
| **Auto Tender** | Automatización & IA | Python, APIs REST, Web Scraping, DOCX/PDF, Excel VBA |
| **Blue-Cat ERP / POS** | Full Stack & ERP | PHP, MySQL, JavaScript, GitHub CI |
| **Santerra Buffet** | Automatización & IA | Tailwind CSS, Python Serverless, NVIDIA NIM, Vercel |
| **Suite Audio, IA & Hardware** | Audio & Hardware | C++ (VST/DSP), Python, DALL·E API, Microcontroladores, MIDI |
| **Cipher Ninja** | Seguridad & Mobile | JavaScript, HTML5, CSS3 (Client-Side) |
| **Antispam Móvil** | Seguridad & Mobile | Kotlin, Android SDK |

---

## Stack del portafolio

- **React** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** + íconos SVG personalizados

## Estructura del proyecto

```text
portfolio/
├── public/
│   ├── CV-Pablo-Millones.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AboutPillars.jsx
│   │   ├── BrandIcons.jsx
│   │   ├── ContactFooter.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsHub.jsx
│   │   ├── TechStack.jsx
│   │   └── Timeline.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   └── index.css
├── index.html
└── vite.config.js
```

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

## Personalización y despliegue

- Para actualizar proyectos, enlaces (`repoUrl`, `demoUrl`), experiencia o tecnologías, edita [`src/data/portfolioData.js`](src/data/portfolioData.js).
- Configurado con `base: './'` en [`vite.config.js`](vite.config.js) para funcionar tanto en **Vercel** como en **GitHub Pages** (rama `gh-pages`).
