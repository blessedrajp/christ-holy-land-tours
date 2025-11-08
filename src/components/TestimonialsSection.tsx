import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Texas, USA',
    tour: '7-Day Biblical Tour',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    text: "This journey transformed my faith. Our guide made the Bible come alive at every site. Walking where Jesus walked was the most powerful spiritual experience of my life...",
    rating: 5,
  },
  {
    name: 'Michael Roberts',
    location: 'Ontario, Canada',
    tour: '10-Day Pilgrimage',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    text: "Flawless organization from pickup to dropoff. The hotels were beautiful and perfectly located. Our guide was incredibly knowledgeable and patient with all our questions...",
    rating: 5,
  },
  {
    name: 'Maria Gonzalez',
    location: 'California, USA',
    tour: '7-Day Biblical Experience',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    text: "Walking where Jesus walked was indescribable. Thank you for making this dream come true! The small group size was perfect and I made lifelong friends...",
    rating: 5,
  },
  {
    name: 'David Chen',
    location: 'Singapore',
    tour: '3-Day Holy Land Express',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    text: "Perfect for first-time visitors. Every moment was well-planned and our guide's passion for the Holy Land was contagious. Highly recommend to anyone considering this journey...",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleDotClick = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-b from-[#F5F1E8] to-white relative overflow-hidden" id="testimonials">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#D4AF37] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#2C5F8D] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1A3A52] mb-4">
            Pilgrims' Testimonials
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from fellow travelers about their life-changing experiences
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 opacity-10">
              <Quote className="w-20 h-20 text-[#D4AF37]" />
            </div>

            {/* Content with Smooth Fade Transition */}
            <div 
              key={currentIndex}
              className="relative z-10 animate-fadeIn"
              style={{
                animation: 'fadeIn 0.5s ease-in-out'
              }}
            >
              {/* Stars */}
              <div className="flex justify-center mb-6 gap-1">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg md:text-xl text-gray-700 mb-8 text-center leading-relaxed italic font-light max-w-3xl mx-auto">
                "{currentTestimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-[#D4AF37]/30"
                />
                <div className="text-center md:text-left">
                  <p className="font-bold text-lg text-[#1A3A52]">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-gray-600 text-sm">{currentTestimonial.location}</p>
                  <p className="text-[#D4AF37] text-sm font-medium">{currentTestimonial.tour}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            disabled={isAnimating}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 bg-white hover:bg-[#D4AF37] text-[#1A3A52] hover:text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            disabled={isAnimating}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 bg-white hover:bg-[#D4AF37] text-[#1A3A52] hover:text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                disabled={isAnimating}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? 'bg-[#D4AF37] w-10 h-3' 
                    : 'bg-gray-300 w-3 h-3 hover:bg-[#D4AF37]/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
    </section>
  );
}