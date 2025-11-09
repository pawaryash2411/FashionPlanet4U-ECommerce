'use client';

import { motion } from 'framer-motion';

const badges = [
  { icon: '🚚', text: 'Free shipping from $149' },
  { icon: '↩️', text: 'Easy returns within 30 days' },
  { icon: '🔒', text: 'Secure payments online' },
  { icon: '💬', text: '24/7 customer support' },
];

export default function TrustBadges() {
  return (
    <section className="py-12 bg-white dark:bg-black border-y border-white/20 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center glass dark:glass-dark p-4 rounded-lg border border-white/20 dark:border-white/10"
            >
              <div className="text-3xl mb-2">{badge.icon}</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                {badge.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

