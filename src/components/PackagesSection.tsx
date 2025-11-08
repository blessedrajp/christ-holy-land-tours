import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

import packageImage1 from '@/assets/generated_images/Jerusalem_Golden_Dome_sunset_24b3a719.png';
import packageImage2 from '@/assets/generated_images/Galilee_boat_close-up_0d73f1f2.png';
import packageImage3 from '@/assets/generated_images/Masada_sunrise_fortress_b35f9016.png';
import packageImage4 from '@/assets/generated_images/Jordan_River_group_tour_9325d56f.png';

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
    <section className="py-20 bg-gradient-to-b from-white to-[#F5F1E8]" id="packages">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1A3A52] mb-4">
            Tour Packages
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Carefully crafted journeys for every pilgrim's needs and budget
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-[#D4AF37]"
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-4 right-4 z-20 bg-[#D4AF37] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                  Most Popular
                </div>
              )}

              {/* Image Section */}
              <div className="relative h-52 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Price Badge */}
                <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-sm text-[#1A3A52] px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-xs text-gray-500 font-medium">Starting at</div>
                  <div className="text-2xl font-bold text-[#D4AF37]">{pkg.price}</div>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 left-4 z-20 bg-[#2C5F8D]/90 backdrop-blur-sm text-white px-3 py-1 rounded-md text-sm font-semibold">
                  {pkg.duration}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="font-serif font-bold text-xl text-[#1A3A52] mb-4 group-hover:text-[#D4AF37] transition-colors">
                  {pkg.title}
                </h3>
                
                {/* Inclusions List */}
                <ul className="space-y-2.5 mb-6">
                  {pkg.inclusions.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="leading-tight">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className="w-full bg-[#D4AF37] text-white py-3 rounded-lg font-semibold hover:bg-[#C19B2B] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg">
                  View Details
                </button>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] via-[#2C5F8D] to-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Can't find the perfect package?</p>
          <button className="px-8 py-3 bg-[#2C5F8D] text-white rounded-lg font-semibold hover:bg-[#1A3A52] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Create Custom Itinerary
          </button>
        </div>
      </div>
    </section>
  );
}
