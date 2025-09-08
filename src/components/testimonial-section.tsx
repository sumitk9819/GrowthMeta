'use client';

import dynamic from 'next/dynamic';
import type { Testimonial } from '@/lib/types';

// Dynamically import the carousel to reduce initial bundle size
const TestimonialCarousel = dynamic(() => import('@/components/testimonial-carousel'), {
  ssr: false,
  loading: () => <p>Loading testimonials...</p>,
});

interface TestimonialSectionProps {
    testimonials: Testimonial[];
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-5xl font-headline mb-12">
          What Our Clients Say
        </h2>
        <TestimonialCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}
