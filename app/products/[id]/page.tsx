'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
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
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop',
    ],
    category: 'Jackets',
    description: 'Classic vintage denim jacket with authentic wear',
    badge: 'New',
  },
  {
    id: 2,
    name: 'Retro Flannel Shirt',
    price: 32.99,
    originalPrice: 59.99,
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594938291221-94f18cbbd3e0?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1601925260368-ae2f83d8b7b7?w=600&h=800&fit=crop',
    ],
    category: 'Shirts',
    description: 'Cozy flannel shirt perfect for layering',
    badge: 'Sale',
  },
  {
    id: 3,
    name: 'Distressed High-Waist Jeans',
    price: 38.99,
    originalPrice: 79.99,
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582418702059-97ebaf8e5c0e?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&h=800&fit=crop',
    ],
    category: 'Pants',
    description: 'Vintage-inspired distressed denim',
  },
  {
    id: 4,
    name: 'Oversized Graphic Tee',
    price: 24.99,
    originalPrice: 49.99,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1601925260368-ae2f83d8b7b7?w=600&h=800&fit=crop',
    ],
    category: 'T-Shirts',
    description: 'Comfortable oversized tee with retro graphics',
    badge: 'Popular',
  },
  {
    id: 5,
    name: 'Corduroy Midi Skirt',
    price: 29.99,
    originalPrice: 55.99,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
    ],
    category: 'Skirts',
    description: 'Classic corduroy skirt with modern fit',
  },
  {
    id: 6,
    name: 'Vintage Leather Boots',
    price: 89.99,
    originalPrice: 149.99,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1605812860427-40144383f774?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1608256246200-53bd190846aa?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=800&fit=crop',
    ],
    category: 'Shoes',
    description: 'Authentic vintage leather boots',
    badge: 'Sale',
  },
  {
    id: 7,
    name: 'Knit Sweater Vest',
    price: 35.99,
    originalPrice: 65.99,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594938291221-94f18cbbd3e0?w=600&h=800&fit=crop',
    ],
    category: 'Tops',
    description: 'Warm and stylish knit vest',
  },
  {
    id: 8,
    name: 'Wide-Leg Trousers',
    price: 42.99,
    originalPrice: 79.99,
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582418702059-97ebaf8e5c0e?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&h=800&fit=crop',
    ],
    category: 'Pants',
    description: 'Comfortable wide-leg trousers',
    badge: 'New',
  },
  {
    id: 9,
    name: 'Denim Overalls',
    price: 49.99,
    originalPrice: 89.99,
    images: [
      'https://images.unsplash.com/photo-1624378515193-8e1e97a8f9e3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=800&fit=crop',
    ],
    category: 'Overalls',
    description: 'Classic denim overalls with adjustable straps',
  },
  {
    id: 10,
    name: 'Cropped Cardigan',
    price: 31.99,
    originalPrice: 59.99,
    images: [
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594938291221-94f18cbbd3e0?w=600&h=800&fit=crop',
    ],
    category: 'Tops',
    description: 'Cozy cropped cardigan perfect for layering',
  },
  {
    id: 11,
    name: 'Pleated Mini Skirt',
    price: 27.99,
    originalPrice: 49.99,
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=800&fit=crop',
    ],
    category: 'Skirts',
    description: 'Fun pleated mini skirt in vintage style',
    badge: 'Popular',
  },
  {
    id: 12,
    name: 'Vintage Band Tee',
    price: 28.99,
    originalPrice: 54.99,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1601925260368-ae2f83d8b7b7?w=600&h=800&fit=crop',
    ],
    category: 'T-Shirts',
    description: 'Authentic vintage band t-shirt',
  },
];

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const productId = parseInt(params.id as string);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Product Not Found</h1>
          <Link
            href="/"
            className="px-6 py-3 bg-[#8a2be2] hover:bg-[#6a1fb8] text-white font-black rounded-lg transition-all duration-300 uppercase tracking-wide"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
      {/* Back Button */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-[#8a2be2] transition-colors duration-300 mb-8 glass dark:glass-dark px-4 py-2 rounded-lg border border-white/20 dark:border-white/10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square glass-strong dark:glass-strong-dark rounded-2xl overflow-hidden border border-white/30 dark:border-white/10">
              <Image
                src={product.images[selectedImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                unoptimized
              />
              {product.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-4 py-2 text-sm font-black rounded-full bg-[#8a2be2] text-white uppercase tracking-wider shadow-lg glass-strong">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    selectedImageIndex === index
                      ? 'border-[#8a2be2] ring-2 ring-[#8a2be2]/30'
                      : 'border-white/20 dark:border-white/10 glass dark:glass-dark hover:border-[#8a2be2]/50'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} - View ${index + 1}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-black text-[#8a2be2] mb-2 uppercase tracking-widest">
                {product.category}
              </p>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-4xl font-black text-[#8a2be2]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-gray-500 dark:text-gray-500 line-through font-medium">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="px-3 py-1 text-sm font-black rounded-full bg-[#8a2be2] text-white uppercase">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wide">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg glass-strong dark:glass-strong-dark border border-white/30 dark:border-white/10 flex items-center justify-center hover:bg-[#8a2be2]/10 transition-opacity duration-300"
                >
                  <svg className="w-5 h-5 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="text-2xl font-black text-gray-900 dark:text-white w-16 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-lg glass-strong dark:glass-strong-dark border border-white/30 dark:border-white/10 flex items-center justify-center hover:bg-[#8a2be2]/10 transition-opacity duration-300"
                >
                  <svg className="w-5 h-5 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 px-8 py-4 bg-[#8a2be2] hover:bg-[#6a1fb8] text-white text-lg font-black rounded-lg transition-all duration-300 uppercase tracking-wide border border-[#8a2be2]/30 shadow-lg hover:shadow-xl glass-strong">
                Add to Cart
              </button>
              <button className="px-8 py-4 glass-strong dark:glass-strong-dark border border-white/30 dark:border-white/10 text-gray-900 dark:text-white font-black rounded-lg hover:bg-[#8a2be2]/10 transition-opacity duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Product Details */}
            <div className="glass-strong dark:glass-strong-dark rounded-2xl p-6 border border-white/30 dark:border-white/10 space-y-4">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                Product Details
              </h2>
              <div className="space-y-3 text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span className="font-bold">Category:</span>
                  <span>{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Condition:</span>
                  <span>Vintage / Pre-loved</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Material:</span>
                  <span>100% Authentic</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Shipping:</span>
                  <span className="text-[#8a2be2] font-black">Free on orders over $50</span>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="glass-strong dark:glass-strong-dark rounded-2xl p-6 border border-white/30 dark:border-white/10">
              <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 uppercase tracking-tight">
                Why Choose This?
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a2be2] font-black">✓</span>
                  <span>Authentic vintage piece with unique character</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a2be2] font-black">✓</span>
                  <span>Sustainable fashion choice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a2be2] font-black">✓</span>
                  <span>Carefully curated and quality checked</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a2be2] font-black">✓</span>
                  <span>Easy returns within 30 days</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

