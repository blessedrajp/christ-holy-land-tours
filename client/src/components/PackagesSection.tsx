import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

import packageImage1 from '@assets/generated_images/Jerusalem_Old_City_panorama_4d81569a.png';
import packageImage2 from '@assets/generated_images/Galilee_boat_close-up_0d73f1f2.png';
import packageImage3 from '@assets/generated_images/Masada_sunrise_fortress_b35f9016.png';
import packageImage4 from '@assets/generated_images/Jordan_River_group_tour_9325d56f.png';

const packages = [
  {
    image: packageImage1,
    title: '3-Day Holy Land Express',
    price: '$899',
    popular: false,
    inclusions: [
      'Airport transfers',
      '2 nights hotel (Jerusalem)',
      'Guided tours: Old City, Western Wall, Church of Holy Sepulchre',
      '2 breakfasts, 1 dinner',
    ],
  },
  {
    image: packageImage2,
    title: '7-Day Biblical Experience',
    price: '$1,899',
    popular: true,
    inclusions: [
      'All transport (private coach)',
      '6 nights accommodation',
      'Jerusalem, Bethlehem, Nazareth, Galilee, Jordan River',
      'Daily breakfast + 4 dinners',
      'Expert guide throughout',
    ],
  },
  {
    image: packageImage3,
    title: '10-Day Israel Pilgrimage Tour',
    price: '$2,799',
    popular: false,
    inclusions: [
      'Full country experience',
      '9 nights premium hotels',
      'All major biblical sites + Dead Sea, Masada, Tel Aviv',
      'Most meals included',
      'Small group (max 15 people)',
    ],
  },
  {
    image: packageImage4,
    title: 'Custom Group Tours',
    price: 'Request Quote',
    popular: false,
    inclusions: [
      'Flexible itinerary',
      'Perfect for churches, families (10+)',
      'Group discounts',
      'Dedicated coordinator',
      'Tailored spiritual experience',
    ],
  },
];

export default function PackagesSection() {
  return (
    <section className="py-24 bg-background" id="packages" data-testid="section-packages">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-packages-headline">
            Tour Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our carefully crafted itineraries or create your own spiritual journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-card-border"
              data-testid={`card-package-${index}`}
            >
              {pkg.popular && (
                <Badge
                  className="absolute top-4 right-4 z-20 bg-primary text-primary-foreground"
                  data-testid="badge-popular"
                >
                  Most Popular
                </Badge>
              )}

              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-secondary/80 z-10" />
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20 bg-primary/90 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-md font-bold">
                  From {pkg.price}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif font-bold text-xl mb-4">{pkg.title}</h3>
                <ul className="space-y-2 mb-6">
                  {pkg.inclusions.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full bg-secondary text-secondary-foreground hover-elevate active-elevate-2"
                  data-testid={`button-view-itinerary-${index}`}
                >
                  View Full Itinerary
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
