export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Coleccionistas de Coca-Cola de Argentina</h3>
            <p className="text-gray-300 mb-4">
              La comunidad más grande de coleccionistas de Coca-Cola en Argentina. 
              Conectamos a entusiastas de todo el país para compartir, intercambiar y celebrar 
              la historia de esta icónica marca.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                📘 Facebook
              </a>
              <a href="https://www.instagram.com/argentina_collectors/?hl=es" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="text-gray-300 hover:text-white transition-colors">
                📸 Instagram
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="/coleccionistas" className="text-gray-300 hover:text-white transition-colors">Ver Coleccionistas</a></li>
              <li><a href="/colecciones" className="text-gray-300 hover:text-white transition-colors">Explorar Colecciones</a></li>
              <li><a href="/marketplace" className="text-gray-300 hover:text-white transition-colors">Marketplace</a></li>
              <li><a href="/contacto" className="text-gray-300 hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Ubicaciones</h3>
            <ul className="space-y-2 text-gray-300">
              <li>🏙️ Buenos Aires</li>
              <li>🏔️ Córdoba</li>
              <li>🌊 Rosario</li>
              <li>🗻 Mendoza</li>
              <li>📍 Todo el país</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 Coleccionistas de Coca-Cola de Argentina. Hecho con ❤️ para la comunidad coleccionista.</p>
          <p className="mt-2 text-sm">
            Esta es una página no oficial de fans y coleccionistas. Coca-Cola® es una marca registrada de The Coca-Cola Company.
          </p>
        </div>
      </div>
    </footer>
  );
}