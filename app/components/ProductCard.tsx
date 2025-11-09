'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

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

interface ProductCardProps {
  product: Product;
  index: number;
  onHover?: (productId: number | null) => void;
  getCurrentImageIndex?: (productId: number) => number;
  changeProductImage?: (productId: number, direction: 'next' | 'prev') => void;
  setProductImageIndex?: (fn: (prev: Record<number, number>) => Record<number, number>) => void;
}

export default function ProductCard({ 
  product, 
  index,
  onHover,
  getCurrentImageIndex,
  changeProductImage,
  setProductImageIndex
}: ProductCardProps) {
  const [localImageIndex, setLocalImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const currentIndex = getCurrentImageIndex ? getCurrentImageIndex(product.id) : localImageIndex;

  useEffect(() => {
    if (isHovered && product.images.length > 1) {
      const interval = setInterval(() => {
        setLocalImageIndex((prev) => (prev + 1) % product.images.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isHovered, product.images.length]);

  const handleImageChange = (direction: 'next' | 'prev') => {
    if (changeProductImage) {
      changeProductImage(product.id, direction);
    } else {
      if (direction === 'next') {
        setLocalImageIndex((prev) => (prev + 1) % product.images.length);
      } else {
        setLocalImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        ease: "easeOut"
      }}
      className="h-full"
      data-framer-motion
    >
      <Link
        href={`/products/${product.id}`}
        className="group glass-strong dark:glass-strong-dark rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-white/20 dark:border-white/10 hover:border-[#8a2be2]/50 dark:hover:border-[#8a2be2]/30 block h-full flex flex-col"
        onMouseEnter={() => {
          setIsHovered(true);
          if (onHover) onHover(product.id);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          if (onHover) onHover(null);
        }}
      >
        {/* Product Image Gallery */}
        <div className="relative aspect-[4/5] sm:aspect-[4/5] bg-gray-100 dark:bg-gray-900 overflow-hidden flex-shrink-0">
          {product.images.map((image, imgIndex) => {
            const isActive = imgIndex === currentIndex;
            return (
              <motion.div
                key={imgIndex}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0"
                style={{ pointerEvents: isActive ? 'auto' : 'none' }}
              >
                <Image
                  src={image}
                  alt={`${product.name} - View ${imgIndex + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  unoptimized
                />
              </motion.div>
            );
          })}

          {/* Image Navigation Arrows */}
          {product.images.length > 1 && (
            <>
              <motion.button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleImageChange('prev');
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glass-strong dark:glass-strong-dark p-2 rounded-full shadow-lg border border-white/30 dark:border-white/10"
                aria-label="Previous image"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5 text-black dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleImageChange('next');
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glass-strong dark:glass-strong-dark p-2 rounded-full shadow-lg border border-white/30 dark:border-white/10"
                aria-label="Next image"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5 text-black dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </>
          )}

          {/* Image Indicator Dots */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {product.images.map((_, imgIndex) => (
                <button
                  key={imgIndex}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (setProductImageIndex) {
                      setProductImageIndex((prev) => ({
                        ...prev,
                        [product.id]: imgIndex,
                      }));
                    } else {
                      setLocalImageIndex(imgIndex);
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    imgIndex === currentIndex
                      ? 'w-6 bg-white dark:bg-white'
                      : 'w-2 bg-white/50 dark:bg-white/30 hover:bg-white/70'
                  }`}
                  aria-label={`Go to image ${imgIndex + 1}`}
                />
              ))}
            </div>
          )}

          {/* Badge */}
          {product.badge && (
            <motion.div
              className="absolute top-4 left-4 z-20"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <span className="px-3 py-1.5 text-xs font-black rounded-full bg-[#8a2be2] text-white uppercase tracking-wider shadow-lg backdrop-blur-sm glass-strong">
                {product.badge}
              </span>
            </motion.div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#8a2be2] bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300" />

          {/* Favorite Button */}
          <motion.button
            className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glass-strong dark:glass-strong-dark p-3 rounded-full shadow-xl border border-white/30 dark:border-white/10 z-20"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6 text-black dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </motion.button>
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
            <motion.button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 bg-[#8a2be2] hover:bg-[#6a1fb8] text-white text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 uppercase tracking-wide shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

