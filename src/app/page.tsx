import Link from 'next/link';
import ImageSlider from '@/components/ImageSlider';
import { getUpcomingEvents, getFeaturedEvents, formatEventDate, getEventTypeIcon, getEventTypeColor } from '@/data/events';

export default function Home() {
  const upcomingEvents = getUpcomingEvents();
  const featuredEvents = getFeaturedEvents();
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bienvenido a la Comunidad de 
              <span className="block text-yellow-300">Coleccionistas Coca-Cola</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Descubre la pasión por coleccionar. Conecta con otros entusiastas. 
              Encuentra piezas únicas de la historia de Coca-Cola en Argentina.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/coleccionistas" 
                className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Ver Coleccionistas
              </Link>
              <Link 
                href="/colecciones" 
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
              >
                Explorar Colecciones
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Image Slider Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Galería de Colecciones Destacadas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descubre las piezas más impresionantes de nuestra comunidad
            </p>
          </div>
          <ImageSlider />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Qué encontrarás aquí?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-3 !text-red-600" style={{color: '#dc2626'}}>Coleccionistas</h3>
              <p className="text-gray-900">
                Conoce a los coleccionistas más apasionados de Argentina. 
                Descubre sus especialidades y conéctate con ellos.
              </p>
              <Link href="/coleccionistas" className="inline-block mt-4 text-red-600 font-semibold hover:text-red-700">
                Ver todos →
              </Link>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">🥤</div>
              <h3 className="text-xl font-bold mb-3 !text-red-600" style={{color: '#dc2626'}}>Colecciones</h3>
              <p className="text-gray-900">
                Explora colecciones únicas de botellas, latas, carteles y 
                memorabilia de diferentes épocas.
              </p>
              <Link href="/colecciones" className="inline-block mt-4 text-red-600 font-semibold hover:text-red-700">
                Explorar →
              </Link>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">🛍️</div>
              <h3 className="text-xl font-bold mb-3 !text-red-600" style={{color: '#dc2626'}}>Marketplace</h3>
              <p className="text-gray-900">
                Encuentra piezas en venta o intercambio. Conecta directamente 
                con otros coleccionistas para hacer tratos.
              </p>
              <Link href="/marketplace" className="inline-block mt-4 text-red-600 font-semibold hover:text-red-700">
                Ver ofertas →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-red-200">Coleccionistas Activos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-red-200">Piezas Catalogadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15</div>
              <div className="text-red-200">Provincias Representadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100</div>
              <div className="text-red-200">Años de Historia</div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Próximos Eventos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Únete a nuestros encuentros, ferias e intercambios en todo el país
            </p>
          </div>

          {featuredEvents.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Eventos Destacados</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredEvents.map((event) => (
                  <div key={event.id} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden">
                    {event.image && (
                      <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${event.image})` }}>
                        <div className="h-full bg-black bg-opacity-40 flex items-end">
                          <div className="p-4">
                            <span className={`inline-block text-xs px-2 py-1 rounded ${getEventTypeColor(event.type)}`}>
                              {getEventTypeIcon(event.type)} {event.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="p-6">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h4>
                      <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                      
                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <span className="mr-2">📅</span>
                          <span>{formatEventDate(event.date)} - {event.time}hs</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">📍</span>
                          <span>{event.location.venue}, {event.location.city}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">👤</span>
                          <span>Organiza: {event.organizer}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {event.contact.whatsapp && (
                          <a 
                            href={`https://wa.me/54${event.contact.whatsapp.replace(/[-\s]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-600 hover:text-green-700 text-sm bg-green-50 px-3 py-1 rounded"
                          >
                            📱 WhatsApp
                          </a>
                        )}
                        {event.contact.email && (
                          <a 
                            href={`mailto:${event.contact.email}`}
                            className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded"
                          >
                            ✉️ Email
                          </a>
                        )}
                        {event.contact.instagram && (
                          <a 
                            href={`https://instagram.com/${event.contact.instagram.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-pink-600 hover:text-pink-700 text-sm bg-pink-50 px-3 py-1 rounded"
                          >
                            📸 Instagram
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All Upcoming Events */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Todos los Eventos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.slice(0, 6).map((event) => (
                <div key={event.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs px-2 py-1 rounded ${getEventTypeColor(event.type)}`}>
                      {getEventTypeIcon(event.type)} {event.type}
                    </span>
                    {event.featured && (
                      <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                        ⭐
                      </span>
                    )}
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-2">{event.title}</h4>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-1 text-xs text-gray-600 mb-3">
                    <div>📅 {formatEventDate(event.date)}</div>
                    <div>🕐 {event.time}hs</div>
                    <div>📍 {event.location.city}, {event.location.province}</div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">👤 {event.organizer}</span>
                    <div className="flex gap-1">
                      {event.contact.whatsapp && (
                        <a 
                          href={`https://wa.me/54${event.contact.whatsapp.replace(/[-\s]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:text-green-700 text-sm"
                        >
                          📱
                        </a>
                      )}
                      {event.contact.email && (
                        <a 
                          href={`mailto:${event.contact.email}`}
                          className="text-blue-600 hover:text-blue-700 text-sm"
                        >
                          ✉️
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            ¿Eres coleccionista de Coca-Cola?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Únete a nuestra comunidad y conecta con otros apasionados como tú. 
            Comparte tu colección, aprende de otros y encuentra esas piezas que tanto buscas.
          </p>
          <Link 
            href="/contacto" 
            className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Contáctanos
          </Link>
        </div>
      </section>
    </div>
  );
}
