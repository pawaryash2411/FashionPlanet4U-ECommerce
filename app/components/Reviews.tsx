'use client';

import { motion } from 'framer-motion';

const reviews = [
  {
    id: 1,
    name: 'Emma Collins',
    verified: true,
    text: 'I love the quality — the fabric feels premium and the fit is perfect. I\'ve received compliments and will order again!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Alex Rivera',
    verified: true,
    text: 'The vintage pieces are authentic and unique. Fast shipping and great customer service. Highly recommend!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Jordan Kim',
    verified: true,
    text: 'Found some amazing pieces here. The prices are fair and everything is exactly as described. Love this shop!',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-black transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-black text-[#8a2be2] mb-4 uppercase tracking-widest">Reviews</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-strong dark:glass-strong-dark rounded-2xl p-6 border border-white/30 dark:border-white/10"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#8a2be2]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4 italic leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-2">
                <span className="font-black text-gray-900 dark:text-white">{review.name}</span>
                {review.verified && (
                  <span className="text-xs font-black text-[#8a2be2] uppercase tracking-wide">Verified Buyer</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

