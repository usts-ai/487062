import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import HowItWorks from '../components/HowItWorks';
import SellCTA from '../components/SellCTA';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Categories />
        <ProductGrid />
        <HowItWorks />
        <SellCTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
