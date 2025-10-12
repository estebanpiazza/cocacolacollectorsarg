export interface Collection {
  id: number;
  title: string;
  description: string;
  collectorId: number;
  collectorName: string;
  city: string;
  province: string;
  category: string;
  itemCount: number;
  yearRange: string;
  highlights: string[];
  featured: boolean;
  imageUrl?: string;
}

export const collections: Collection[] = [
  {
    id: 1,
    title: "Carteles Publicitarios Vintage",
    description: "Colección completa de carteles publicitarios de Coca-Cola Argentina desde 1950 hasta 1985. Incluye piezas originales de campañas icónicas y carteles de punto de venta únicos.",
    collectorId: 1,
    collectorName: "Carlos Mendoza",
    city: "Buenos Aires",
    province: "Buenos Aires",
    category: "Carteles y Publicidad",
    itemCount: 45,
    yearRange: "1950-1985",
    highlights: [
      "Cartel original 'Tomá Coca-Cola bien helada' (1962)",
      "Serie completa de carteles navideños años 70",
      "Cartel gigante de vidrio iluminado (1978)"
    ],
    featured: true
  },
  {
    id: 2,
    title: "Botellas de Vidrio Argentinas",
    description: "Extensa colección de botellas de vidrio producidas en Argentina. Incluye diferentes tamaños, formas y diseños especiales de diferentes plantas embotelladoras del país.",
    collectorId: 2,
    collectorName: "María Elena Rodriguez",
    city: "Córdoba",
    province: "Córdoba",
    category: "Botellas",
    itemCount: 120,
    yearRange: "1960-2000",
    highlights: [
      "Botella conmemorativa Mundial '78",
      "Serie completa de botellas regionales",
      "Botellas de plantas cerradas (Córdoba, Rosario, Tucumán)"
    ],
    featured: true
  },
  {
    id: 3,
    title: "Latas Internacionales",
    description: "Colección diversa de latas de Coca-Cola de Argentina y otros países. Enfoque especial en ediciones limitadas y diseños conmemorativos.",
    collectorId: 3,
    collectorName: "Roberto Silva",
    city: "Rosario",
    province: "Santa Fe",
    category: "Latas",
    itemCount: 85,
    yearRange: "1980-2023",
    highlights: [
      "Primera lata argentina (1980)",
      "Serie completa Copa América 2011",
      "Latas de los Juegos Olímpicos de diferentes años"
    ],
    featured: false
  },
  {
    id: 4,
    title: "Memorabilia Metálica Clásica",
    description: "Piezas metálicas vintage incluyendo bandejas, carteles esmaltados, relojes y elementos decorativos de los años dorados de la publicidad.",
    collectorId: 4,
    collectorName: "Ana Gutierrez",
    city: "Mendoza",
    province: "Mendoza",
    category: "Memorabilia Metálica",
    itemCount: 65,
    yearRange: "1940-1970",
    highlights: [
      "Bandeja original de los años 40",
      "Cartel esmaltado de estación de servicio",
      "Reloj de pared luminoso vintage"
    ],
    featured: true
  },
  {
    id: 5,
    title: "Ediciones Mundialistas",
    description: "Colección especializada en productos conmemorativos de los mundiales de fútbol, con énfasis especial en Argentina '78 y otras copas del mundo.",
    collectorId: 5,
    collectorName: "Diego Fernandez",
    city: "La Plata",
    province: "Buenos Aires",
    category: "Conmemorativas",
    itemCount: 40,
    yearRange: "1978-2022",
    highlights: [
      "Set completo Mundial Argentina '78",
      "Botellas conmemorativas Brasil 2014",
      "Latas especiales Qatar 2022"
    ],
    featured: false
  },
  {
    id: 6,
    title: "Vasos y Cristalería del NOA",
    description: "Colección de vasos, copas y cristalería de Coca-Cola con foco en piezas distribuidas en el norte argentino. Incluye piezas regionales únicas.",
    collectorId: 6,
    collectorName: "Patricia Morales",
    city: "San Miguel de Tucumán",
    province: "Tucumán",
    category: "Cristalería",
    itemCount: 55,
    yearRange: "1965-1995",
    highlights: [
      "Vasos de la planta Tucumán (cerrada en 1992)",
      "Set de copas de cristal años 80",
      "Jarras promocionales regionales"
    ],
    featured: false
  },
  {
    id: 7,
    title: "Juguetes y Promocionales Infantiles",
    description: "Amplia variedad de juguetes, figuras y artículos promocionales dirigidos al público infantil. Desde yo-yos hasta camiones de juguete.",
    collectorId: 1,
    collectorName: "Carlos Mendoza",
    city: "Buenos Aires",
    province: "Buenos Aires",
    category: "Juguetes",
    itemCount: 75,
    yearRange: "1970-2010",
    highlights: [
      "Yo-yo oficial Coca-Cola años 80",
      "Camión de reparto en miniatura",
      "Figuras del Oso Polar navideño"
    ],
    featured: false
  }
];

export const categories = [
  "Todas las categorías",
  "Carteles y Publicidad",
  "Botellas",
  "Latas", 
  "Memorabilia Metálica",
  "Cristalería",
  "Conmemorativas",
  "Juguetes"
];

export function getCollectionsByCategory(category: string) {
  if (category === "Todas las categorías") {
    return collections;
  }
  return collections.filter(collection => collection.category === category);
}

export function getFeaturedCollections() {
  return collections.filter(collection => collection.featured);
}

export function getCollectionById(id: number) {
  return collections.find(collection => collection.id === id);
}

export function getCollectionsByCollector(collectorId: number) {
  return collections.filter(collection => collection.collectorId === collectorId);
}