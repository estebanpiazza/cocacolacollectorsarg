export default function ContactoPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Contacto
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ¿Eres coleccionista? ¿Tienes piezas para compartir? ¿Quieres aparecer en nuestro directorio? 
            ¡Nos encantaría conocerte!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Envíanos un mensaje
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ciudad" className="block text-sm font-medium text-gray-700 mb-2">
                    Ciudad
                  </label>
                  <input
                    type="text"
                    id="ciudad"
                    name="ciudad"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Tu ciudad"
                  />
                </div>
                <div>
                  <label htmlFor="provincia" className="block text-sm font-medium text-gray-700 mb-2">
                    Provincia
                  </label>
                  <select
                    id="provincia"
                    name="provincia"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="">Selecciona tu provincia</option>
                    <option value="Buenos Aires">Buenos Aires</option>
                    <option value="CABA">Ciudad Autónoma de Buenos Aires</option>
                    <option value="Catamarca">Catamarca</option>
                    <option value="Chaco">Chaco</option>
                    <option value="Chubut">Chubut</option>
                    <option value="Córdoba">Córdoba</option>
                    <option value="Corrientes">Corrientes</option>
                    <option value="Entre Ríos">Entre Ríos</option>
                    <option value="Formosa">Formosa</option>
                    <option value="Jujuy">Jujuy</option>
                    <option value="La Pampa">La Pampa</option>
                    <option value="La Rioja">La Rioja</option>
                    <option value="Mendoza">Mendoza</option>
                    <option value="Misiones">Misiones</option>
                    <option value="Neuquén">Neuquén</option>
                    <option value="Río Negro">Río Negro</option>
                    <option value="Salta">Salta</option>
                    <option value="San Juan">San Juan</option>
                    <option value="San Luis">San Luis</option>
                    <option value="Santa Cruz">Santa Cruz</option>
                    <option value="Santa Fe">Santa Fe</option>
                    <option value="Santiago del Estero">Santiago del Estero</option>
                    <option value="Tierra del Fuego">Tierra del Fuego</option>
                    <option value="Tucumán">Tucumán</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="motivo" className="block text-sm font-medium text-gray-700 mb-2">
                  Motivo de contacto *
                </label>
                <select
                  id="motivo"
                  name="motivo"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="nuevo-coleccionista">Soy nuevo coleccionista y quiero unirme</option>
                  <option value="aparecer-directorio">Quiero aparecer en el directorio</option>
                  <option value="publicar-coleccion">Quiero publicar mi colección</option>
                  <option value="marketplace">Quiero publicar en el marketplace</option>
                  <option value="intercambio">Busco hacer un intercambio</option>
                  <option value="informacion">Solicito información general</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
                  WhatsApp (opcional)
                </label>
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="11-5555-1234"
                />
              </div>
              
              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={6}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Cuéntanos sobre tu colección, qué buscas, o cualquier consulta que tengas..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-red-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Información de Contacto
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">📧</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email Principal</h3>
                    <p className="text-gray-600">info@cocacolacollectorsarg.com</p>
                    <p className="text-sm text-gray-500">Respondemos en 24-48 horas</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-2xl mr-4">📸</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Instagram</h3>
                    <a 
                      href="https://www.instagram.com/argentina_collectors/?hl=es" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-red-600 hover:text-red-700"
                    >
                      @argentina_collectors
                    </a>
                    <p className="text-sm text-gray-500">Síguenos para ver colecciones destacadas</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-2xl mr-4">🌍</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Cobertura</h3>
                    <p className="text-gray-600">Todo el territorio argentino</p>
                    <p className="text-sm text-gray-500">Conectamos coleccionistas de todas las provincias</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Preguntas Frecuentes
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">¿Es gratis aparecer en el directorio?</h3>
                  <p className="text-gray-600 text-sm">
                    Sí, totalmente gratis. Solo necesitamos que nos envíes información sobre tu colección y datos de contacto.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">¿Cómo publico en el marketplace?</h3>
                  <p className="text-gray-600 text-sm">
                    Envíanos fotos y descripción de lo que quieres vender o intercambiar. Nosotros lo publicamos por ti.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">¿Verifican las piezas?</h3>
                  <p className="text-gray-600 text-sm">
                    Confiamos en la honestidad de nuestra comunidad. Recomendamos siempre verificar antes de comprar.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">¿Organizan eventos?</h3>
                  <p className="text-gray-600 text-sm">
                    Estamos trabajando para organizar encuentros regionales de coleccionistas. ¡Mantente atento!
                  </p>
                </div>
              </div>
            </div>

            {/* Community Stats */}
            <div className="bg-red-600 rounded-lg p-8 text-white text-center">
              <h2 className="text-2xl font-semibold mb-4">Únete a Nuestra Comunidad</h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-3xl font-bold">50+</div>
                  <div className="text-red-200 text-sm">Coleccionistas</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">15</div>
                  <div className="text-red-200 text-sm">Provincias</div>
                </div>
              </div>
              <p className="text-red-100">
                Forma parte de la comunidad de coleccionistas de Coca-Cola más grande de Argentina
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}