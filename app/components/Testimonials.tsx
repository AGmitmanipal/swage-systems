"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Marcus Thorne",
      company: "Apex Oil & Gas",
      role: "Operations Manager",
      text: "The durability of Swage Systems hoses is unmatched. We’ve seen a 30% reduction in downtime since switching our entire refinery fluid management system to their high-pressure line.",
      stars: 5,
      avatar: "MT"
    },
    {
      id: 2,
      name: "Elena Rodriguez",
      company: "Global Mining Solutions",
      role: "Chief Engineer",
      text: "Reliability in extreme temperatures was our biggest challenge. Swage’s flexible hoses handled our thermal requirements without single failure in over 18 months of continuous use.",
      stars: 5,
      avatar: "ER"
    },
    {
      id: 3,
      name: "Vikram Malhotra",
      company: "Precision Heavy Engineering",
      role: "CEO",
      text: "Their technical support team is exceptional. They helped us design a custom manifold system for our new automated assembly line that exceeded all our performance expectations.",
      stars: 5,
      avatar: "VM"
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Trusted Globally</span>
          <h2 className="text-4xl font-bold mb-6 text-slate-900 dark:text-white">Client Testimonials</h2>
          <p className="text-slate-500 max-w-2xl mx-auto dark:text-slate-400">
            Building lasting partnerships through quality and performance. Hear from our global clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-50 dark:bg-slate-950 p-10 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-xl relative group hover:-translate-y-2 transition-transform duration-500 overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-blue-600/5 group-hover:bg-blue-600/10 blur-[50px] transition-all duration-700"></div>

              <div className="flex space-x-1 mb-8 opacity-60">
                {[...Array(review.stars)].map((_, j) => (
                  <Star key={j} size={16} fill="currentColor" className="text-blue-600" />
                ))}
              </div>

              <div className="relative mb-10 min-h-[140px]">
                <Quote className="absolute -top-6 -left-6 text-blue-600/10" size={60} />
                <p className="text-slate-600 dark:text-slate-300 italic text-lg leading-relaxed relative z-10">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center space-x-5 pt-8 border-t border-slate-200 dark:border-slate-800">
                <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-500">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg">{review.name}</h4>
                  <p className="text-sm text-slate-500 flex items-center">
                    {review.role} • <span className="ml-1 text-blue-600 opacity-80 font-bold">{review.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center items-center flex-wrap gap-12 opacity-40 grayscale group-hover:grayscale-0 transition-all">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 font-black text-2xl">
            <ShieldCheck size={32} />
            <span>ISO 9001:2015</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 font-black text-2xl">
            <ShieldCheck size={32} />
            <span>SAE Standard</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 font-black text-2xl">
            <ShieldCheck size={32} />
            <span>DIN Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
