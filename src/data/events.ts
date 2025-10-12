export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: {
    venue: string;
    city: string;
    province: string;
    address?: string;
  };
  type: 'encuentro' | 'feria' | 'intercambio' | 'exposicion' | 'virtual';
  organizer: string;
  contact: {
    email?: string;
    whatsapp?: string;
    instagram?: string;
  };
  featured: boolean;
  image?: string;
}

export const upcomingEvents: Event[] = [
  {
    id: 1,
    title: "Encuentro de Coleccionistas Buenos Aires",
    description: "Gran encuentro trimestral de coleccionistas de la zona metropolitana. Intercambios, compra-venta y charlas sobre las últimas adquisiciones.",
    date: "2025-01-25",
    time: "14:00",
    location: {
      venue: "Club Atlético San Lorenzo",
      city: "Buenos Aires",
      province: "Buenos Aires",
      address: "Av. La Plata 1782, Barracas"
    },
    type: "encuentro",
    organizer: "Carlos Mendoza",
    contact: {
      whatsapp: "11-5555-1234",
      email: "carlos.mendoza@email.com"
    },
    featured: true,
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=400&fit=crop&auto=format"
  },
  {
    id: 2,
    title: "Feria de Coleccionables Córdoba",
    description: "Participación especial en la feria mensual de coleccionables con stand dedicado a Coca-Cola. Oportunidad única para encontrar piezas raras.",
    date: "2025-02-15",
    time: "10:00",
    location: {
      venue: "Centro de Convenciones Córdoba",
      city: "Córdoba",
      province: "Córdoba",
      address: "Av. Poeta Lugones 420"
    },
    type: "feria",
    organizer: "María Elena Rodriguez",
    contact: {
      whatsapp: "351-444-7890",
      email: "mariae.rodriguez@gmail.com"
    },
    featured: true,
    image: "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&h=400&fit=crop&auto=format"
  },
  {
    id: 3,
    title: "Intercambio Virtual Nacional",
    description: "Evento online para intercambiar piezas entre coleccionistas de todo el país. Modalidad por videollamada grupal con sistema de turnos.",
    date: "2025-01-20",
    time: "19:00",
    location: {
      venue: "Plataforma Zoom",
      city: "Virtual",
      province: "Nacional"
    },
    type: "virtual",
    organizer: "Diego Fernandez",
    contact: {
      whatsapp: "221-777-3456",
      instagram: "@diego_cocacola_lp"
    },
    featured: false,
    image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&h=400&fit=crop&auto=format"
  },
  {
    id: 4,
    title: "Exposición Coca-Cola Vintage",
    description: "Exposición especial de piezas de los años 50-80 en el Museo de la Historia Urbana. Entrada libre y gratuita.",
    date: "2025-03-10",
    time: "16:00",
    location: {
      venue: "Museo de la Historia Urbana",
      city: "Rosario",
      province: "Santa Fe",
      address: "Sarmiento 2630"
    },
    type: "exposicion",
    organizer: "Roberto Silva",
    contact: {
      whatsapp: "341-666-5432",
      instagram: "@roberto_cocacola_rosario"
    },
    featured: false,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop&auto=format"
  }
];

export interface GalleryImage {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  collectorName: string;
  category: string;
  year?: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Cartel Vintage 'Tomá Coca-Cola'",
    description: "Cartel original de los años 60 en perfecto estado de conservación",
    imageUrl: "https://images.unsplash.com/photo-1594736797933-d0b22d50e60d?w=800&h=600&fit=crop&auto=format",
    collectorName: "Carlos Mendoza",
    category: "Carteles",
    year: "1962"
  },
  {
    id: 2,
    title: "Colección de Botellas Mundialistas",
    description: "Set completo de botellas conmemorativas del Mundial Argentina '78",
    imageUrl: "https://images.unsplash.com/photo-1565736963537-5c2e3194bb03?w=800&h=600&fit=crop&auto=format",
    collectorName: "María Elena Rodriguez",
    category: "Botellas",
    year: "1978"
  },
  {
    id: 3,
    title: "Bandeja Metálica Art Déco",
    description: "Hermosa bandeja de los años 40 con diseño Art Déco original",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format",
    collectorName: "Ana Gutierrez",
    category: "Memorabilia",
    year: "1942"
  },
  {
    id: 4,
    title: "Latas Internacionales Vintage",
    description: "Colección de latas de diferentes países de los años 80 y 90",
    imageUrl: "https://images.unsplash.com/photo-1610952019047-ba9e6c90ad4d?w=800&h=600&fit=crop&auto=format",
    collectorName: "Roberto Silva",
    category: "Latas",
    year: "1985-1995"
  },
  {
    id: 5,
    title: "Reloj de Pared Luminoso",
    description: "Reloj vintage con neón funcionando, pieza de decoración única",
    imageUrl: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&h=600&fit=crop&auto=format",
    collectorName: "Carlos Mendoza",
    category: "Memorabilia",
    year: "1975"
  },
  {
    id: 6,
    title: "Cristalería Regional del NOA",
    description: "Vasos y copas de la antigua planta embotelladora de Tucumán",
    imageUrl: "https://images.unsplash.com/photo-1584286595398-a59f21d43cd4?w=800&h=600&fit=crop&auto=format",
    collectorName: "Patricia Morales",
    category: "Cristalería",
    year: "1980s"
  }
];

export function getFeaturedEvents() {
  return upcomingEvents.filter(event => event.featured);
}

export function getUpcomingEvents() {
  const today = new Date();
  return upcomingEvents.filter(event => new Date(event.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function formatEventDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function getEventTypeIcon(type: string) {
  switch (type) {
    case 'encuentro': return '🤝';
    case 'feria': return '🛍️';
    case 'intercambio': return '🔄';
    case 'exposicion': return '🏛️';
    case 'virtual': return '💻';
    default: return '📅';
  }
}

export function getEventTypeColor(type: string) {
  switch (type) {
    case 'encuentro': return 'bg-blue-100 text-blue-800';
    case 'feria': return 'bg-green-100 text-green-800';
    case 'intercambio': return 'bg-orange-100 text-orange-800';
    case 'exposicion': return 'bg-purple-100 text-purple-800';
    case 'virtual': return 'bg-indigo-100 text-indigo-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}