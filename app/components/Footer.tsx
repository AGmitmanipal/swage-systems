"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Droplet, Mail, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Products', href: '#products' },
        { name: 'About Us', href: '#about' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Industries', href: '#industries' },
        { name: 'Contact Support', href: '#contact' },
    ];

    const legalLinks = [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Sitemap', href: '#' },
    ];

    return (
        <footer className="bg-slate-950 dark:bg-black pt-24 pb-12 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[150px] rounded-full translate-x-1/2 translate-y-[-1/2]"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand Info */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-10 group">
                            <Image
                                src="/images/swage-systems-logo.jpeg"
                                alt="Swage Systems Logo"
                                width={120}
                                height={40}
                                className="h-10 w-auto"
                            />
                            <span className="text-2xl font-black tracking-tighter text-white uppercase">
                                Swage <span className="text-blue-600">Systems</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-loose mb-10 max-w-xs">
                            Engineering industrial fluid conveyance solutions since 2008. Trusted by 500+ global industry leaders for performance and safety.
                        </p>

                    </div>

                    {/* Quick navigation */}
                    <div className="lg:col-span-1">
                        <h4 className="text-white font-black text-lg uppercase tracking-widest mb-10 flex items-center">
                            <span className="w-4 h-px bg-blue-600 mr-3"></span> Explore
                        </h4>
                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-slate-400 hover:text-blue-500 text-sm transition-colors flex items-center group">
                                        <span className="w-0 group-hover:w-4 h-px bg-blue-600 mr-0 group-hover:mr-3 transition-all"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources / Contact info */}
                    <div className="lg:col-span-1">
                        <h4 className="text-white font-black text-lg uppercase tracking-widest mb-10 flex items-center">
                            <span className="w-4 h-px bg-blue-600 mr-3"></span> Contact
                        </h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-3 text-slate-400 text-sm leading-relaxed">
                                <MapPin size={16} className="text-blue-600 shrink-0 mt-0.5" />
                                <span>121nd Industrial Avenue, Phase II, New Delhi - 110020, India</span>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400 text-sm">
                                <Phone size={16} className="text-blue-600 shrink-0" />
                                <span>+91 1800 123 4567</span>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400 text-sm">
                                <Mail size={16} className="text-blue-600 shrink-0" />
                                <span>info@Swagesystems.com</span>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400 text-sm">
                                <Globe size={16} className="text-blue-600 shrink-0" />
                                <span>www.Swagesystems.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter Subscription */}
                    <div className="lg:col-span-1">
                        <h4 className="text-white font-black text-lg uppercase tracking-widest mb-10 flex items-center">
                            <span className="w-4 h-px bg-blue-600 mr-3"></span> Bulletin
                        </h4>
                        <p className="text-slate-400 text-sm mb-8 leading-relaxed">Subscribe to get technical catalogs and industry updates directly in your inbox.</p>

                    </div>
                </div>

                {/* Lower Footer */}
                <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 order-2 md:order-1">
                        <p>© {currentYear} Swage Systems Pvt. Ltd. All rights reserved. Engineering with Pride in India.</p>
                        <div className="flex items-center space-x-6">
                            {legalLinks.map((link) => (
                                <Link key={link.name} href={link.href} className="hover:text-blue-500 transition-colors">{link.name}</Link>
                            ))}
                        </div>
                    </div>

                    <div className="order-1 md:order-2 flex items-center space-x-4">
                        <img src="https://via.placeholder.com/100x40/0f172a/64748b?text=ISO+9001" alt="ISO Certified" className="opacity-40 grayscale group-hover:grayscale-0 h-8" />
                        <img src="https://via.placeholder.com/100x40/0f172a/64748b?text=SAE+STD" alt="SAE Compliant" className="opacity-40 grayscale group-hover:grayscale-0 h-8" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
