"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center pt-24 overflow-hidden bg-slate-950">
      {/* Background with Grid and Glow */}
      <div className="absolute inset-0 z-0 industrial-grid opacity-20"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-400/10 blur-[150px] rounded-full"></div>

      {/* Hero Image - Absolute background overlay */}
      <div className="absolute inset-0 z-0 after:absolute after:inset-0 after:bg-gradient-to-r after:from-slate-950 after:via-slate-950/60 after:to-transparent">
        <Image 
          src="/images/hero.png" 
          alt="Industrial Hose Hero" 
          layout="fill" 
          objectFit="cover" 
          className="opacity-40 select-none pointer-events-none grayscale contrast-125"
          priority
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
            <span className="text-blue-400 text-sm font-medium tracking-wide uppercase leading-none">Engineering Fluid Excellence</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] text-balance">
            Reliable Hose Solutions <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              for Every Industry
            </span>
          </h1>

          <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-light">
            Swage Systems Pvt. Ltd. delivers high-performance industrial hoses designed for extreme pressure, temperature, and durability. Built to last where others fail.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="#products" 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center space-x-2 transition-all transform hover:scale-105 shadow-xl hover:shadow-blue-500/25 active:scale-95"
            >
              <span>Explore Products</span>
              <ArrowRight size={20} />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 rounded-xl font-bold flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 glass-morphism"
            >
              Request a Catalog
            </a>
          </div>

          <div className="mt-12 flex items-center space-x-8 text-slate-400">
            <div>
              <div className="text-2xl font-bold text-white">15+</div>
              <div className="text-sm uppercase tracking-wider font-semibold opacity-60">Years Experience</div>
            </div>
            <div className="w-px h-10 bg-slate-800"></div>
            <div>
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-sm uppercase tracking-wider font-semibold opacity-60">Clients Global</div>
            </div>
            <div className="w-px h-10 bg-slate-800"></div>
            <div>
              <div className="text-2xl font-bold text-white">ISO</div>
              <div className="text-sm uppercase tracking-wider font-semibold opacity-60">Certified Quality</div>
            </div>
          </div>
        </motion.div>

        {/* Decorative Floating Card / Graphic */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8, y: 50 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.2 }}
           className="hidden md:block relative h-[600px] w-full"
        >
          <div className="absolute inset-0 bg-blue-600/10 rounded-[4rem] border border-blue-500/20 glass-morphism rotate-3 scale-95 origin-bottom-right"></div>
          <div className="absolute inset-0 overflow-hidden rounded-[3rem] border border-white/10 shadow-2xl shadow-blue-500/20 translate-y-[-10px] translate-x-[-10px] bg-slate-900">
             <Image 
                src="/images/products.png" 
                alt="Product Showcase" 
                layout="fill" 
                objectFit="cover" 
                className="opacity-80 transition-transform duration-[10s] hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
             <div className="absolute bottom-10 left-10 right-10">
                <div className="bg-blue-600 px-3 py-1 rounded w-fit mb-4 text-[10px] uppercase font-bold tracking-widest leading-none">Featured Product</div>
                <h3 className="text-2xl font-bold text-white mb-2">High-Pressure Hydraulic Series</h3>
                <p className="text-sm text-slate-300">Reinforced steel braiding for maximum structural integrity under extreme load conditions.</p>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-slate-500 hidden md:block"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
