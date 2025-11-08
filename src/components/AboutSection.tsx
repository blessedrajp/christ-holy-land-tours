import { useEffect, useRef, useState } from 'react';
import { Calendar, Heart, BadgeCheck, Headphones } from 'lucide-react';

import aboutImage from '@/assets/generated_images/Tourist_group_Western_Wall_8cd1e121.png';

interface StatCounterProps {
  end: number;
  suffix: string;
  duration?: number;
}

function StatCounter({ end, suffix, duration = 2000 }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-primary">
      {count}
      {suffix}
    </div>
  );
}

export default function AboutSection() {
  return (
    <section className="py-24 bg-background" id="about" data-testid="section-about">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <img
              src={aboutImage}
              alt="Group of travelers at Western Wall"
              className="rounded-lg shadow-lg w-full hover-elevate transition-transform duration-300"
              data-testid="img-about"
            />
          </div>

          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-about-headline">
              Your Trusted Guide to the Holy Land
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                For over 15 years, we've been making spiritual journeys accessible, comfortable, and
                truly unforgettable. Our deep-rooted passion for the Holy Land combined with our
                commitment to exceptional service has helped thousands of pilgrims experience the
                journey of a lifetime.
              </p>
              <p>
                We believe every visitor to the Holy Land deserves more than just a tour—they
                deserve a transformative experience. From the ancient streets of Jerusalem to the
                peaceful shores of Galilee, we handle every detail with care and respect.
              </p>
              <p>
                Our values of safety, authenticity, cultural respect, and comfort guide everything
                we do. When you travel with us, you're not just a tourist—you're family.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 rounded-lg bg-card hover-elevate" data-testid="stat-experience">
            <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
            <StatCounter end={15} suffix="+" />
            <p className="text-muted-foreground mt-2 font-medium">Years Experience</p>
          </div>

          <div className="text-center p-6 rounded-lg bg-card hover-elevate" data-testid="stat-pilgrims">
            <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
            <StatCounter end={5000} suffix="+" />
            <p className="text-muted-foreground mt-2 font-medium">Happy Pilgrims</p>
          </div>

          <div className="text-center p-6 rounded-lg bg-card hover-elevate" data-testid="stat-guides">
            <BadgeCheck className="w-12 h-12 text-primary mx-auto mb-4" />
            <StatCounter end={50} suffix="+" />
            <p className="text-muted-foreground mt-2 font-medium">Licensed Expert Guides</p>
          </div>

          <div className="text-center p-6 rounded-lg bg-card hover-elevate" data-testid="stat-support">
            <Headphones className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl md:text-5xl font-bold text-primary">24/7</div>
            <p className="text-muted-foreground mt-2 font-medium">Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
