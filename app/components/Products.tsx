"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Droplet, Fuel, HardHat, Info } from 'lucide-react';
import Image from 'next/image';

const Products = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Hydraulic', 'Industrial', 'Flexible'];

  const products = [
    {
      id: 1,
      category: 'Hydraulic',
      name: 'High Pressure R2 Hose',
      description: 'Double steel wire braided hydraulic hose for heavy-duty earthmoving equipment.',
      features: ['Up to 400 Bar', 'Abrasion Resistant', 'Synthetic Rubber'],
      icon: <Droplet size={20} />,
      image: '/images/products.png'
    },
    {
      id: 2,
      category: 'Industrial',
      name: 'Chemical Suction Hose',
      description: 'Designed for handling 98% of all industrial chemicals, solvents, and corrosive liquids.',
      features: ['EPDM Lining', 'Helix Reinforcement', 'Anti-static'],
      icon: <Fuel size={20} />,
      image: '/images/products.png'
    },
    {
      id: 3,
      category: 'Flexible',
      name: 'Stainless Steel Braided Hose',
      description: 'High flexibility and extreme temperature resistance for steam and hot oil.',
      features: ['304/316 SS Braid', 'Extremely Flexible', 'Temp up to 600°C'],
      icon: <Shield size={20} />,
      image: '/images/products.png'
    },
    {
      id: 4,
      category: 'Industrial',
      name: 'Fuel & Oil Transfer Hose',
      description: 'Rugged discharge hose for petroleum products with aromatic content up to 50%.',
      features: ['Nitrile Tube', 'Weather Resistant', 'Lightweight'],
      icon: <Fuel size={20} />,
      image: '/images/products.png'
    },
    {
      id: 5,
      category: 'Hydraulic',
      name: 'Spiral Wire R15 Hose',
      description: 'Multi-spiral steel wire reinforcement for ultra-high pressure applications.',
      features: ['Up to 700 Bar', 'Compact Bending', 'Extremely Durable'],
      icon: <Droplet size={20} />,
      image: '/images/products.png'
    },
    {
      id: 6,
      category: 'Flexible',
      name: 'Thermoplastic Hose',
      description: 'High pressure hose for hydraulic systems, grease lines and pneumatic systems.',
      features: ['Polyester Reinforced', 'Non-conductive', 'UV Stable'],
      icon: <HardHat size={20} />,
      image: '/images/products.png'
    },
  ];

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

  return (
    <section id="products" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Product Catalog</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Precision-Engineered Hoses</h2>
          <p className="text-slate-500 max-w-2xl mx-auto dark:text-slate-400">
            We manufacture a comprehensive range of industrial hoses that meet international safety standards and performance benchmarks.
          </p>

          {/* Filtering Tabs */}
          <div className="flex justify-center flex-wrap gap-4 mt-12 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${filter === cat
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-400'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="group relative bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                {/* Product Image Wrapper */}
                <div className="h-64 relative overflow-hidden bg-slate-100 dark:bg-slate-950 p-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 group-hover:scale-110 opacity-90"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur p-2 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400">
                    {product.icon}
                  </div>
                  <div className="absolute top-4 right-4 bg-blue-600 px-3 py-1 rounded-full text-[10px] text-white font-bold tracking-widest uppercase shadow-lg">
                    {product.category}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-xs text-slate-600 dark:text-slate-300 font-medium tracking-tight">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-4 bg-slate-100 dark:bg-slate-900 group-hover:bg-blue-600 text-slate-900 dark:text-slate-100 group-hover:text-white font-bold rounded-2xl flex items-center justify-center space-x-2 transition-all active:scale-95 shadow-inner">
                    <Info size={18} />
                    <span>Technical Details</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 text-blue-600 font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-700 hover:border-blue-700 transition-all cursor-pointer"
          >
            Need a custom solution for your specific requirements? Contact us.
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
