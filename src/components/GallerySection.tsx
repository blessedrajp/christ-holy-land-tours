import { useState } from 'react';
import { X } from 'lucide-react';

import img1 from '@/assets/generated_images/Western_Wall_plaza_95d29761.png';
import img2 from '@/assets/generated_images/Holy_Sepulchre_interior_3eebbd11.png';
import img3 from '@/assets/generated_images/Nazareth_church_landscape_41442083.png';
import img4 from '@/assets/generated_images/Mount_of_Olives_view_4811ab98.png';
import img5 from '@/assets/generated_images/Dead_Sea_salt_formations_7a19e6b8.png';
import img6 from '@/assets/generated_images/Capernaum_synagogue_ruins_81ce9858.png';
import img7 from '@/assets/generated_images/Bethlehem_cityscape_overview_45a1d6da.png';
import img8 from '@/assets/generated_images/Jerusalem_Golden_Dome_sunset_24b3a719.png';

const galleryImages = [
  { src: img1, location: 'Western Wall Plaza', category: 'Jerusalem', date: 'March 2024' },
  { src: img2, location: 'Holy Sepulchre Interior', category: 'Jerusalem', date: 'February 2024' },
  { src: img3, location: 'Church of Annunciation', category: 'Galilee', date: 'March 2024' },
  { src: img4, location: 'Mount of Olives View', category: 'Jerusalem', date: 'January 2024' },
  { src: img5, location: 'Dead Sea Salt Formations', category: 'Dead Sea', date: 'April 2024' },
  { src: img6, location: 'Capernaum Synagogue', category: 'Galilee', date: 'February 2024' },
  { src: img7, location: 'Bethlehem Cityscape', category: 'Group Tours', date: 'March 2024' },
  { src: img8, location: 'Jerusalem Golden Dome', category: 'Jerusalem', date: 'April 2024' },
];

const categories = ['All', 'Jerusalem', 'Galilee', 'Dead Sea', 'Group Tours'];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const filteredImages =
    selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <section className="py-24 bg-muted/30" id="gallery" data-testid="section-gallery">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-gallery-headline">
            Recent Trips
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Moments captured from our recent pilgrimages to the Holy Land
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground hover-elevate active-elevate-2'
                }`}
                data-testid={`button-filter-${category.toLowerCase().replace(' ', '-')}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer"
              onClick={() => setLightboxImage(index)}
              data-testid={`img-gallery-${index}`}
            >
              <img
                src={image.src}
                alt={image.location}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white">
                  <p className="font-semibold">{image.location}</p>
                  <p className="text-sm">{image.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          data-testid="lightbox"
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
            onClick={() => setLightboxImage(null)}
            data-testid="button-close-lightbox"
          >
            <X size={32} />
          </button>
          <img
            src={filteredImages[lightboxImage].src}
            alt={filteredImages[lightboxImage].location}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
