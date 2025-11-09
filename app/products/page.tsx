'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Vintage Denim Jacket',
    price: 45.99,
    originalPrice: 89.99,
    image: '/api/placeholder/400/500',
    category: 'Jackets',
    description: 'Classic vintage denim jacket with authentic wear',
    badge: 'New',
  },
  {
    id: 2,
    name: 'Retro Flannel Shirt',
    price: 32.99,
    originalPrice: 59.99,
    image: '/api/placeholder/400/500',
    category: 'Shirts',
    description: 'Cozy flannel shirt perfect for layering',
    badge: 'Sale',
  },
  {
    id: 3,
    name: 'Distressed High-Waist Jeans',
    price: 38.99,
    originalPrice: 79.99,
    image: '/api/placeholder/400/500',
    category: 'Pants',
    description: 'Vintage-inspired distressed denim',
  },
  {
    id: 4,
    name: 'Oversized Graphic Tee',
    price: 24.99,
    originalPrice: 49.99,
    image: '/api/placeholder/400/500',
    category: 'T-Shirts',
    description: 'Comfortable oversized tee with retro graphics',
    badge: 'Popular',
  },
  {
    id: 5,
    name: 'Corduroy Midi Skirt',
    price: 29.99,
    originalPrice: 55.99,
    image: '/api/placeholder/400/500',
    category: 'Skirts',
    description: 'Classic corduroy skirt with modern fit',
  },
  {
    id: 6,
    name: 'Vintage Leather Boots',
    price: 89.99,
    originalPrice: 149.99,
    image: '/api/placeholder/400/500',
    category: 'Shoes',
    description: 'Authentic vintage leather boots',
    badge: 'Sale',
  },
  {
    id: 7,
    name: 'Knit Sweater Vest',
    price: 35.99,
    originalPrice: 65.99,
    image: '/api/placeholder/400/500',
    category: 'Tops',
    description: 'Warm and stylish knit vest',
  },
  {
    id: 8,
    name: 'Wide-Leg Trousers',
    price: 42.99,
    originalPrice: 79.99,
    image: '/api/placeholder/400/500',
    category: 'Pants',
    description: 'Comfortable wide-leg trousers',
    badge: 'New',
  },
  {
    id: 9,
    name: 'Denim Overalls',
    price: 49.99,
    originalPrice: 89.99,
    image: '/api/placeholder/400/500',
    category: 'Overalls',
    description: 'Classic denim overalls with adjustable straps',
  },
  {
    id: 10,
    name: 'Cropped Cardigan',
    price: 31.99,
    originalPrice: 59.99,
    image: '/api/placeholder/400/500',
    category: 'Tops',
    description: 'Cozy cropped cardigan perfect for layering',
  },
  {
    id: 11,
    name: 'Pleated Mini Skirt',
    price: 27.99,
    originalPrice: 49.99,
    image: '/api/placeholder/400/500',
    category: 'Skirts',
    description: 'Fun pleated mini skirt in vintage style',
    badge: 'Popular',
  },
  {
    id: 12,
    name: 'Vintage Band Tee',
    price: 28.99,
    originalPrice: 54.99,
    image: '/api/placeholder/400/500',
    category: 'T-Shirts',
    description: 'Authentic vintage band t-shirt',
  },
];

const categories = ['All', 'Jackets', 'Shirts', 'Pants', 'T-Shirts', 'Skirts', 'Shoes', 'Tops', 'Overalls'];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = products.filter(
    (product) => selectedCategory === 'All' || product.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-800 dark:to-gray-900 text-white py-16 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 transition-all duration-300">
            All Products
          </h1>
          <p className="text-lg text-gray-300 dark:text-gray-400 max-w-2xl transition-colors duration-300">
            Discover our curated collection of unique thrift finds. Each piece tells a story and brings character to your wardrobe.
          </p>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white transition-all duration-300"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform border border-gray-200 dark:border-gray-800"
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] bg-gray-200 dark:bg-gray-800 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                  <svg
                    className="w-24 h-24 text-gray-400 dark:text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900">
                      {product.badge}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />
                <button className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg hover:scale-110 transform transition-transform">
                  <svg
                    className="w-5 h-5 text-gray-900 dark:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wide">
                  {product.category}
                </p>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-gray-600 dark:group-hover:text-gray-300">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <button className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Results Count */}
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Showing {sortedProducts.length} of {products.length} products
        </div>
      </div>
    </div>
  );
}

