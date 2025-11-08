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
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative h-64 perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      data-testid={`card-service-${index}`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute w-full h-full backface-hidden bg-card rounded-lg p-8 text-center shadow-md border border-card-border hover-elevate"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <Icon className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="font-serif font-bold text-xl mb-3">{title}</h3>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>

        <div
          className="absolute w-full h-full backface-hidden bg-primary rounded-lg p-8 flex flex-col items-center justify-center shadow-md rotate-y-180"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <Icon className="w-16 h-16 text-primary-foreground mb-4" />
          <h3 className="font-serif font-bold text-xl text-primary-foreground mb-4">{title}</h3>
          <button className="px-6 py-2 bg-primary-foreground text-primary rounded-md hover-elevate active-elevate-2 font-medium">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-24 bg-muted/30" id="services" data-testid="section-services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-services-headline">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive support from planning to return, ensuring your pilgrimage is seamless and spiritually enriching
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
}
