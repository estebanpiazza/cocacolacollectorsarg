# Coleccionistas de Coca-Cola de Argentina 🥤

## Descripción

Sitio web de la comunidad de coleccionistas de Coca-Cola en Argentina. Una plataforma para conectar entusiastas, mostrar colecciones únicas y facilitar el intercambio/venta de piezas de colección.

Inspirado en [cocacolaclub.org](https://www.cocacolaclub.org) y basado en la comunidad de [@argentina_collectors](https://www.instagram.com/argentina_collectors/?hl=es).

## Características

### 🏠 Página Principal
- Hero section con llamados a la acción
- Secciones destacadas (Coleccionistas, Colecciones, Marketplace)
- Estadísticas de la comunidad
- Diseño responsive con tema Coca-Cola

### 👥 Directorio de Coleccionistas
- Perfiles de coleccionistas de todo el país
- Información de contacto y especialidades
- Ubicación por provincia
- Enlaces directos a WhatsApp, Instagram y email

### 🥤 Galería de Colecciones  
- Showcase de colecciones destacadas
- Filtrado por categorías (Botellas, Latas, Carteles, etc.)
- Descripción detallada de cada colección
- Información del período y piezas destacadas

### 🛍️ Marketplace
- Items en venta e intercambio
- Filtros por categoría, condición y tipo de transacción
- Información de precios y contacto directo
- Sistema de rareza de piezas

### 📞 Página de Contacto
- Formulario para nuevos coleccionistas
- FAQ sobre la comunidad
- Información de redes sociales

## Tecnologías Utilizadas

- **Next.js 15** - Framework de React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **ESLint** - Linting de código

## Instalación y Desarrollo

```bash
# Clonar el repositorio
git clone [url-del-repo]

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

## Estructura del Proyecto

```
src/
├── app/                    # App Router pages
│   ├── coleccionistas/     # Directorio de coleccionistas
│   ├── colecciones/        # Galería de colecciones
│   ├── marketplace/        # Marketplace de compra/venta
│   ├── contacto/           # Página de contacto
│   └── layout.tsx          # Layout principal
├── components/             # Componentes reutilizables
│   ├── Header.tsx          # Navegación principal
│   └── Footer.tsx          # Pie de página
└── data/                   # Datos estáticos
    ├── collectors.ts       # Información de coleccionistas
    ├── collections.ts      # Datos de colecciones
    └── marketplace.ts      # Items del marketplace
```

## Datos de Ejemplo

El sitio incluye datos de ejemplo de:
- **6 coleccionistas** de diferentes provincias argentinas
- **7 colecciones** categorizadas (carteles, botellas, latas, etc.)
- **8 items** del marketplace con diferentes tipos de transacción

## Contribuir

Para agregar tu perfil o colección:
1. Contacta a través del formulario del sitio
2. Envía información y fotos de tu colección
3. Proporciona datos de contacto

## Disclaimer

Esta es una página no oficial de fans y coleccionistas. Coca-Cola® es una marca registrada de The Coca-Cola Company.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
