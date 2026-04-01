"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Microscope, Gauge, ThumbsUp, Clock, Globe } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Trophy size={28} className="text-white" />,
      title: "Premium Materials",
      description: "We use only the highest grade of rubber, synthetic polymers and stainless steel wire braiding to ensure maximum longevity.",
      bg: "bg-blue-600"
    },
    {
      icon: <Microscope size={28} className="text-white" />,
      title: "R&D Focused",
      description: "Our engineers are constantly innovating to improve pressure tolerance and flexibility in extreme environmental conditions.",
      bg: "bg-slate-800"
    },
    {
      icon: <Gauge size={28} className="text-white" />,
      title: "Rigorous Testing",
      description: "Every batch of hoses undergoes severe burst pressure, impulse and vacuum tests before leaving the factory floor.",
      bg: "bg-slate-700"
    },
    {
      icon: <ThumbsUp size={28} className="text-white" />,
      title: "Industry Standards",
      description: "Our products comply with global standards like SAE, DIN, EN, and ISO giving you total reliability.",
      bg: "bg-blue-700"
    },
    {
      icon: <Clock size={28} className="text-white" />,
      title: "24/7 Support",
      description: "Our dedicated technical team is available around the clock to provide support and replacement solutions.",
      bg: "bg-slate-900"
    },
    {
      icon: <Globe size={28} className="text-white" />,
      title: "Global Supply Chain",
      description: "With a robust logistics network, we ensure timely delivery of products to clients across any continent.",
      bg: "bg-slate-600"
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-white dark:bg-slate-950 industrial-grid">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:sticky lg:top-24">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">The Swage Advantage</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900 dark:text-white leading-[1.1]">
              Why Industry Leaders <br />
              <span className="text-blue-600">Trust Swage Systems</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg mb-12 leading-relaxed">
              We don't just sell hoses; we provide comprehensive fluid management solutions that keep your critical systems running without failure.
            </p>
            
            <div className="flex flex-col space-y-4">
              <div className="p-6 bg-slate-100 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <div className="text-3xl font-black text-blue-600 mb-1">99.9%</div>
                <div className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest leading-none">Reliability Rate</div>
              </div>
              <div className="p-6 bg-slate-100 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <div className="text-3xl font-black text-blue-600 mb-1">ISO 9001</div>
                <div className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest leading-none">Standard Compliant</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:border-blue-400/30 transition-all duration-500"
              >
                {/* Decorative Background Icon */}
                <div className="absolute right-[-2.5rem] bottom-[-2.5rem] opacity-[0.03] group-hover:opacity-[0.08] transition-opacity rotate-[-15deg] group-hover:scale-125 duration-1000">
                  {React.cloneElement(feature.icon as React.ReactElement<any>, { size: 160 })}
                </div>

                <div className={`${feature.bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-slate-700 dark:group-hover:text-slate-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
