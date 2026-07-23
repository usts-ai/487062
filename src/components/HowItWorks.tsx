import React from 'react';
import { motion } from 'framer-motion';
import { steps, stats } from '../data/products';

const HowItWorks: React.FC = () => {
  return (
    <>
      <section id="comment" className="py-16 sm:py-24 bg-[#1a1a1a] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="mb-12 sm:mb-16 max-w-xl"
          >
            <p
              className="text-[#FF6F00] text-xs uppercase tracking-[0.3em] font-semibold mb-2"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Simple comme bonjour
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Comment ça marche
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.15 }}
                className="relative group"
              >
                <span
                  className="block text-6xl sm:text-7xl font-bold text-white/5 group-hover:text-[#E60023]/20 transition-colors duration-500 mb-4"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {step.number}
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold mb-3"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-white/55 text-sm sm:text-base leading-relaxed">{step.description}</p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 -right-5 w-10 h-px bg-white/15" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#E60023]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <p
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {stat.value}
                </p>
                <p className="text-white/70 text-xs sm:text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
