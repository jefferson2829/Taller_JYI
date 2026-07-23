# Taller J&I — Sitio web

Sitio web del **Servicio Técnico Industrial J&I** (torno, acero inoxidable y arreglos industriales), construido como Single Page Application con React, TypeScript y Vite.

## Stack

- **React 19** + **TypeScript**
- **Vite** (build y dev server)
- **react-router-dom v7** (rutas del sitio)
- **ESLint** (linting)
- Sin framework de estilos externo: CSS plano en `src/index.css`

## Estructura del proyecto

```
frontend/
├── public/                # Archivos estáticos servidos tal cual
│   ├── logo.png            # Logo del taller
│   ├── hero.png             # Imagen principal de la home
│   ├── icons.svg
│   └── catalog/             # Fotos de cada producto/trabajo del catálogo
├── src/
│   ├── main.tsx             # Punto de entrada de React
│   ├── App.tsx               # Definición de rutas
│   ├── index.css              # Estilos globales
│   ├── components/
│   │   ├── Layout.tsx          # Header + Footer + contenido de cada página
│   │   ├── Header.tsx
│   │   └── Footer.tsx           # Incluye links a /privacidad y /terminos
│   ├── pages/
│   │   ├── HomePage.tsx         # "/"
│   │   ├── CatalogoPage.tsx     # "/catalogo"
│   │   ├── HistoriaPage.tsx     # "/historia"
│   │   ├── ContactoPage.tsx     # "/contacto"
│   │   ├── PrivacidadPage.tsx   # "/privacidad" — política de datos personales
│   │   └── TerminosPage.tsx     # "/terminos" — términos y condiciones
│   ├── data/
│   │   └── site.ts               # ⚙️ Toda la info editable del sitio (ver abajo)
│   └── assets/
├── index.html
├── vite.config.ts
└── package.json
```

## Cómo editar el contenido del sitio

Casi todo el contenido (textos, datos de contacto, ubicación, catálogo de productos) vive en un solo archivo:

**`src/data/site.ts`**

Ahí puedes cambiar:

- `name`, `tagline`, `description` — textos generales del taller
- `logo` / `heroImage` — reemplaza el archivo en `public/` con el mismo nombre para actualizar la imagen
- `location` — dirección, horario, y el link de Google Maps (`mapsEmbedUrl` debe generarse desde *Compartir → Insertar un mapa* en Google Maps; el link normal de "Compartir" no funciona embebido)
- `contact` — teléfono, correo y número de WhatsApp (`whatsapp` debe ser solo dígitos con código de país, ej. `573143122582`)
- `products` — arreglo con cada producto del catálogo (nombre, categoría, descripción, imagen). Las imágenes van en `public/catalog/` y deben coincidir con el `image` de cada producto.

No es necesario tocar los componentes (`Header`, `Footer`, páginas) para actualizar contenido — solo `site.ts` y las imágenes en `public/`.

Los textos de `PrivacidadPage.tsx` y `TerminosPage.tsx` se editan directamente en esos archivos (son texto fijo, no vienen de `site.ts`), por si necesitas ajustar la redacción legal más adelante.

## Desarrollo

Requiere Node.js y pnpm (el proyecto trae `pnpm-lock.yaml`).

```bash
pnpm install       # instalar dependencias
pnpm dev           # servidor de desarrollo con hot reload
pnpm build         # build de producción (tsc + vite build) → carpeta dist/
pnpm preview       # servir el build de producción localmente
pnpm lint          # correr ESLint
```

## Formulario de contacto

El formulario de `/contacto` **no envía datos a ningún servidor ni base de datos**. Al enviarlo, arma un mensaje de texto y abre WhatsApp Web/App con ese mensaje prellenado hacia el número del taller (`site.contact.whatsapp`). El usuario decide si finalmente lo envía desde su propio WhatsApp. Justo antes del botón de envío se muestra un aviso con enlace a la política de privacidad.

## Cumplimiento legal

El sitio ya incluye:

- **Política de tratamiento de datos personales** (`/privacidad`), alineada con la Ley 1581 de 2012 (Colombia).
- **Términos y condiciones** (`/terminos`).
- Aviso de privacidad visible en el formulario de contacto.

Puntos que siguen bajo responsabilidad del dueño del sitio (no son de código):

- Confirmar que **todas las fotos de `public/catalog/`** son propias o tienen licencia de uso — cualquier foto sacada de internet sin permiso debe reemplazarse.
- Revisar el texto legal periódicamente si el sitio cambia (por ejemplo, si en el futuro se agrega analítica, un formulario que sí guarde datos en servidor, o venta en línea), ya que en ese caso el texto actual dejaría de ser suficiente y conviene una revisión con un abogado.

## Despliegue

El comando `pnpm build` genera una carpeta `dist/` lista para servir como sitio estático (Netlify, Vercel, GitHub Pages, hosting compartido, etc.). Como usa `react-router-dom` con rutas del lado del cliente, el hosting debe redirigir cualquier ruta desconocida a `index.html` (fallback SPA) para que `/catalogo`, `/historia`, `/contacto`, `/privacidad` y `/terminos` funcionen al recargar la página directamente.
