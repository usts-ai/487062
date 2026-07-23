import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';

const filters = ['Tous', 'Femmes', 'Hommes', 'Chaussures', 'Sacs'];

const ProductGrid: React.FC = () => {
  const [active, setActive] = useState('Tous');
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const filtered =
    active === 'Tous'
      ? products
      : products.filter((p) => {
          const map: Record<string, string> = {
            Femmes: 'femmes',
            Hommes: 'hommes',
            Chaussures: 'chaussures',
            Sacs: 'sacs',
          };
          return p.category === map[active];
        });

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="explorer" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14"
        >
          <div>
            <p
              className="text-[#E60023] text-xs uppercase tracking-[0.3em] font-semibold mb-2"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Sélection
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a1a1a]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Coups de cœur
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  active === f
                    ? 'bg-[#E60023] text-white shadow-md shadow-[#E60023]/25'
                    : 'bg-[#F5F5F5] text-[#333] hover:bg-[#FFE5E9]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl sm:rounded-2xl bg-[#F5F5F5] mb-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                    <span className="inline-block px-2 py-1 bg-[#4CAF50] text-white text-[10px] sm:text-xs font-semibold rounded-full">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleLike(product.id);
                    }}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-90"
                    aria-label="J&apos;aime"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={liked.has(product.id) ? '#E60023' : 'none'}
                      stroke={liked.has(product.id) ? '#E60023' : '#333'}
                      strokeWidth="2"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:block">
                    <span className="block w-full text-center py-2.5 bg-[#1a1a1a] text-white text-sm font-semibold rounded-full">
                      Voir l&apos;annonce
                    </span>
                  </div>
                </div>
                <div className="px-0.5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-[11px] sm:text-xs text-[#888] uppercase tracking-wide font-medium truncate">
                      {product.brand}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#888] shrink-0">{product.size}</p>
                  </div>
                  <h3
                    className="text-sm sm:text-base font-semibold text-[#1a1a1a] mb-1 truncate group-hover:text-[#E60023] transition-colors"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {product.title}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base sm:text-lg font-bold text-[#E60023]">{product.price} €</span>
                    <span className="text-xs sm:text-sm text-[#999] line-through">{product.originalPrice} €</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#aaa] mt-1">{product.city} · {product.condition}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 text-center"
        >
          <a
            href="#explorer"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#1a1a1a] text-[#1a1a1a] text-sm font-semibold rounded-full hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
          >
            Voir toutes les annonces
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
