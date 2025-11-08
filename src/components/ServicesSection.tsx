import { useState } from 'react';
import { Globe, Plane, Building2, Compass, Headphones, CalendarCheck } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Worldwide Pickup Service',
    description: "We'll pick you up from anywhere in the world and handle all travel logistics",
  },
  {
    icon: Plane,
    title: 'Airport VIP Assistance',
    description: 'Fast-track immigration, luggage handling, and seamless Ben Gurion Airport transfers',
  },
  {
    icon: Building2,
    title: 'Premium Hotel Bookings',
    description: 'Handpicked hotels near holy sites – from 3-star comfort to 5-star luxury',
  },
  {
    icon: Compass,
    title: 'Expert Guided Tours',
    description: 'Licensed biblical scholars and historians bring ancient stories to life',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description: 'Round-the-clock assistance in your language throughout your journey',
  },
  {
    icon: CalendarCheck,
    title: 'Customizable Itineraries',
    description: 'Tailor your trip – add private prayer time, extra sites, or family activities',
  },
];

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}

function ServiceCard({ icon: Icon, title, description, index }: ServiceCardProps) {
  return (
    <div
      className="group relative bg-white rounded-xl p-8 text-center shadow-lg border-2 border-transparent hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
      data-testid={`card-service-${index}`}
    >
      {/* Icon */}
      <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-16 h-16 text-[#D4AF37] mx-auto" />
      </div>
      
      {/* Title */}
      <h3 className="font-bold text-xl mb-4 text-[#1A3A52] group-hover:text-[#D4AF37] transition-colors duration-300">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {description}
      </p>
      
      {/* Learn More Button - appears on hover */}
      <button className="opacity-0 group-hover:opacity-100 transition-all duration-300 px-6 py-2 bg-[#D4AF37] text-white rounded-md font-medium hover:bg-[#C19B2B] transform translate-y-2 group-hover:translate-y-0">
        Learn More
      </button>
      
      {/* Top border accent */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-[#D4AF37] group-hover:w-full transition-all duration-500 rounded-t-xl"></div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#F5F1E8] to-white" id="services" data-testid="section-services">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1A3A52] mb-4" data-testid="text-services-headline">
            Our Premium Services
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Comprehensive support from planning to return, ensuring your pilgrimage is seamless and spiritually enriching
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}