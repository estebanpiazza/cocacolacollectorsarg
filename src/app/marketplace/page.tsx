'use client';

import { useState } from 'react';
import Link from 'next/link';
import { marketplaceItems, marketplaceCategories, getItemsByCategory, getFeaturedItems, formatPrice } from '@/data/marketplace';

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState("Todas las categorías");
  const [filterType, setFilterType] = useState("all"); // all, sale, trade
  
  const featuredItems = getFeaturedItems();
  let filteredItems = getItemsByCategory(selectedCategory);
  
  // Apply type filter
  if (filterType === "sale") {
    filteredItems = filteredItems.filter(item => !item.tradeOnly);
  } else if (filterType === "trade") {
    filteredItems = filteredItems.filter(item => item.tradeOnly);
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Nuevo': return 'bg-green-100 text-green-800';
      case 'Como nuevo': return 'bg-blue-100 text-blue-800';
      case 'Muy bueno': return 'bg-cyan-100 text-cyan-800';
      case 'Bueno': return 'bg-yellow-100 text-yellow-800';
      case 'Regular': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Común': return 'bg-gray-100 text-gray-700';
      case 'Poco común': return 'bg-blue-100 text-blue-700';
      case 'Raro': return 'bg-purple-100 text-purple-700';
      case 'Muy raro': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Marketplace de Coleccionistas
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra, compra, vende o intercambia piezas únicas de Coca-Cola. 
            Conecta directamente con otros coleccionistas de toda Argentina.
          </p>
        </div>

        {/* Featured Items */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Destacados del Marketplace</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                          {item.category}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${getRarityColor(item.rarity)}`}>
                          {item.rarity}
                        </span>
                        {item.tradeOnly && (
                          <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">
                            🔄 Intercambio
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        👤 {item.sellerName} • 📍 {item.sellerCity}, {item.sellerProvince}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-lg font-bold text-red-600">
                        {formatPrice(item.price, item.currency, item.negotiable, item.tradeOnly)}
                      </div>
                      <div className={`text-xs px-2 py-1 rounded mt-1 ${getConditionColor(item.condition)}`}>
                        {item.condition}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      {item.year && (
                        <span className="text-gray-600">📅 {item.year}</span>
                      )}
                      <span className="text-gray-500">
                        Publicado: {formatDate(item.datePosted)}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {item.contact.whatsapp && (
                        <a 
                          href={`https://wa.me/54${item.contact.whatsapp.replace(/[-\s]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:text-green-700 text-lg"
                          title="WhatsApp"
                        >
                          📱
                        </a>
                      )}
                      {item.contact.instagram && (
                        <a 
                          href={`https://instagram.com/${item.contact.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-600 hover:text-pink-700 text-lg"
                          title="Instagram"
                        >
                          📸
                        </a>
                      )}
                      {item.contact.email && (
                        <a 
                          href={`mailto:${item.contact.email}`}
                          className="text-blue-600 hover:text-blue-700 text-lg"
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

        {/* Filters */}
        <section className="mb-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Category Filter */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                <div className="flex flex-wrap gap-2">
                  {marketplaceCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-red-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      filterType === "all" ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setFilterType("sale")}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      filterType === "sale" ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    En Venta
                  </button>
                  <button
                    onClick={() => setFilterType("trade")}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      filterType === "trade" ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    Intercambio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Items Grid */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Todos los Items
            <span className="text-lg font-normal text-gray-600 ml-3">
              ({filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''})
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex flex-wrap gap-1">
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      {item.category}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${getRarityColor(item.rarity)}`}>
                      {item.rarity}
                    </span>
                  </div>
                  {item.featured && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                      ⭐
                    </span>
                  )}
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                
                <div className="mb-3">
                  <div className="text-lg font-bold text-red-600">
                    {formatPrice(item.price, item.currency, item.negotiable, item.tradeOnly)}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-1 rounded ${getConditionColor(item.condition)}`}>
                      {item.condition}
                    </span>
                    {item.year && (
                      <span className="text-xs text-gray-500">📅 {item.year}</span>
                    )}
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">
                  👤 {item.sellerName}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  📍 {item.sellerCity}, {item.sellerProvince}
                </p>
                
                <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                  {item.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <div className="text-xs text-gray-500">
                    {formatDate(item.datePosted)}
                  </div>
                  <div className="flex gap-2">
                    {item.contact.whatsapp && (
                      <a 
                        href={`https://wa.me/54${item.contact.whatsapp.replace(/[-\s]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700"
                        title="WhatsApp"
                      >
                        📱
                      </a>
                    )}
                    {item.contact.instagram && (
                      <a 
                        href={`https://instagram.com/${item.contact.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-600 hover:text-pink-700"
                        title="Instagram"
                      >
                        📸
                      </a>
                    )}
                    {item.contact.email && (
                      <a 
                        href={`mailto:${item.contact.email}`}
                        className="text-blue-600 hover:text-blue-700"
                        title="Email"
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
          <h2 className="text-3xl font-bold mb-4">¿Tienes algo para vender o intercambiar?</h2>
          <p className="text-lg mb-6">
            Publica tus items en nuestro marketplace y conecta con coleccionistas de toda Argentina.
          </p>
          <Link 
            href="/contacto" 
            className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Publicar en el Marketplace
          </Link>
        </section>
      </div>
    </div>
  );
}