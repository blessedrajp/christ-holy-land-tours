import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

import heroImage1 from '@/assets/generated_images/Jerusalem_Golden_Dome_sunset_24b3a719.png';
import heroImage2 from '@/assets/generated_images/Sea_of_Galilee_sunrise_boat_4a7ac07c.png';
import heroImage3 from '@/assets/generated_images/Church_of_Nativity_Bethlehem_a72899bc.png';
import heroImage4 from '@/assets/generated_images/Jordan_River_baptism_site_4ef5e3a4.png';
import heroImage5 from '@/assets/generated_images/Dead_Sea_landscape_panorama_cde3cdad.png';

const slides = [
  { image: heroImage1, alt: "Jerusalem's Golden Dome at sunset" },
  { image: heroImage2, alt: 'Sea of Galilee with boat at sunrise' },
  { image: heroImage3, alt: "Bethlehem's Church of Nativity" },
  { image: heroImage4, alt: 'Jordan River baptism site' },
  { image: heroImage5, alt: 'Dead Sea landscape panorama' },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden" id="home" data-testid="section-hero">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/70 z-10" />
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover animate-ken-burns"
          />
        </div>
      ))}

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
        <h1
          className="font-serif font-bold text-5xl md:text-7xl text-white mb-6 animate-fade-in-up"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
          data-testid="text-hero-headline"
        >
          Experience the Holy Land
          <br />
          <span className="text-primary">Like Never Before</span>
        </h1>
        <p
          className="font-serif text-xl md:text-2xl text-white/95 mb-12 max-w-3xl animate-fade-in-up"
          style={{ animationDelay: '0.3s', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
          data-testid="text-hero-subheadline"
        >
          Your Spiritual Journey to Jerusalem, Bethlehem & Beyond Begins Here
        </p>
        <div
          className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover-elevate active-elevate-2 text-lg px-8 py-6"
            data-testid="button-book-trip"
          >
            Book Your Holy Land Trip
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-white border-white hover:bg-white/10 backdrop-blur-sm text-lg px-8 py-6"
            data-testid="button-explore-packages"
          >
            Explore Our Packages
          </Button>
        </div>
      </div>

      <button
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-colors"
        onClick={prevSlide}
        data-testid="button-prev-slide"
      >
        <ChevronLeft className="text-white" size={28} />
      </button>

      <button
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-colors"
        onClick={nextSlide}
        data-testid="button-next-slide"
      >
        <ChevronRight className="text-white" size={28} />
      </button>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white/70'
            }`}
            onClick={() => goToSlide(index)}
            data-testid={`button-slide-${index}`}
          />
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <ChevronDown className="text-white" size={32} />
      </div>
    </section>
  );
}
