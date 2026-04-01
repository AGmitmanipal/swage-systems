"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900 border-t dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900 dark:text-white leading-[1.1]">
              Contact <span className="text-blue-600 italic">Swage Systems</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
               Have questions about our industrial fluid conveyance solutions? Our technical experts are ready to assist.
            </p>

            <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto">
               <div className="group flex flex-col items-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-600 shadow-xl group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                     <Phone size={32} />
                  </div>
                  <div>
                     <h4 className="font-black text-slate-900 dark:text-white text-xl uppercase tracking-tight mb-2">Sales Inquiry</h4>
                     <p className="text-slate-500 dark:text-slate-400 font-bold text-lg mb-1">+91 1800 123 4567</p>
                     <p className="text-slate-500 dark:text-slate-400">M-F: 9:00 AM - 6:00 PM (GMT+5:30)</p>
                  </div>
               </div>

               <div className="group flex flex-col items-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-600 shadow-xl group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                     <Mail size={32} />
                  </div>
                  <div>
                     <h4 className="font-black text-slate-900 dark:text-white text-xl uppercase tracking-tight mb-2">Email Support</h4>
                     <p className="text-slate-500 dark:text-slate-400 font-bold text-lg mb-1">info@Swagesystems.com</p>
                     <p className="text-slate-500 dark:text-slate-400">technical@Swagesystems.com</p>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
