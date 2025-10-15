"use client";

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Homeowner',
    content: 'Oak & Stone transformed our house into a dream home. Their attention to detail and creative vision exceeded all our expectations. The team was professional, timely, and a pleasure to work with.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Property Developer',
    content: 'We&apos;ve worked with Oak & Stone on multiple luxury developments. Their finishing work is impeccable, and they consistently deliver on time and within budget. Highly recommended for high-end projects.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Corporate Client',
    content: 'The office redesign by Oak & Stone has completely changed how our team works. The space is both functional and inspiring. Our employees love coming to work now!',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Restaurant Owner',
    content: 'Oak & Stone created an ambiance that perfectly matches our brand. The design is elegant, practical, and has received countless compliments from our customers. Worth every penny.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }; 

  return (
    <section className="py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23A47449" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}/>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-oak tracking-widest uppercase text-sm mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-charcoal text-4xl md:text-5xl lg:text-6xl mb-6">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          key={currentIndex}
          className="bg-beige rounded-lg shadow-2xl p-8 md:p-12 relative"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          <Quote className="absolute top-8 right-8 w-16 h-16 text-gold/20" />
          
          {/* Stars */}
          <div className="flex gap-1 mb-6">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold text-gold" />
            ))}
          </div>

          {/* Content */}
          <p className="text-charcoal text-lg md:text-xl leading-relaxed mb-8 relative z-10">
            &quot;{testimonials[currentIndex].content}&quot;
          </p>

          {/* Author */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-oak rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-serif">
                {testimonials[currentIndex].name.charAt(0)}
              </span>
            </div>
            <div>
              <div className="text-charcoal font-serif text-xl">
                {testimonials[currentIndex].name}
              </div>
              <div className="text-charcoal/60">
                {testimonials[currentIndex].role}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <Button
            onClick={prevTestimonial}
            variant="outline"
            size="icon"
            className="rounded-full border-2 border-oak text-oak hover:bg-oak hover:text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-oak w-8' : 'bg-oak/30'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextTestimonial}
            variant="outline"
            size="icon"
            className="rounded-full border-2 border-oak text-oak hover:bg-oak hover:text-white"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
