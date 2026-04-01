"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: <ShieldCheck className="text-blue-500 w-6 h-6" />, title: "Quality Manufacturing", text: "ISO 9001:2015 certified processes ensuring perfection in every inch of hose." },
    { icon: <Zap className="text-blue-500 w-6 h-6" />, title: "Industry Expertise", text: "Over 15 years leading the industrial fluid conveyance sector." },
    { icon: <Users className="text-blue-500 w-6 h-6" />, title: "Global Reach", text: "Trusted by thousands of clients across 20+ countries worldwide." },
    { icon: <CheckCircle2 className="text-blue-500 w-6 h-6" />, title: "Certified Standards", text: "Compliant with highest industrial pressure and safety regulations." },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 industrial-grid">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[600px] w-full rounded-3xl overflow-hidden group shadow-2xl"
          >
            <Image 
              src="/images/about.png" 
              alt="Manufacturing Facility" 
              layout="fill" 
              objectFit="cover" 
              className="grayscale transition-all duration-[2000ms] group-hover:scale-110 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-blue-600/10 pointer-events-none group-hover:bg-blue-600/0 transition-colors"></div>
            
            <div className="absolute bottom-8 left-8 right-8 glass-morphism p-8 rounded-2xl border border-white/10 shadow-xl">
               <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Our Facility</h4>
               <p className="text-slate-200">State-of-the-art automated production lines in our 50,000 sq ft manufacturing unit.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">About Swage Systems Pvt. Ltd.</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-[1.2] text-slate-900 dark:text-white">
              Leading the Way in <br />
              <span className="text-blue-600 italic">Advanced Hose Engineering</span>
            </h2>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              Founded in 2008, Swage Systems has grown from a local workshop into a global provider of fluid management solutions. Our commitment to quality and innovation makes us a trusted partner for industries that demand no-compromise performance.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="mt-1 transition-transform group-hover:scale-110">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-500 leading-tight">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col space-y-8 p-8 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 transition-transform group-hover:scale-[6] rounded-full blur-3xl"></div>
               
               <div>
                  <h3 className="text-xl font-bold mb-2 flex items-center space-x-2 text-slate-900 dark:text-white">
                    <span className="w-8 h-px bg-blue-600 mr-2"></span> Our Mission
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 italic">"To engineer the most reliable fluid conveyance solutions that exceed global safety and performance standards."</p>
               </div>

               <div>
                  <h3 className="text-xl font-bold mb-2 flex items-center space-x-2 text-slate-900 dark:text-white">
                    <span className="w-8 h-px bg-blue-600 mr-2"></span> Our Vision
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 italic">"Becoming the worldwide benchmark for industrial hose manufacturing through continuous R&D and sustainability."</p>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
