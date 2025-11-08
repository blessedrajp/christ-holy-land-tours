import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SiWhatsapp, SiFacebook, SiInstagram, SiYoutube } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { InsertContact } from '@shared/schema';

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    numberOfTravelers: '1',
    message: '',
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return await apiRequest('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: 'Inquiry Sent Successfully!',
        description: 'Thank you for your interest. Our team will contact you shortly.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        preferredDate: '',
        numberOfTravelers: '1',
        message: '',
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to send inquiry. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || null,
      preferredDate: formData.preferredDate || null,
      numberOfTravelers: parseInt(formData.numberOfTravelers),
      message: formData.message || null,
    });
  };

  return (
    <section className="py-24 bg-background" id="contact" data-testid="section-contact">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-contact-headline">
            Start Your Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch with us to plan your perfect Holy Land pilgrimage
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Smith"
                  data-testid="input-name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  data-testid="input-email"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                  data-testid="input-phone"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium mb-2">
                    Preferred Travel Date
                  </label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    data-testid="input-date"
                  />
                </div>

                <div>
                  <label htmlFor="travelers" className="block text-sm font-medium mb-2">
                    Number of Travelers
                  </label>
                  <Input
                    id="travelers"
                    type="number"
                    min="1"
                    value={formData.numberOfTravelers}
                    onChange={(e) => setFormData({ ...formData, numberOfTravelers: e.target.value })}
                    data-testid="input-travelers"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message / Special Requests
                </label>
                <Textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your ideal journey..."
                  data-testid="input-message"
                />
              </div>

              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-primary text-primary-foreground hover-elevate active-elevate-2"
                data-testid="button-send-inquiry"
              >
                {contactMutation.isPending ? 'Sending...' : 'Send Inquiry'}
              </Button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-4">
                <a
                  href="https://wa.me/972123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-[#25D366] text-white rounded-lg hover-elevate active-elevate-2 transition-all"
                  data-testid="link-whatsapp"
                >
                  <SiWhatsapp className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-sm">+972-123-456-789</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
                  <Phone className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-sm text-muted-foreground">+972-123-456-789</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
                  <Mail className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-sm text-muted-foreground">info@holylandtours.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-sm text-muted-foreground">Jerusalem, Israel</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="p-3 bg-card rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors hover-elevate active-elevate-2"
                  data-testid="link-facebook"
                >
                  <SiFacebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-card rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors hover-elevate active-elevate-2"
                  data-testid="link-instagram"
                >
                  <SiInstagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-card rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors hover-elevate active-elevate-2"
                  data-testid="link-youtube"
                >
                  <SiYoutube className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108388.22831642923!2d35.13265474863278!3d31.771959200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1502d7d634c1fc4b%3A0xd96f623e456ee1cb!2sJerusalem!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jerusalem Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
