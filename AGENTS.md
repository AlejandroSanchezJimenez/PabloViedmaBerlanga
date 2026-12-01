# AGENTS.md — Portfolio Pablo Viedma (DAM & Editor de Vídeo)

Este documento define las directrices, arquitectura y roles de agentes para el desarrollo del portfolio híbrido de **Pablo Viedma** (Desarrollador Multiplataforma DAM + Editor de Vídeo).

## Stack Técnico
- **Framework:** React + Vite + TypeScript
- **Estilos:** Tailwind CSS
- **Animaciones (opcional):** Framer Motion
- **Despliegue:** GitHub Pages mediante GitHub Actions (`.github/workflows/deploy.yml`)
- **Navegación:** Single Page con scroll por secciones (evita 404 en GitHub Pages). Si se añaden rutas, usar `HashRouter`.

## Reglas de Oro del Proyecto
1. **Cero archivos de vídeo pesados (`.mp4`, `.mov`, `.avi`) en el repositorio:** Los vídeos de edición se alojan en YouTube (públicos u ocultos) o Vimeo. En `public/img/` solo se guardan miniaturas optimizadas (`.webp` o `.jpg` ligeros) y assets estáticos (foto de perfil, CV en `.pdf`).
2. **Separación de datos e interfaz:** Todo el contenido editable del portfolio (perfil, proyectos, formación, vídeos y herramientas) vive en JSONs independientes dentro de `public/config/` (`profile.json`, `projects.json`, `education.json`, `videos.json`, `tools.json`), tipados en `src/types/config.ts` y editables desde la ruta `#/admin` sin backend.
3. **Doble perfil claro (DAM + Vídeo):** El diseño debe permitir que tanto un recruiter técnico como un cliente de edición de vídeo encuentren rápido lo que buscan (selector/filtro o navegación directa en el Hero).
4. **Configuración de `base` en Vite:** `vite.config.ts` debe mantener configurado `base` acorde al nombre del repositorio en GitHub (ej. `'/pablo_viedma/'` o `'/'` si es `usuario.github.io`).
5. **Calidad y verificación:** Todo cambio debe pasar `npm run build` (incluyendo compilación TypeScript) sin errores antes de darse por terminado.
6. **Estética moderna — Cero "AI Slop":** Evitar diseños genéricos de plantilla (gradientes morados/índigo genéricos, tarjetas simétricas idénticas, iconos decorativos sin propósito o layouts planos de SaaS). El diseño debe tener corte moderno y personalidad visual que demuestre capacidad técnica y audiovisual:
   - **Paleta:** Negros profundos (`#05070B`, `#0B0F17`), azules eléctricos/cobalto (`#2563EB`, `#3B82F6`, `#38BDF8`) y acentos en verde esmeralda/neón (`#10B981`, `#22C55E`) para estados activos, métricas y CTAs clave.
   - **Elementos de impacto:** Layout asimétrico / bento, tipografía display + monoespaciada (`Space Grotesk` + `JetBrains Mono`), detalles inspirados en IDE/terminal para DAM y en timeline/timecode NLE para vídeo, e interacciones cuidadas.

## Estructura Objetivo
```text
pablo_viedma/
├── .github/workflows/deploy.yml
├── public/img/
├── src/
│   ├── data/
│   │   ├── profile.ts
│   │   ├── devProjects.ts
│   │   └── videoProjects.ts
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── DevSection.tsx
│   │   ├── VideoSection.tsx
│   │   ├── VideoModal.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   └── main.tsx
├── AGENTS.md
└── vite.config.ts
```

## Roles de Agentes del Proyecto
- **`portfolio-architect`**: Encargado de la estructura React + TypeScript + Tailwind CSS, creación de componentes modulares, diseño responsive y separación limpia de datos en `src/data/`.
- **`devops-pages`**: Encargado de la configuración de Vite (`base`), pipeline de despliegue automático en `.github/workflows/deploy.yml`, verificación de `npm run build` y optimización de assets estáticos.
- **`content-ui-reviewer`**: Encargado de revisar la coherencia visual y funcional del doble perfil (DAM + Edición de vídeo), accesibilidad básica, enlaces externos y ausencia de archivos pesados en el repo.
