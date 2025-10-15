"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-24 bg-beige" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1644931551533-02906718127f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYWslMjB3b29kJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjAxNzY4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Oak Wood Texture" fill
                className="w-full h-[400px] object-cover shadow-2xl"
              />
              <Image
                src="https://images.unsplash.com/photo-1506968355081-0ed1cbd85ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9uZSUyMHdhbGwlMjB0ZXh0dXJlfGVufDF8fHx8MTc2MDEwNjMzNnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Stone Wall Texture" fill
                className="absolute -bottom-10 -right-10 w-64 h-64 object-cover shadow-2xl border-8 border-beige"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span
              className="text-oak tracking-widest uppercase text-sm mb-4 block"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              About Us
            </motion.span>

            <motion.h2
              className="font-serif text-charcoal text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Where Nature Meets Craftsmanship
            </motion.h2>

            <motion.div
              className="space-y-6 text-charcoal/80 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p>
                At <span className="text-oak font-semibold">Oak & Stone</span>, we believe that every space tells a story. Our name reflects our philosophy: <span className="font-semibold">Oak</span> represents the warmth, natural beauty, and artistry that breathe life into interiors, while <span className="font-semibold">Stone</span> embodies the strength, durability, and timeless craftsmanship that forms the foundation of exceptional design.
              </p>

              <p>
                We specialize in premium interior design and building finishing services that transform ordinary spaces into extraordinary experiences. From concept to completion, we blend modern minimalism with natural textures to create environments that are both functional and inspiring.
              </p>

              <p>
                Our team of expert designers and craftsmen are dedicated to delivering projects that exceed expectations. Whether you&apos;re a homeowner seeking to elevate your living space, a developer looking to add value to your properties, or a corporate client wanting to create an impressive workspace, we bring the same level of commitment and attention to detail to every project.
              </p>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="text-center">
                <div className="text-oak text-4xl font-serif mb-2">10+</div>
                <div className="text-charcoal/60 text-sm">Years Experience</div>
              </div>
              <div className="h-16 w-px bg-oak/30" />
              <div className="text-center">
                <div className="text-oak text-4xl font-serif mb-2">200+</div>
                <div className="text-charcoal/60 text-sm">Projects Completed</div>
              </div>
              <div className="h-16 w-px bg-oak/30" />
              <div className="text-center">
                <div className="text-oak text-4xl font-serif mb-2">98%</div>
                <div className="text-charcoal/60 text-sm">Client Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
