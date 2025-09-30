# Guía de Enrutamiento en Next.js 13+ App Router

Este proyecto demuestra la implementación completa del sistema de enrutamiento en Next.js 13+ utilizando el App Router. Incluye ejemplos de rutas básicas, layouts anidados, rutas dinámicas y rutas de captura total.

## Estructura del Proyecto

```
src/app/
├── layout.tsx                 # Layout raíz con navegación principal
├── page.tsx                   # Página de inicio
├── productos/
│   ├── layout.tsx            # Layout anidado para productos
│   ├── page.tsx              # Lista de productos
│   ├── electronicos/
│   │   └── page.tsx          # Categoría de electrónicos
│   ├── ropa/
│   │   └── page.tsx          # Categoría de ropa
│   └── [id]/
│       └── page.tsx          # Página dinámica de producto individual
├── blog/
│   ├── layout.tsx            # Layout anidado para blog
│   ├── page.tsx              # Lista de artículos
│   └── [slug]/
│       └── page.tsx          # Página dinámica de artículo
├── contacto/
│   └── page.tsx              # Página de contacto
└── docs/
    └── [...slug]/
        └── page.tsx          # Rutas catch-all para documentación
```

## Características Implementadas

### 1. Layout Raíz (`app/layout.tsx`)
- Estructura HTML básica con `<html>` y `<body>`
- Navegación principal con enlaces a todas las secciones
- Uso del componente `Link` de Next.js para navegación
- Estilos inline para simplicidad

### 2. Rutas Básicas
- **Página de Inicio** (`app/page.tsx`): Página principal con enlaces a otras secciones
- **Productos** (`app/productos/page.tsx`): Lista de productos con enlaces dinámicos
- **Blog** (`app/blog/page.tsx`): Lista de artículos con enlaces dinámicos
- **Contacto** (`app/contacto/page.tsx`): Información de contacto

### 3. Layouts Anidados
- **Layout de Productos** (`app/productos/layout.tsx`):
  - Título de sección
  - Navegación secundaria con enlaces a categorías
  - Área para contenido (`{children}`)
- **Layout de Blog** (`app/blog/layout.tsx`):
  - Título de sección
  - Navegación secundaria
  - Área para contenido (`{children}`)

### 4. Rutas Dinámicas
- **Productos Individuales** (`app/productos/[id]/page.tsx`):
  - Recibe parámetro `id` desde `params`
  - Muestra información específica del producto
  - Enlace para volver a la lista
- **Artículos de Blog** (`app/blog/[slug]/page.tsx`):
  - Recibe parámetro `slug` desde `params`
  - Muestra contenido del artículo
  - Enlace para volver a la lista

### 5. Rutas de Captura Total
- **Sistema de Documentación** (`app/docs/[...slug]/page.tsx`):
  - Maneja parámetro `params.slug` como array
  - Sistema de breadcrumbs: "Docs > Sección1 > Sección2 > ..."
  - Contenido dinámico basado en la ruta
  - Manejo del caso cuando slug está vacío

## Rutas Disponibles

### Rutas Básicas
- `/` - Página de inicio
- `/productos` - Lista de productos
- `/blog` - Lista de artículos
- `/contacto` - Información de contacto
- `/docs` - Documentación principal

### Rutas de Categorías
- `/productos/electronicos` - Productos electrónicos
- `/productos/ropa` - Productos de ropa

### Rutas Dinámicas
- `/productos/1` - Laptop
- `/productos/2` - Smartphone
- `/productos/3` - Tablet
- `/blog/introduccion-nextjs` - Artículo sobre Next.js
- `/blog/react-server-components` - Artículo sobre Server Components
- `/blog/app-router-guia` - Guía del App Router

### Rutas Catch-All
- `/docs/guia/instalacion` - Guía de instalación
- `/docs/api/componentes` - API de componentes
- `/docs/cualquier/ruta/anidada` - Cualquier ruta de documentación

## Conceptos Clave del App Router

### 1. Convención de Archivos
- `page.tsx` - Define una ruta pública
- `layout.tsx` - Define un layout compartido
- `[param]` - Parámetro dinámico
- `[...slug]` - Captura total (catch-all)

### 2. Layouts Anidados
- Los layouts se anidan automáticamente
- Cada nivel puede tener su propio layout
- Los layouts se comparten entre rutas del mismo nivel

### 3. Navegación
- Usar el componente `Link` de Next.js
- Navegación del lado del cliente
- Prefetching automático de rutas

### 4. Parámetros Dinámicos
- Acceso a parámetros a través de `params`
- Tipado con TypeScript
- Validación automática de rutas

## Cómo Probar

1. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Navega a `http://localhost:3000`

3. Explora las diferentes rutas:
   - Haz clic en los enlaces de navegación
   - Prueba las rutas dinámicas
   - Experimenta con las rutas catch-all

## Ejemplos de Uso

### Navegación Básica
```tsx
import Link from 'next/link';

<Link href="/productos">Ver Productos</Link>
```

### Parámetros Dinámicos
```tsx
interface PageProps {
  params: { id: string };
}

export default function Page({ params }: PageProps) {
  return <h1>Producto: {params.id}</h1>;
}
```

### Rutas Catch-All
```tsx
interface DocsProps {
  params: { slug: string[] };
}

export default function Docs({ params }: DocsProps) {
  const breadcrumbs = ['Docs', ...params.slug];
  return <h1>{breadcrumbs.join(' > ')}</h1>;
}
```

Este proyecto demuestra las capacidades completas del App Router de Next.js 13+, proporcionando una base sólida para entender y implementar sistemas de enrutamiento complejos.
