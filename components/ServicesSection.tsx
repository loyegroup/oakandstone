"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Home, Hammer, Layout, Palette } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Palette,
    title: 'Interior Design',
    description: 'Comprehensive interior design services that blend aesthetics with functionality. From concept development to final styling, we create spaces that reflect your vision and lifestyle.',
    features: ['Space Planning', 'Color Consultation', '3D Visualization', 'Custom Furniture'],
  },
  {
    icon: Hammer,
    title: 'Building Finishing',
    description: 'Expert finishing services that bring your construction project to perfection. We handle everything from flooring to ceiling, ensuring every detail meets the highest standards.',
    features: ['Flooring Installation', 'Wall Finishes', 'Ceiling Design', 'Lighting Systems'],
  },
  {
    icon: Layout,
    title: 'Space Planning',
    description: 'Strategic space optimization that maximizes functionality and flow. We analyze your needs and create layouts that enhance both usability and aesthetic appeal.',
    features: ['Layout Design', 'Furniture Arrangement', 'Traffic Flow', 'Zoning Strategy'],
  },
  {
    icon: Home,
    title: 'Creative Decor Solutions',
    description: 'Unique decorative elements and custom solutions that add personality to your space. We source and create distinctive pieces that make your interior truly one-of-a-kind.',
    features: ['Custom Millwork', 'Art Curation', 'Textile Selection', 'Accessory Styling'],
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-oak tracking-widest uppercase text-sm mb-4 block">
            Our Expertise
          </span>
          <h2 className="font-serif text-charcoal text-4xl md:text-5xl lg:text-6xl mb-6">
            What We Offer
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Comprehensive interior design and building finishing services tailored to your unique needs and vision.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-gradient-to-br from-white to-beige/30">
                  <CardHeader>
                    <div className="w-16 h-16 bg-oak rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-charcoal font-serif text-2xl mb-3">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-charcoal/70 text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-charcoal/60">
                          <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
