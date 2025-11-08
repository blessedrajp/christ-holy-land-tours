import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

import avatar1 from '@assets/generated_images/Female_traveler_portrait_99231e5c.png';
import avatar2 from '@assets/generated_images/Senior_male_traveler_portrait_222e64f8.png';
import avatar3 from '@assets/generated_images/Young_female_traveler_portrait_3469c243.png';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Texas, USA',
    tour: '7-Day Biblical Tour - April 2024',
    avatar: avatar1,
    text: "This journey transformed my faith. Our guide made the Bible come alive at every site we visited. Walking where Jesus walked was the most powerful spiritual experience of my life. The organization was flawless—every detail was handled with care.",
  },
  {
    name: 'Michael Roberts',
    location: 'Ontario, Canada',
    tour: '10-Day Pilgrimage - March 2024',
    avatar: avatar2,
    text: "Flawless organization from pickup to dropoff. The hotels were beautiful and perfectly located near the holy sites. Our guide was incredibly knowledgeable and patient with all our questions. This was worth every penny and more.",
  },
  {
    name: 'Maria Gonzalez',
    location: 'California, USA',
    tour: '7-Day Biblical Experience - February 2024',
    avatar: avatar3,
    text: "Walking where Jesus walked was indescribable. Thank you for making this dream come true! The small group size was perfect, and I made lifelong friends. Every moment was carefully planned yet felt natural and unhurried.",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-accent/20" id="testimonials" data-testid="section-testimonials">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-testimonials-headline">
            What Our Pilgrims Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from fellow travelers about their life-changing experiences
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-card rounded-lg p-8 md:p-12 shadow-lg">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>

            <p className="text-lg md:text-xl italic text-foreground mb-8 text-center leading-relaxed" data-testid="text-testimonial-quote">
              "{testimonials[currentIndex].text}"
            </p>

            <div className="flex items-center justify-center gap-4">
              <img
                src={testimonials[currentIndex].avatar}
                alt={testimonials[currentIndex].name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary"
                data-testid="img-testimonial-avatar"
              />
              <div className="text-left">
                <p className="font-bold text-lg" data-testid="text-testimonial-name">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-muted-foreground">{testimonials[currentIndex].location}</p>
                <p className="text-sm text-primary">{testimonials[currentIndex].tour}</p>
              </div>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-card hover:bg-primary text-foreground hover:text-primary-foreground rounded-full p-3 shadow-md transition-all hover-elevate active-elevate-2"
            data-testid="button-prev-testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-card hover:bg-primary text-foreground hover:text-primary-foreground rounded-full p-3 shadow-md transition-all hover-elevate active-elevate-2"
            data-testid="button-next-testimonial"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-muted hover:bg-muted-foreground'
                }`}
                data-testid={`button-testimonial-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
