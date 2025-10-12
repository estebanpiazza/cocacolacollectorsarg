'use client';

import { useState } from 'react';
import Link from 'next/link';
import { collections, categories, getCollectionsByCategory, getFeaturedCollections } from '@/data/collections';

export default function ColeccionesPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todas las categorías");
  const featuredCollections = getFeaturedCollections();
  const filteredCollections = getCollectionsByCategory(selectedCategory);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Colecciones Destacadas
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre las colecciones más impresionantes de Coca-Cola en Argentina. 
            Cada una cuenta una historia única de la marca a través de los años.
          </p>
        </div>

        {/* Featured Collections */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Colecciones Destacadas</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredCollections.map((collection) => (
              <div key={collection.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded mb-2 inline-block">
                        {collection.category}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{collection.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        👤 {collection.collectorName} • 📍 {collection.city}, {collection.province}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-red-600">{collection.itemCount}</div>
                      <div className="text-xs text-gray-500">piezas</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                    {collection.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Piezas destacadas:</h4>
                    <ul className="space-y-1">
                      {collection.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="text-red-500 mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-gray-600">
                      🗓️ Período: {collection.yearRange}
                    </div>
                    <Link 
                      href={`/coleccionistas`}
                      className="text-red-600 hover:text-red-700 font-medium"
                    >
                      Ver coleccionista →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Category Filter */}
        <section className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-red-50 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* All Collections Grid */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">
            {selectedCategory === "Todas las categorías" ? "Todas las Colecciones" : selectedCategory}
            <span className="text-lg font-normal text-gray-600 ml-3">
              ({filteredCollections.length} colección{filteredCollections.length !== 1 ? 'es' : ''})
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCollections.map((collection) => (
              <div key={collection.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                    {collection.category}
                  </span>
                  {collection.featured && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                      ⭐ Destacada
                    </span>
                  )}
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2">{collection.title}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  👤 {collection.collectorName}
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  📍 {collection.city}, {collection.province}
                </p>
                
                <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                  {collection.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-lg font-bold text-red-600">{collection.itemCount} piezas</div>
                    <div className="text-xs text-gray-500">{collection.yearRange}</div>
                  </div>
                  <Link 
                    href={`/coleccionistas`}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Ver más →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="mt-16 bg-white rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Estadísticas de las Colecciones
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">
                {collections.length}
              </div>
              <div className="text-gray-600">Colecciones Registradas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">
                {collections.reduce((total, c) => total + c.itemCount, 0)}
              </div>
              <div className="text-gray-600">Piezas Totales</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">
                {categories.length - 1}
              </div>
              <div className="text-gray-600">Categorías</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">
                {new Set(collections.map(c => c.province)).size}
              </div>
              <div className="text-gray-600">Provincias</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 bg-red-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">¿Tienes una colección impresionante?</h2>
          <p className="text-lg mb-6">
            Comparte tu colección con la comunidad y ayuda a preservar la historia de Coca-Cola en Argentina.
          </p>
          <Link 
            href="/contacto" 
            className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Envíanos tu colección
          </Link>
        </section>
      </div>
    </div>
  );
}