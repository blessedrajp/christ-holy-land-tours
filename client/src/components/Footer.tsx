import { MapPin, Phone, Mail } from 'lucide-react';
import { SiWhatsapp, SiFacebook, SiInstagram, SiYoutube, SiVisa, SiMastercard, SiPaypal } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground" data-testid="footer">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-lg">H</span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg leading-none">Holy Land Tours</h3>
                <p className="text-xs text-secondary-foreground/80">Journey to the Sacred</p>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-6">
              Making spiritual journeys accessible, comfortable, and truly unforgettable since 2009.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-secondary-foreground/10 rounded-lg hover:bg-primary transition-colors hover-elevate active-elevate-2"
                data-testid="link-footer-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-secondary-foreground/10 rounded-lg hover:bg-primary transition-colors hover-elevate active-elevate-2"
                data-testid="link-footer-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-secondary-foreground/10 rounded-lg hover:bg-primary transition-colors hover-elevate active-elevate-2"
                data-testid="link-footer-youtube"
              >
                <SiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              <a href="#home" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-home">
                Home
              </a>
              <a href="#about" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-about">
                About Us
              </a>
              <a href="#services" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-services">
                Our Services
              </a>
              <a href="#packages" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-packages">
                Tour Packages
              </a>
              <a href="#gallery" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-gallery">
                Recent Trips
              </a>
              <a href="#contact" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-contact">
                Contact Us
              </a>
              <a href="#" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-privacy">
                Privacy Policy
              </a>
              <a href="#" className="text-sm hover:text-primary transition-colors" data-testid="link-footer-terms">
                Terms & Conditions
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                <p>Jerusalem, Israel</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                <p>+972-123-456-789</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                <p>info@holylandtours.com</p>
              </div>
              <div className="flex items-start gap-3">
                <SiWhatsapp className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                <p>+972-123-456-789</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary-foreground/80">
            © 2024 Holy Land Tours. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <SiVisa className="w-10 h-6 text-secondary-foreground/60" />
            <SiMastercard className="w-10 h-6 text-secondary-foreground/60" />
            <SiPaypal className="w-10 h-6 text-secondary-foreground/60" />
          </div>
          <p className="text-sm text-secondary-foreground/80">
            Made with ❤️ for pilgrims worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
