import Link from 'next/link';
import { collectors, getFeaturedCollectors } from '@/data/collectors';

export default function ColeccionistasPage() {
  const featuredCollectors = getFeaturedCollectors();
  const allCollectors = collectors;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Coleccionistas de Argentina
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce a los apasionados coleccionistas de Coca-Cola de todo el país. 
            Cada uno tiene su historia y especialidad única.
          </p>
        </div>

        {/* Featured Collectors */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Coleccionistas Destacados</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredCollectors.map((collector) => (
              <div key={collector.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <img 
                        src={collector.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(collector.name)}&background=dc2626&color=fff&size=80`} 
                        alt={collector.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-red-200"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900">{collector.name}</h3>
                      <p className="text-gray-600">📍 {collector.city}, {collector.province}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-red-600">{collector.totalItems}</div>
                      <div className="text-sm text-gray-500">piezas</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                    {collector.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Especialidades:</h4>
                    <div className="flex flex-wrap gap-2">
                      {collector.specialties.map((specialty, index) => (
                        <span key={index} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      🕒 {collector.yearsCollecting} años coleccionando
                    </div>
                    <div className="flex gap-2">
                      {collector.contact.whatsapp && (
                        <a 
                          href={`https://wa.me/54${collector.contact.whatsapp.replace(/[-\s]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:text-green-700"
                          title="WhatsApp"
                        >
                          📱
                        </a>
                      )}
                      {collector.contact.instagram && (
                        <a 
                          href={`https://instagram.com/${collector.contact.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-600 hover:text-pink-700"
                          title="Instagram"
                        >
                          📸
                        </a>
                      )}
                      {collector.contact.email && (
                        <a 
                          href={`mailto:${collector.contact.email}`}
                          className="text-blue-600 hover:text-blue-700"
                          title="Email"
                        >
                          ✉️
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Collectors */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Todos los Coleccionistas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCollectors.map((collector) => (
              <div key={collector.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0">
                    <img 
                      src={collector.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(collector.name)}&background=dc2626&color=fff&size=60`} 
                      alt={collector.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-red-200"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{collector.name}</h3>
                    <p className="text-sm text-gray-600">📍 {collector.city}, {collector.province}</p>
                  </div>
                  {collector.featured && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                      ⭐ Destacado
                    </span>
                  )}
                </div>
                
                <div className="mb-3">
                  <div className="text-lg font-bold text-red-600">{collector.totalItems} piezas</div>
                  <div className="text-sm text-gray-500">{collector.yearsCollecting} años coleccionando</div>
                </div>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {collector.specialties.slice(0, 2).map((specialty, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {specialty}
                      </span>
                    ))}
                    {collector.specialties.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{collector.specialties.length - 2} más
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    {collector.contact.whatsapp && (
                      <a 
                        href={`https://wa.me/54${collector.contact.whatsapp.replace(/[-\s]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 text-sm"
                      >
                        📱
                      </a>
                    )}
                    {collector.contact.instagram && (
                      <a 
                        href={`https://instagram.com/${collector.contact.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-600 hover:text-pink-700 text-sm"
                      >
                        📸
                      </a>
                    )}
                    {collector.contact.email && (
                      <a 
                        href={`mailto:${collector.contact.email}`}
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
        </section>

        {/* CTA Section */}
        <section className="mt-16 bg-red-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">¿Eres coleccionista?</h2>
          <p className="text-lg mb-6">
            Únete a nuestra comunidad y aparece en este directorio para conectar con otros coleccionistas.
          </p>
          <Link 
            href="/contacto" 
            className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contáctanos para aparecer aquí
          </Link>
        </section>
      </div>
    </div>
  );
}