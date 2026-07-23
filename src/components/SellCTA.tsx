import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const SellCTA: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="vendre" ref={ref} className="relative py-20 sm:py-32 overflow-hidden bg-[#FFF5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-[#E60023] text-xs uppercase tracking-[0.3em] font-semibold mb-3"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Devenir vendeur
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-5 leading-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Ton placard vaut de l&apos;or
            </h2>
            <p className="text-[#555] text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Photographie tes articles, publie en 2 minutes et touche ta communauté. Messagerie intégrée, paiement sécurisé, zéro prise de tête.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                className="px-8 py-3.5 bg-[#E60023] text-white text-sm font-semibold rounded-full hover:bg-[#c4001c] transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Créer une annonce
              </button>
              <button
                type="button"
                className="px-8 py-3.5 bg-transparent text-[#1a1a1a] text-sm font-semibold rounded-full border-2 border-[#1a1a1a]/15 hover:border-[#E60023] hover:text-[#E60023] transition-all duration-300"
              >
                En savoir plus
              </button>
            </div>
          </motion.div>

          <motion.div style={{ y: imgY }} className="relative">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=900&q=80"
                alt="Vêtements à vendre"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#E60023]/20 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SellCTA;
