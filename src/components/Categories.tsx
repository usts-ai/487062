import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/products';

const Categories: React.FC = () => {
  return (
    <section id="categories" className="py-16 sm:py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-14"
        >
          <p
            className="text-[#E60023] text-xs uppercase tracking-[0.3em] font-semibold mb-2"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Parcourir
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a1a1a]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Catégories
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#explorer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3
                  className="text-white text-lg sm:text-2xl font-bold mb-0.5"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {cat.name}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm">
                  {cat.count.toLocaleString('fr-FR')} articles
                </p>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 7h10M7 2l5 5-5 5"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
