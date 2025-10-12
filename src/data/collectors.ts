// Datos de ejemplo de coleccionistas argentinos
export interface Collector {
  id: number;
  name: string;
  city: string;
  province: string;
  specialties: string[];
  yearsCollecting: number;
  totalItems: number;
  contact: {
    email?: string;
    phone?: string;
    whatsapp?: string;
    instagram?: string;
  };
  description: string;
  featured: boolean;
  profileImage?: string;
}

export const collectors: Collector[] = [
  {
    id: 1,
    name: "Carlos Mendoza",
    city: "Buenos Aires",
    province: "Buenos Aires",
    specialties: ["Botellas vintage", "Carteles publicitarios", "Merchandising deportivo"],
    yearsCollecting: 25,
    totalItems: 450,
    contact: {
      email: "carlos.mendoza@email.com",
      whatsapp: "11-5555-1234",
      instagram: "@carlos_cocacola_collector"
    },
    description: "Especializado en piezas de los años 50-80. Tengo la colección más completa de carteles publicitarios de Coca-Cola en Argentina. Siempre buscando intercambios y dispuesto a ayudar a nuevos coleccionistas.",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 2,
    name: "María Elena Rodriguez",
    city: "Córdoba",
    province: "Córdoba",
    specialties: ["Botellas de vidrio", "Vasos y copas", "Memorabilia navideña"],
    yearsCollecting: 18,
    totalItems: 320,
    contact: {
      email: "mariae.rodriguez@gmail.com",
      phone: "351-444-7890",
      instagram: "@maria_cocacola_cordoba"
    },
    description: "Apasionada por las botellas de vidrio de diferentes épocas. Tengo piezas únicas de la producción argentina desde 1960. Me encanta conectar con otros coleccionistas del interior del país.",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 3,
    name: "Roberto Silva",
    city: "Rosario",
    province: "Santa Fe",
    specialties: ["Latas vintage", "Pins y chapitas", "Juguetes promocionales"],
    yearsCollecting: 12,
    totalItems: 280,
    contact: {
      email: "rsilva.collector@hotmail.com",
      whatsapp: "341-666-5432",
      instagram: "@roberto_cocacola_rosario"
    },
    description: "Colecciono principalmente latas de diferentes países. Tengo una gran variedad de piezas de Argentina, Brasil y Estados Unidos. Activo en ferias de coleccionables.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 4,
    name: "Ana Gutierrez",
    city: "Mendoza",
    province: "Mendoza",
    specialties: ["Carteles metálicos", "Bandejas vintage", "Relojes"],
    yearsCollecting: 30,
    totalItems: 520,
    contact: {
      email: "ana.gutierrez.collector@yahoo.com.ar",
      phone: "261-333-9876"
    },
    description: "Veterana coleccionista con más de 30 años de experiencia. Especializada en piezas metálicas y de decoración. Tengo varias piezas únicas de la época dorada de la publicidad.",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 5,
    name: "Diego Fernandez",
    city: "La Plata",
    province: "Buenos Aires",
    specialties: ["Botellas conmemorativas", "Figuras de colección", "Memorabilia mundialista"],
    yearsCollecting: 8,
    totalItems: 150,
    contact: {
      whatsapp: "221-777-3456",
      instagram: "@diego_cocacola_lp"
    },
    description: "Coleccionista joven enfocado en piezas conmemorativas, especialmente relacionadas con mundiales de fútbol y eventos especiales. Siempre buscando piezas nuevas.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 6,
    name: "Patricia Morales",
    city: "San Miguel de Tucumán", 
    province: "Tucumán",
    specialties: ["Vasos de vidrio", "Servilletas vintage", "Publicidad gráfica"],
    yearsCollecting: 15,
    totalItems: 200,
    contact: {
      email: "patricia.morales@tucuman.gov.ar",
      phone: "381-555-2468"
    },
    description: "Represento el norte argentino en la comunidad. Mi colección incluye muchas piezas de distribución local y regional. Me gusta preservar la historia publicitaria de Coca-Cola en el NOA.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face&auto=format"
  }
];

export function getCollectorsByProvince() {
  return collectors.reduce((acc, collector) => {
    if (!acc[collector.province]) {
      acc[collector.province] = [];
    }
    acc[collector.province].push(collector);
    return acc;
  }, {} as Record<string, Collector[]>);
}

export function getFeaturedCollectors() {
  return collectors.filter(collector => collector.featured);
}

export function getCollectorById(id: number) {
  return collectors.find(collector => collector.id === id);
}