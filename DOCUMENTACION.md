# Documentación de la práctica

Documento de seguimiento de la PEC3 (Frameworks: Introducción a Angular y formularios). Se describe, en tercera persona, lo realizado para cubrir cada enunciado, con capturas de la carpeta `capturas/`.

La solución implementada corresponde a la rama **`artificial-routing-pec3`**.

---

## Ejercicio 1 — Instalación, Angular CLI y proyecto `ecommerce`

El enunciado exige instalar Angular CLI, usar pnpm, crear la carpeta `PEC3_Ej_Prac` e inicializar el proyecto `ecommerce`.

### Instalación de Angular CLI con pnpm

Se instaló `@angular/cli` de forma global mediante pnpm. La terminal muestra la versión **22.3.0** y pnpm **v12.26.0**. Queda cubierto el requisito de CLI, con la salvedad de que el curso cita Angular 21 y el CLI actual genera Angular 22.

![Instalación de Angular CLI 22.3.0 con pnpm](../capturas/Captura%20de%20pantalla%202026-12-06%20a%20les%2011.13.45.png)

En la captura se observa el comando `pnpm install -g @angular/cli`, la dependencia añadida y, a continuación, el arranque de `ng new` para crear el proyecto.

### Decisión: Tailwind CSS

El enunciado permite frameworks CSS (cita Bootstrap como ejemplo) y deja la maquetación libre. Se ha **decidido trabajar con Tailwind CSS** en toda la práctica, frente a CSS plano, Sass o Bootstrap.

La elección se hizo en el asistente de `ng new` (sistema de hojas de estilo). Queda integrada de origen: `tailwindcss` y `@tailwindcss/postcss` en el proyecto, `.postcssrc.json` y `@import 'tailwindcss'` en `src/styles.css`. Los componentes se estilan con clases utility en las plantillas. Los `.css` de componente se omiten salvo cuando el enunciado pide una directiva concreta (por ejemplo `ngClass` en el ejercicio 3).

### Decisión: signals

Se ha **decidido usar signals** para el estado de los componentes (`signal`, `set`, `update`; en plantilla se lee con `nombre()`). El enunciado no lo exige; forma parte de Angular 22 y se aplicará en toda la práctica. No se mutará un objeto anidado sin notificar al signal.

### Carpeta `PEC3_Ej_Prac` y asistente de `ng new`

Se creó el directorio `PEC3_Ej_Prac` y, dentro de él, se ejecutó `ng new ecommerce`. El asistente preguntó el sistema de estilos; se seleccionó **Tailwind CSS**.

![Asistente de ng new: elección de Tailwind CSS](../capturas/Captura%20de%20pantalla%202026-12-06%20a%20les%2011.16.38.png)

En la captura se ve `mkdir PEC3_Ej_Prac`, el `cd` a esa ruta y el listado de opciones de hoja de estilo, con el cursor sobre Tailwind CSS.

### Resultado de la generación del proyecto

La generación finalizó con Tailwind, **sin SSR/SSG** y **sin** integración de herramientas de IA. El CLI creó `package.json`, `src/`, PostCSS, `styles.css` y el resto del esqueleto. El mensaje *Directory is already under version control* indica que git no se reinicializó en ese paso: el repositorio quedó ligado al proyecto Angular, como pide el enunciado.

![Salida de ng new ecommerce con Tailwind y ficheros creados](../capturas/Captura%20de%20pantalla%202026-12-06%20a%20les%2011.17.43.png)

Durante el desarrollo se han incorporado los cambios al repositorio local con `git add` y `git commit`. `node_modules` y `.angular` no se versionan: constan en `.gitignore` (`/node_modules` y `/.angular`).

---

## Ejercicio 2 — Componente `article-item`

El enunciado pide un componente standalone que muestre un artículo (`Article`), con cantidad incrementable y estilo distinto si está a la venta.

### Generación del componente

Se generó el componente con Angular CLI, sin `--standalone`, porque en Angular 22 ese modo es el predeterminado.

```bash
pnpm exec ng generate component article-item
```

![Generación de article-item con Angular CLI](../capturas/Captura%20de%20pantalla%202026-12-06%20a%20les%2011.43.56.png)

En la captura aparecen los ficheros bajo `src/app/article-item/`. El componente no declara `styleUrl`: el estilo se hace con Tailwind en la plantilla. Posteriormente se ubicó en `src/app/components/article-item/`.

### Modelo `Article`

La interfaz está en `src/app/interfaces/article.interface.ts`, con los campos exigidos (`name`, `imageUrl`, `price`, `isOnSale`, `quantityInCart`) y `id: number` para el `track` de la lista y la actualización por identificador.

### Datos y presentación

`ArticleItem` declara **`article = input.required<Article>()`**. El padre `article-list` pasa cada artículo en el `@for`. La cantidad visible es `article().quantityInCart`. Los botones +/− emiten un objeto `ArticleQuantityChange` hacia el padre; el botón − usa `[disabled]` cuando la cantidad es 0.

La plantilla maqueta una card de producto (Tailwind):

