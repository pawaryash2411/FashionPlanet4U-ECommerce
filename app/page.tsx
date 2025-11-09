'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import ProductCard from './components/ProductCard';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import TrustBadges from './components/TrustBadges';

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
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1506629905607-3c0b0b0b0b0b?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582418702059-97ebaf8e5c0e?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1624378515193-8e1e97a8f9e3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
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
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
    ],
    category: 'T-Shirts',
    description: 'Authentic vintage band t-shirt',
  },
];

const carouselSlides = [
  {
    id: 1,
    title: 'FashionPlanet4U',
    subtitle: 'Vintage Vibes, Modern Style',
    description: 'Discover one-of-a-kind pieces that define your unique style',
    gradient: 'from-purple-600 via-pink-600 to-red-500',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop',
  },
  {
    id: 2,
    title: 'Sustainable Fashion',
    subtitle: 'Eco-Conscious, Style-Focused',
    description: 'Shop pre-loved fashion that saves the planet',
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=1080&fit=crop',
  },
  {
    id: 3,
    title: 'Gen Z Approved',
    subtitle: 'Trendy & Affordable',
    description: 'Curated pieces that match your aesthetic',
    gradient: 'from-orange-500 via-red-500 to-pink-500',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop',
  },
];

const categories = ['All', 'Jackets', 'Shirts', 'Pants', 'T-Shirts', 'Skirts', 'Shoes', 'Tops', 'Overalls'];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [productImageIndex, setProductImageIndex] = useState<Record<number, number>>({});
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate product images on hover
  useEffect(() => {
    if (hoveredProduct === null) return;

    const product = products.find(p => p.id === hoveredProduct);
    if (!product || product.images.length <= 1) return;

    const interval = setInterval(() => {
      setProductImageIndex((prev) => {
        const currentIndex = prev[hoveredProduct] || 0;
        return {
          ...prev,
          [hoveredProduct]: (currentIndex + 1) % product.images.length,
        };
      });
    }, 2000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoveredProduct]);

  const getCurrentImageIndex = (productId: number) => {
    return productImageIndex[productId] || 0;
  };

  const changeProductImage = (productId: number, direction: 'next' | 'prev') => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const currentIndex = getCurrentImageIndex(productId);
    let newIndex;

    if (direction === 'next') {
      newIndex = (currentIndex + 1) % product.images.length;
    } else {
      newIndex = currentIndex === 0 ? product.images.length - 1 : currentIndex - 1;
    }

    setProductImageIndex((prev) => ({
      ...prev,
      [productId]: newIndex,
    }));
  };

  const filteredProducts = products.filter(
    (product) => selectedCategory === 'All' || product.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  // Product sections
  const bestsellers = products.filter(p => p.badge === 'Popular').slice(0, 6);
  const newArrivals = products.filter(p => p.badge === 'New').slice(0, 6);
  const onSale = products.filter(p => p.badge === 'Sale' || p.originalPrice).slice(0, 6);

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
      {/* Hero Carousel Section */}
      <section className="relative h-[60vh] sm:h-[70vh] md:h-[85vh] overflow-hidden">
        <AnimatePresence mode="wait">
          {carouselSlides.map((slide, index) => (
            index === currentSlide && (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className={`h-full bg-gradient-to-br ${slide.gradient} flex items-center justify-center relative overflow-hidden`}>
                  {slide.image && (
                    <div className="absolute inset-0">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 dark:bg-black/40"></div>
                  <motion.div
                    className={`relative z-10 text-center px-4 max-w-4xl mx-auto ${slide.textColor}`}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                  >
                    <motion.h1
                      className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black mb-2 sm:mb-4 tracking-tight px-4"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.p
                      className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-6 opacity-90 px-4"
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                    >
                      {slide.subtitle}
                    </motion.p>
                    <motion.p
                      className="text-sm sm:text-base md:text-lg lg:text-xl opacity-80 max-w-2xl mx-auto mb-4 sm:mb-8 px-4"
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
                    >
                      {slide.description}
                    </motion.p>
                    <motion.div
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
                    >
                      <Link
                        href="#products"
                        className="inline-block px-8 py-4 bg-white dark:bg-black text-gray-900 dark:text-white font-black rounded-lg hover:bg-[#8a2be2] hover:text-white transition-colors duration-300 uppercase tracking-wide glass-strong"
                      >
                        Shop Now
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Carousel Navigation Dots */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          {carouselSlides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full ${index === currentSlide
                  ? 'bg-white dark:bg-white'
                  : 'bg-white/50 dark:bg-white/30 hover:bg-white/70'
                }`}
              animate={{
                width: index === currentSlide ? 32 : 12,
              }}
              transition={{ duration: 0.3 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              className="w-6 h-6 text-white opacity-70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Bestsellers Section */}
      {bestsellers.length > 0 && (
        <section className="py-16 md:py-24 bg-white dark:bg-black transition-colors duration-300">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-sm font-black text-[#8a2be2] mb-4 uppercase tracking-widest">Bestsellers</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-3 sm:mb-4 tracking-tight px-4">
                Our Most Popular Pieces
              </h2>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {bestsellers.map((product, index) => (
                <ProductCard
                  key={product.id}

                  product={product}
                  index={index}
                  onHover={setHoveredProduct}
                  getCurrentImageIndex={getCurrentImageIndex}
                  changeProductImage={changeProductImage}
                  setProductImageIndex={setProductImageIndex}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals Section */}
      {newArrivals.length > 0 && (
        <section className="py-16 md:py-24 bg-white dark:bg-black transition-colors duration-300">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-sm font-black text-[#8a2be2] mb-4 uppercase tracking-widest">New Arrivals</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-3 sm:mb-4 tracking-tight px-4">
                This Season's Must-Haves
              </h2>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {newArrivals.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onHover={setHoveredProduct}
                  getCurrentImageIndex={getCurrentImageIndex}
                  changeProductImage={changeProductImage}
                  setProductImageIndex={setProductImageIndex}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* On Sale Section */}
      {onSale.length > 0 && (
        <section className="py-16 md:py-24 bg-white dark:bg-black transition-colors duration-300">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-sm font-black text-[#8a2be2] mb-4 uppercase tracking-widest">Discounts</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-3 sm:mb-4 tracking-tight px-4">
                Top Picks, Now on Discount
              </h2>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {onSale.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onHover={setHoveredProduct}
                  getCurrentImageIndex={getCurrentImageIndex}
                  changeProductImage={changeProductImage}
                  setProductImageIndex={setProductImageIndex}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <Reviews />

      {/* Products Section */}
      <section id="products" className="py-16 md:py-24 bg-white dark:bg-black transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-black text-gray-900 dark:text-white mb-3 sm:mb-4 tracking-tight px-4">
              SHOP THE STREET
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              Curated vintage finds that hit different
            </p>
          </motion.div>

          {/* Filters and Sort */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            {/* Category Filters */}
            <motion.div
              className="flex flex-wrap gap-2 sm:gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {categories.map((category, catIndex) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap ${selectedCategory === category
                      ? 'bg-[#8a2be2] text-white shadow-lg glass-strong border border-[#8a2be2]/30'
                      : 'glass dark:glass-dark text-gray-700 dark:text-gray-300 hover:bg-[#8a2be2]/20 dark:hover:bg-[#8a2be2]/10 border border-white/20 dark:border-white/10'
                    }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: catIndex * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                Sort:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg glass-strong dark:glass-strong-dark text-gray-900 dark:text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8a2be2] border border-white/30 dark:border-white/10 transition-all duration-300"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            <AnimatePresence mode="wait">
              {sortedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.03,
                    ease: "easeOut"
                  }}
                  layout={false}
                >
                  <Link
                    href={`/products/${product.id}`}
                    className="group glass-strong dark:glass-strong-dark rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-white/20 dark:border-white/10 hover:border-[#8a2be2]/50 dark:hover:border-[#8a2be2]/30 block h-full flex flex-col"
                  >
                    {/* Product Image Gallery */}
                    <div
                      className="relative aspect-[4/5] bg-gray-100 dark:bg-gray-900 overflow-hidden flex-shrink-0"
                      onMouseEnter={() => setHoveredProduct(product.id)}
                      onMouseLeave={() => setHoveredProduct(null)}
                    >
                      {/* Main Image with Fade Transition */}
                      {product.images.map((image, imgIndex) => {
                        const currentIndex = getCurrentImageIndex(product.id);
                        return (
                          <div
                            key={imgIndex}
                            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${imgIndex === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                              }`}
                          >
                            <Image
                              src={image}
                              alt={`${product.name} - View ${imgIndex + 1}`}
                              fill
                              className="object-cover transition-opacity duration-700"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                              unoptimized
                            />
                          </div>
                        );
                      })}

                      {/* Image Navigation Arrows */}
                      {product.images.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              changeProductImage(product.id, 'prev');
                            }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glass-strong dark:glass-strong-dark p-2 rounded-full shadow-lg border border-white/30 dark:border-white/10"
                            aria-label="Previous image"
                          >
                            <svg
                              className="w-5 h-5 text-black dark:text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              changeProductImage(product.id, 'next');
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glass-strong dark:glass-strong-dark p-2 rounded-full shadow-lg border border-white/30 dark:border-white/10"
                            aria-label="Next image"
                          >
                            <svg
                              className="w-5 h-5 text-black dark:text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </>
                      )}

                      {/* Image Indicator Dots */}
                      {product.images.length > 1 && (
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {product.images.map((_, imgIndex) => {
                            const currentIndex = getCurrentImageIndex(product.id);
                            return (
                              <button
                                key={imgIndex}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setProductImageIndex((prev) => ({
                                    ...prev,
                                    [product.id]: imgIndex,
                                  }));
                                }}
                                className={`h-2 rounded-full transition-all duration-300 ${imgIndex === currentIndex
                                    ? 'w-6 bg-white dark:bg-white'
                                    : 'w-2 bg-white/50 dark:bg-white/30 hover:bg-white/70'
                                  }`}
                                aria-label={`Go to image ${imgIndex + 1}`}
                              />
                            );
                          })}
                        </div>
                      )}

                      {/* Badge */}
                      {product.badge && (
                        <div className="absolute top-4 left-4 z-20 animate-pulse">
                          <span className="px-3 py-1.5 text-xs font-black rounded-full bg-[#8a2be2] text-white uppercase tracking-wider shadow-lg backdrop-blur-sm glass-strong">
                            {product.badge}
                          </span>
                        </div>
                      )}

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-[#8a2be2] bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300" />

                      {/* Favorite Button */}
                      <button className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glass-strong dark:glass-strong-dark p-3 rounded-full shadow-xl border border-white/30 dark:border-white/10 z-20">
                        <svg
                          className="w-6 h-6 text-black dark:text-white"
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
                    <div className="p-2.5 sm:p-3 md:p-4 transition-opacity duration-300 flex flex-col flex-grow">
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mb-0.5 sm:mb-1 uppercase tracking-wider font-semibold">
                        {product.category}
                      </p>
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 dark:text-white mb-0.5 sm:mb-1 transition-colors duration-300 group-hover:text-[#8a2be2] line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]">
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2 sm:mb-3 line-clamp-2 transition-opacity duration-300 hidden md:block flex-grow">
                        {product.description}
                      </p>
                      <div className="mt-auto">
                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                          <span className="text-base sm:text-lg md:text-xl font-bold text-[#8a2be2] transition-opacity duration-300">
                            ${product.price.toFixed(2)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 line-through font-medium transition-opacity duration-300">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            // Handle add to cart
                          }}
                          className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 bg-[#8a2be2] hover:bg-[#6a1fb8] text-white text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 uppercase tracking-wide shadow-md hover:shadow-lg"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
              Showing {sortedProducts.length} of {products.length} Products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
}
