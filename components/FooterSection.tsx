"use client";

import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone } from 'lucide-react';

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Interior Design',
    'Building Finishing',
    'Space Planning',
    'Creative Decor',
    'Consultation',
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <h3 className="font-serif text-3xl text-white mb-2">Oak & Stone</h3>
              <p className="text-gold text-sm tracking-wider">From Structure to Style</p>
            </div>
            <p className="text-beige/70 leading-relaxed mb-6">
              Crafting lasting impressions through premium interior design and building finishing excellence.
            </p>
            <div className="space-y-3">
              <a href="tel:+1234567890" className="flex items-center gap-2 text-beige/70 hover:text-gold transition-colors">
                <Phone className="w-4 h-4" />
                <span>+1 (234) 567-8900</span>
              </a>
              <a href="mailto:info@oakandstone.com" className="flex items-center gap-2 text-beige/70 hover:text-gold transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@oakandstone.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-beige/70 hover:text-gold transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-xl text-white mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-beige/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl text-white mb-6">Stay Connected</h4>
            <p className="text-beige/70 mb-4">
              Follow us on social media for design inspiration and updates.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-oak transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-beige/60 text-sm text-center md:text-left">
              © {currentYear} Oak & Stone. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-beige/60">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gold transition-colors">Sitemap</a>
            </div>
          </div>
          <p className="text-beige/40 text-xs text-center mt-4">
            Designed by Oak & Stone — Crafting Digital Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
