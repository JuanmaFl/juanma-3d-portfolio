# 🎨 Juanma 3D Portfolio

**Stack:** Next.js 15 (App Router) | React Three Fiber | Framer Motion | Tailwind CSS v4 | Vercel

##  Proyecto
Portfolio interactivo con escena 3D inmersiva. Visualiza habilidades técnicas a través de geometrías 3D animadas.

##  Fases de Desarrollo
- [x] Fase 0: Git + Estructura base
- [x] Fase 1: Stack inicial (Next.js + RTF)
- [ ] Fase 2: Componente 3D simple
- [ ] Fase 3: Scroll + Mouse tracking
- [ ] Fase 4: Framer Motion sync
- [ ] Fase 5: Deploy Vercel

##  Stack Actual (2026)
- **Framework:** Next.js 15 con App Router
- **3D Engine:** Three.js + React Three Fiber v8
- **Animación:** Framer Motion v11
- **Estilos:** Tailwind CSS v4
- **Hosting:** Vercel (zero-config)

##  Estructura
```
juanma-3d-portfolio/
├── src/
│   ├── app/                 # App Router (Next.js)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── 3d/             # Componentes Three Fiber
│   │   └── layout/         # Layouts
│   └── styles/
│       └── globals.css
├── public/
│   └── assets/             # Modelos 3D, texturas
├── .env.example
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

##  Quick Start
```bash
npm install
npm run dev
# Abre http://localhost:3000
```

---
**Autor:** JuanmaFl  
**GitHub:** https://github.com/JuanmaFl/juanma-3d-portfolio
```

---

##  Checklist Visual en VS Code
```
juanma-3d-portfolio/
├── ✅ .gitignore
├── ✅ package.json
├── ✅ next.config.js
├── ✅ tailwind.config.ts
├── ✅ postcss.config.js
├── ✅ tsconfig.json
├── ✅ .env.example
├── ✅ README.md
├── src/
│   ├── ✅ app/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── 3d/
│   └── styles/
│       └── globals.css
└── public/
    └── assets/