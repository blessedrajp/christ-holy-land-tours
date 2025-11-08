# Holy Land Tours Website - Design Guidelines

## Design Philosophy
Premium, spiritually-inspired design that evokes trust, adventure, and reverence while maintaining modern web excellence.

## Color Palette
**Primary Colors:**
- Sacred Gold: `#D4AF37` (CTAs, accents, borders, highlights)
- Jerusalem Stone: `#F5F1E8` (backgrounds, card backgrounds)
- Holy Blue: `#2C5F8D` (headers, primary buttons)
- Bethlehem Beige: `#E8DCC4` (secondary backgrounds)

**Accent Colors:**
- Olive Branch Green: `#8B9D83` (success states)
- Desert Sand: `#C9B898` (gradients, overlays)
- Pure White: `#FFFFFF` (text areas, clean sections)
- Deep Navy: `#1A3A52` (footer, dark sections)
- Sunset Orange: `#D4874D` (hover states)

## Typography
- **Headings:** Cinzel or Playfair Display (elegant, classical serif)
- **Body Text:** Inter or Lato (modern, highly readable sans-serif)
- **Accent Font:** Great Vibes or Alex Brush (spiritual quotes only)
- **Sizing:** Use `clamp()` for fluid responsive typography

## Spacing System
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24, 32** for consistent spacing throughout.

## Visual Style
- Generous whitespace with spacious layouts
- Border radius: **12-16px** for modern softness
- Soft shadows for depth and elevation
- Subtle geometric Islamic/Christian art motifs as background patterns
- Image overlays: gradient masks (dark to transparent) for text readability

## Animations & Interactions
**Scroll-Triggered Animations:**
- Fade-in + slide-up with stagger effects on sections
- Number counters animate when scrolling into view

**Hover Effects:**
- Cards: Lift **8px** with enhanced shadow
- Images: Gentle zoom (scale 1.1) with overlay fade
- Buttons: Smooth color transitions + scale(1.05)

**Hero Section:**
- Ken Burns effect (slow zoom + pan) on background images
- Auto-advance slider (5-7 seconds per slide)

**Special Animations:**
- Service cards: Flip animation on hover
- Package cards: Gradient border glow on hover
- Floating animation on WhatsApp and CTA buttons

## Navigation
**Sticky navbar** (80px height, reduces to 60px on scroll):
- Logo left-aligned with golden accent
- Menu items: Home | About | Services | Packages | Recent Trips | Testimonials | Contact
- CTA button: "Plan Your Journey" (gold background)
- Transparent initially, becomes white/frosted glass on scroll
- Mobile: Full-screen hamburger menu with animated X toggle

## Hero Section
**Full viewport height slider** with 5 rotating Holy Land images:
1. Jerusalem's Golden Dome at sunset
2. Sea of Galilee with boat at sunrise
3. Bethlehem's Church of Nativity
4. Jordan River baptism site
5. Dead Sea landscape panorama

**Content:**
- Headline: "Experience the Holy Land Like Never Before" (large, bold, gold-accented)
- Subheadline: "Your Spiritual Journey to Jerusalem, Bethlehem & Beyond Begins Here"
- Primary CTA: "Book Your Holy Land Trip" (gold background with blurred backdrop)
- Secondary CTA: "Explore Our Packages" (outline button with blurred backdrop)
- Gradient overlay: `linear-gradient(rgba(26, 58, 82, 0.3), rgba(44, 95, 141, 0.5))`
- Animated scroll indicator at bottom

## About Section
**Two-column layout** (image left, content right):
- High-quality group photo at Western Wall
- Headline: "Your Trusted Guide to the Holy Land"
- Company story (2-3 paragraphs)
- **4-column stats grid** with animated counters:
  - 15+ Years Experience (calendar icon)
  - 5000+ Happy Pilgrims (heart icon)
  - Licensed Expert Guides (badge icon)
  - 24/7 Support (headset icon)

## Services Section
**6 service cards** (3 columns desktop, 2 tablet, 1 mobile):
1. Worldwide Pickup Service
2. Airport VIP Assistance
3. Premium Hotel Bookings
4. Expert Guided Tours
5. 24/7 Customer Support
6. Customizable Itineraries

**Card design:** White background, gold icon (60px) at top, flip animation revealing "Learn More" on back.

## Packages Section
**4 prominent package cards:**
1. 3-Day Holy Land Express - $899
2. 7-Day Biblical Experience - $1,899 (with "Most Popular" ribbon)
3. 10-Day Israel Pilgrimage - $2,799
4. Custom Group Tours - Request Quote

**Card features:** 16:9 hero image with zoom on hover, price badge top-right, gradient overlay, lift effect with glowing gold border.

## Recent Trips Gallery
**Masonry grid** (4 columns) with 12-16 photos:
- Filter buttons: All | Jerusalem | Galilee | Dead Sea | Group Tours
- Lightbox modal for enlarged view
- Overlay info on hover (date, location)
- Smooth fade/scale transitions

## Testimonials
**Carousel slider** (3 visible desktop, auto-rotate):
- 5-star gold ratings
- Traveler circular photo (80px)
- Quote text (italic)
- Name, location, tour details
- Light beige section background, white card backgrounds

## Contact Section
**Split layout** (form left, info right):
- Validated form: name, email, phone (country dropdown), travel date picker, number of travelers, message
- Contact info with clickable WhatsApp button
- Embedded Google Maps (Jerusalem centered)
- Social media icons (gold on hover)

## Footer
**3-column layout** on dark navy background (#1A3A52):
- Column 1: Logo, tagline, social icons
- Column 2: Quick links (two columns)
- Column 3: Contact information with icons
- Bottom bar: Copyright, payment icons

## Floating Elements
- **WhatsApp button:** Fixed bottom-right, pulsing green circular button
- **Back to top:** Appears after 500px scroll, smooth animation
- **Mobile Book Now:** Fixed bottom-center with slide-in animation

## Images
**Hero Section:** Large rotating slider with 5 images (Jerusalem Golden Dome, Sea of Galilee, Church of Nativity, Jordan River, Dead Sea)

**Other Sections:**
- About: Group photo at Western Wall
- Packages: Jerusalem panorama, Sea of Galilee boat, Masada sunrise, Jordan River group photo
- Gallery: 12-16 recent trip photos across holy sites
- Testimonials: Circular traveler photos

All images use gradient overlays for text readability and subtle zoom effects on hover.