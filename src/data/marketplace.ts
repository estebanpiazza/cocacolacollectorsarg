export interface MarketplaceItem {
  id: number;
  title: string;
  description: string;
  category: string;
  condition: 'Nuevo' | 'Como nuevo' | 'Muy bueno' | 'Bueno' | 'Regular';
  price?: number;
  currency: 'ARS' | 'USD';
  negotiable: boolean;
  tradeOnly: boolean;
  sellerId: number;
  sellerName: string;
  sellerCity: string;
  sellerProvince: string;
  contact: {
    whatsapp?: string;
    email?: string;
    instagram?: string;
  };
  datePosted: string;
  featured: boolean;
  imageUrl?: string;
  year?: string;
  rarity: 'Común' | 'Poco común' | 'Raro' | 'Muy raro';
}

export const marketplaceItems: MarketplaceItem[] = [
  {
    id: 1,
    title: "Botella Conmemorativa Mundial '78",
    description: "Botella original de vidrio del Mundial de Fútbol Argentina 1978. Estado excelente, con etiqueta original. Pieza muy buscada por coleccionistas.",
    category: "Botellas",
    condition: "Muy bueno",
    price: 45000,
    currency: "ARS",
    negotiable: true,
    tradeOnly: false,
    sellerId: 2,
    sellerName: "María Elena Rodriguez",
    sellerCity: "Córdoba",
    sellerProvince: "Córdoba",
    contact: {
      whatsapp: "351-444-7890",
      email: "mariae.rodriguez@gmail.com"
    },
    datePosted: "2025-01-10",
    featured: true,
    year: "1978",
    rarity: "Raro"
  },
  {
    id: 2,
    title: "Cartel Esmaltado 'Helada y Servida Aquí'",
    description: "Auténtico cartel esmaltado de los años 50. Perfecto para restaurar o como está. Medidas: 60x40cm. Pieza de colección.",
    category: "Carteles",
    condition: "Bueno",
    price: 120000,
    currency: "ARS",
    negotiable: true,
    tradeOnly: false,
    sellerId: 4,
    sellerName: "Ana Gutierrez",
    sellerCity: "Mendoza",
    sellerProvince: "Mendoza",
    contact: {
      email: "ana.gutierrez.collector@yahoo.com.ar"
    },
    datePosted: "2025-01-08",
    featured: true,
    year: "1950s",
    rarity: "Muy raro"
  },
  {
    id: 3,
    title: "Set de Latas Copa América 2011",
    description: "Colección completa de latas conmemorativas de la Copa América Argentina 2011. 12 latas, cada una con diferente selección participante.",
    category: "Latas",
    condition: "Nuevo",
    price: 25000,
    currency: "ARS",
    negotiable: false,
    tradeOnly: false,
    sellerId: 3,
    sellerName: "Roberto Silva",
    sellerCity: "Rosario",
    sellerProvince: "Santa Fe",
    contact: {
      whatsapp: "341-666-5432",
      instagram: "@roberto_cocacola_rosario"
    },
    datePosted: "2025-01-12",
    featured: false,
    year: "2011",
    rarity: "Poco común"
  },
  {
    id: 4,
    title: "Bandeja Vintage Años 60",
    description: "Hermosa bandeja metálica de los años 60 con gráfica original de Coca-Cola. Ideal para servir o decorar. Sin óxido, muy buen estado.",
    category: "Memorabilia",
    condition: "Muy bueno",
    price: 35000,
    currency: "ARS",
    negotiable: true,
    tradeOnly: false,
    sellerId: 4,
    sellerName: "Ana Gutierrez",
    sellerCity: "Mendoza", 
    sellerProvince: "Mendoza",
    contact: {
      email: "ana.gutierrez.collector@yahoo.com.ar"
    },
    datePosted: "2025-01-05",
    featured: false,
    year: "1960s",
    rarity: "Poco común"
  },
  {
    id: 5,
    title: "Intercambio: Yo-yo por Camión de Juguete",
    description: "Ofrezco yo-yo oficial de Coca-Cola de los años 80 en perfecto estado. Busco camión de reparto en miniatura de la misma época. Solo intercambio.",
    category: "Juguetes",
    condition: "Como nuevo",
    currency: "ARS",
    negotiable: false,
    tradeOnly: true,
    sellerId: 5,
    sellerName: "Diego Fernandez",
    sellerCity: "La Plata",
    sellerProvince: "Buenos Aires",
    contact: {
      whatsapp: "221-777-3456",
      instagram: "@diego_cocacola_lp"
    },
    datePosted: "2025-01-11",
    featured: false,
    year: "1980s",
    rarity: "Común"
  },
  {
    id: 6,
    title: "Reloj de Pared Luminoso",
    description: "Reloj de pared con luz de neón. Funciona perfectamente, tanto el reloj como la iluminación. Pieza de decoración única para cualquier colección.",
    category: "Memorabilia",
    condition: "Muy bueno",
    price: 180000,
    currency: "ARS",
    negotiable: true,
    tradeOnly: false,
    sellerId: 1,
    sellerName: "Carlos Mendoza",
    sellerCity: "Buenos Aires",
    sellerProvince: "Buenos Aires",
    contact: {
      whatsapp: "11-5555-1234",
      email: "carlos.mendoza@email.com"
    },
    datePosted: "2025-01-09",
    featured: true,
    year: "1970s",
    rarity: "Raro"
  },
  {
    id: 7,
    title: "Vasos de Cristal Set x6",
    description: "Set completo de 6 vasos de cristal con logo de Coca-Cola. Producción argentina años 80. Perfectos para uso o colección.",
    category: "Cristalería",
    condition: "Como nuevo",
    price: 18000,
    currency: "ARS",
    negotiable: false,
    tradeOnly: false,
    sellerId: 6,
    sellerName: "Patricia Morales",
    sellerCity: "San Miguel de Tucumán",
    sellerProvince: "Tucumán",
    contact: {
      email: "patricia.morales@tucuman.gov.ar"
    },
    datePosted: "2025-01-07",
    featured: false,
    year: "1980s",
    rarity: "Común"
  },
  {
    id: 8,
    title: "Busco: Botellas de Plantas Cerradas",
    description: "Coleccionista serio busca botellas de plantas embotelladoras cerradas (Tucumán, Salta, etc.). Pago bien por piezas auténticas. Envío fotos primero.",
    category: "Botellas",
    condition: "Bueno",
    currency: "ARS",
    negotiable: true,
    tradeOnly: false,
    sellerId: 2,
    sellerName: "María Elena Rodriguez",
    sellerCity: "Córdoba",
    sellerProvince: "Córdoba",
    contact: {
      whatsapp: "351-444-7890",
      email: "mariae.rodriguez@gmail.com"
    },
    datePosted: "2025-01-13",
    featured: false,
    rarity: "Raro"
  }
];

export const marketplaceCategories = [
  "Todas las categorías",
  "Botellas",
  "Latas",
  "Carteles",
  "Memorabilia",
  "Cristalería", 
  "Juguetes"
];

export function getItemsByCategory(category: string) {
  if (category === "Todas las categorías") {
    return marketplaceItems;
  }
  return marketplaceItems.filter(item => item.category === category);
}

export function getFeaturedItems() {
  return marketplaceItems.filter(item => item.featured);
}

export function getItemsBySeller(sellerId: number) {
  return marketplaceItems.filter(item => item.sellerId === sellerId);
}

export function formatPrice(price: number | undefined, currency: string, negotiable: boolean, tradeOnly: boolean) {
  if (tradeOnly) return "Solo intercambio";
  if (!price) return "Consultar precio";
  
  const formatter = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: currency === 'ARS' ? 'ARS' : 'USD',
    minimumFractionDigits: 0
  });
  
  const formattedPrice = formatter.format(price);
  return negotiable ? `${formattedPrice} (negociable)` : formattedPrice;
}