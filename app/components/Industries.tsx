"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Construction, Tractor, FlaskConical, Factory, Flame, Ship } from 'lucide-react';

const Industries = () => {
  const industries = [
    { icon: <Construction size={40} />, name: "Construction", description: "Heavy earthmoving equipment, tunnel boring machines, and piling rigs." },
    { icon: <Tractor size={40} />, name: "Agriculture", description: "Tractors, sprayers, and specialized harvesting machinery." },
    { icon: <Flame size={40} />, name: "Oil & Gas", description: "Offshore drilling rigs, refineries, and safe fuel transfer systems." },
    { icon: <Factory size={40} />, name: "Manufacturing", description: "Robotic arms, hydraulic presses, and assembly line systems." },
    { icon: <FlaskConical size={40} />, name: "Chemical Processing", description: "High-grade hoses for corrosive fluids and toxic gas management." },
    { icon: <Ship size={40} />, name: "Marine & Port", description: "Dredging equipment, port cranes, and maritime hydraulic systems." },
  ];

  return (
    <section id="industries" className="py-24 bg-slate-950 dark:bg-black relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-full industrial-grid opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-20">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Industries Served</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white leading-[1.1]">
            Empowering <br />
            <span className="text-blue-600">Diverse Sectors</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our specialized fluid conveyance solutions are engineered to meet the unique challenges of demanding industrial environments globally.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-10 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-blue-600 transition-all duration-500 shadow-2xl"
            >
              {/* Animated Glow on Hover */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 transition-all group-hover:bg-blue-600/20 blur-[100px] rounded-full translate-x-[-30%] translate-y-[-30%]"></div>
              
              <div className="text-blue-600 group-hover:text-blue-400 mb-8 transition-colors group-hover:scale-110 duration-500 origin-left">
                {item.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors">
                {item.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300">
                {item.description}
              </p>

              {/* Decorative Linear Gradient */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-600 to-slate-800 group-hover:w-full transition-all duration-700"></div>
            </motion.div>
          ))}
        </div>

        {/* Global CTA */}
        <div className="mt-20 p-12 bg-gradient-to-r from-blue-900 to-slate-900 border border-white/5 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
             <div className="md:col-span-2">
                <h3 className="text-3xl font-bold text-white mb-4">Ready to upgrade your industrial systems?</h3>
                <p className="text-slate-300 mb-0">Join 500+ global industry leaders who trust Swage Systems for their fluid conveyance requirements.</p>
             </div>
             <div className="flex md:justify-end">
                <a href="#contact" className="px-10 py-5 bg-white text-blue-950 font-black rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all text-xl">
                  Consult Experts
                </a>
             </div>
          </div>
          {/* Subtle Graphic background for CTA */}
          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-blue-500/20 blur-[100px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
