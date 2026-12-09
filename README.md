# Ecommerce — PEC3

Login UOC: cftaboada
Nombre y apellidos: Carlo Fidel Taboada Petersson

**Para corregir esta PEC hay que usar la rama `artificial-routing-pec3`**, no `main`.

El `README.md` que pide el enunciado está en la raíz de `PEC3/` (`../../README.md` respecto a esta carpeta). Ahí van login UOC, nombre y la descripción de la práctica.

## Arranque (rama: artificial-routing-pec3) 

```bash
git checkout artificial-routing-pec3
pnpm install
pnpm start
```

Navegador: `http://localhost:4200/`.

## Resumen de lo implementado

Navegación con **`@if`** (sin router). Vistas: Inicio y Artículos → `article-list`; Nuevo artículo template → formulario template-driven; Nuevo artículo reactivo → formulario reactivo (`articleForm`, `NameArticleValidator`).