- Contenedor `<article>` con `rounded-2xl`, sombra y anillo.
- Distinción visual según `isOnSale` (badge «En venta» / «Sin stock»).
- Imagen a ancho completo (`object-cover`).
- Nombre, precio y stepper de cantidad.

`App` no monta la card de forma aislada: las cards se muestran dentro de `article-list` cuando la vista es Inicio o Artículos.

---

## Ejercicio 3 — Directivas

Se ha trabajado sobre `article-item`. Se importó `NgClass` en el standalone.

El precio usa `[ngClass]`: `text-zinc-400` si `isOnSale` es falso y `text-zinc-900` si es verdadero. El tamaño (`text-2xl font-semibold`) queda en `class` fija, de modo que en este campo se emplea la directiva `ngClass` que pide el enunciado.

El stepper (cantidad y botones +/−) está envuelto en `@if (article().isOnSale)`. Si el artículo no está a la venta, esos nodos no se renderizan. Foto, badge y nombre siguen visibles. No se usa `*ngIf`.

---

## Ejercicio 4 — `article-list`

El componente `article-list` (`src/app/components/article-list/`) mantiene un `signal` con tres artículos (`id` 1, 2 y 3; dos en venta y uno no). La plantilla es **inline** y recorre el array con `@for` y `track article.id`, instanciando un `article-item` por elemento.

`article-item` recibe el `Article` por input y emite `articleQuantityChange`. El padre implementa `onQuantityChange`: localiza el artículo por `id` y actualiza `quantityInCart` de forma inmutable (`articles.update`, `map` y `{ ...item, quantityInCart }`).

`article-item` usa `ChangeDetectionStrategy.OnPush`. La lista es la vista por defecto de la aplicación (Inicio).

---

## Ejercicio 5 — `navbar` y cambio de vista

El enunciado pide un menú (Inicio, Artículos, Nuevo artículo template, Nuevo artículo reactivo) y conmutar los componentes con **`@if`**, sin el router nativo de Angular.

En esta implementación no se usa `Router`, `provideRouter`, `router-outlet` ni `routerLink`. `App` guarda un `signal` `view` (`home` | `articles` | `template` | `reactive`). `app.html` muestra un único componente según ese valor.

| Vista | Componente |
| --- | --- |
| `home` (Inicio, valor inicial) | `ArticleList` |
| `articles` (Artículos) | `ArticleList` (la misma lista) |
| `template` | `ArticleNewTemplate` |
| `reactive` | `ArticleNewReactive` |

`App` es el marco: columna a altura de viewport (`bg-zinc-100`), `app-navbar` y `<main>`.

`Navbar` (`src/app/components/shared/navbar`) está estilada con Tailwind. La marca «Ecommerce» vuelve a Inicio. Las cuatro opciones son **botones**: emiten `viewChange`; `App` actualiza `view` y el `@if` muestra un componente y oculta los demás. La opción activa se distingue con una pastilla oscura.

`src/styles.css` importa Tailwind y declara `font-family: 'Inter', sans-serif` en `html`. Si Inter no está instalada en el sistema, el navegador usa la sans-serif genérica.

---

## Ejercicio 6 — Formulario dirigido por plantilla

El componente `article-new-template` (`src/app/pages/article-new-template/`) implementa el alta con **template-driven forms**: `FormsModule`, referencia `#articleForm="ngForm"` y agrupación `ngModelGroup="article"`. No se emplea la API reactiva.

Campos: nombre, precio (`type="number"`), URL de imagen y checkbox «en venta». Todos son obligatorios salvo el checkbox. La URL se valida con la directiva `pattern` (debe comenzar por `http://` o `https://`, incluir al menos un carácter alfanumérico, un punto y un TLD de 2 o 3 letras).

Los mensajes de error se muestran con `@if` cuando el control es inválido y está `touched` o `dirty`, o el formulario se ha enviado (`submitted`). En el estado inicial no hay errores visibles.

Si el formulario es válido, `ngSubmit` escribe el valor en consola (`console.log`). El artículo **no** se añade a la lista, de acuerdo con el enunciado. La card del formulario va centrada (`mx-auto max-w-lg`). El componente se muestra cuando `view` vale `template`.

---

## Ejercicio 7 — Formulario reactivo

El componente `article-new-reactive` (`src/app/components/article-new-reactive/`) replica el alta con formularios reactivos. Se importa `ReactiveFormsModule` y se construye un `FormGroup` denominado **`articleForm`** con `FormBuilder`.

Validaciones: `Validators.required` en todos los campos salvo el checkbox; `Validators.min(0.1)` en el precio; `Validators.pattern` en la URL. El nombre lleva además **`NameArticleValidator`** (`src/app/validators/name-article.validator.ts`), que rechaza los valores Prueba, Test, Mock y Fake.

Los errores se muestran con `@if` si el control está `dirty` o `touched`. Tras el envío se llama a `markAllAsTouched()`. Un envío válido produce `console.log` del valor; el artículo no se incorpora a la lista. El componente se muestra cuando `view` vale `reactive`.
