"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Timeless Design',
    description: 'We create spaces that stand the test of time, combining classic elegance with contemporary functionality for lasting beauty.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Our skilled designers and craftsmen bring years of experience and passion to every project, ensuring exceptional results.',
  },
  {
    icon: Clock,
    title: 'Quality Finishing',
    description: 'Meticulous attention to detail in every aspect of finishing work, from materials selection to final installation.',
  },
  {
    icon: Heart,
    title: 'Client-Centric',
    description: 'Your vision and satisfaction are our priority. We work closely with you throughout the entire design and build process.',
  },
];

export function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 bg-beige" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-oak tracking-widest uppercase text-sm mb-4 block">
            Our Promise
          </span>
          <h2 className="font-serif text-charcoal text-4xl md:text-5xl lg:text-6xl mb-6">
            Why Oak & Stone?
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            We&apos;re committed to delivering excellence in every aspect of interior design and building finishing.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="mb-6 inline-flex">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Icon className="w-10 h-10 text-oak" />
                  </div>
                </div>
                <h3 className="text-charcoal font-serif text-2xl mb-4">
                  {reason.title}
                </h3>
                <p className="text-charcoal/70 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Content */}
        <motion.div
          className="mt-20 bg-white rounded-lg shadow-xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-charcoal text-3xl mb-4">
                Our Design Philosophy
              </h3>
              <p className="text-charcoal/70 leading-relaxed mb-4">
                At Oak & Stone, we believe that great design is more than just aesthetics—it&apos;s about creating spaces that enhance how people live, work, and connect.
              </p>
              <p className="text-charcoal/70 leading-relaxed">
                We combine natural materials, thoughtful planning, and expert craftsmanship to deliver interiors that are both beautiful and functional. Every project is an opportunity to exceed expectations and create something truly special.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-oak/10 p-6 rounded-lg">
                <div className="text-oak text-3xl font-serif mb-2">500+</div>
                <div className="text-charcoal/60 text-sm">Happy Clients</div>
              </div>
              <div className="bg-oak/10 p-6 rounded-lg">
                <div className="text-oak text-3xl font-serif mb-2">15+</div>
                <div className="text-charcoal/60 text-sm">Design Awards</div>
              </div>
              <div className="bg-oak/10 p-6 rounded-lg">
                <div className="text-oak text-3xl font-serif mb-2">100%</div>
                <div className="text-charcoal/60 text-sm">Commitment</div>
              </div>
              <div className="bg-oak/10 p-6 rounded-lg">
                <div className="text-oak text-3xl font-serif mb-2">24/7</div>
                <div className="text-charcoal/60 text-sm">Support</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
