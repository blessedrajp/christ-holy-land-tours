import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <a
        href="https://wa.me/972123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-lg animate-pulse-scale hover:scale-110 transition-transform"
        data-testid="button-whatsapp"
      >
        <SiWhatsapp className="w-7 h-7" />
      </a>

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:scale-110 transition-all hover-elevate active-elevate-2"
          data-testid="button-back-to-top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
}
