# Holy Land Tours Website

## Overview

This is a premium, spiritually-inspired website for a Holy Land Tour & Israel Trip Planning Company. The application is built as a full-stack web platform featuring a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration. The website showcases tour packages, manages customer inquiries, and provides an engaging user experience with scroll-triggered animations, hero sliders, and responsive design optimized for spiritual tourism.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (single-page application)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component composition pattern with separate presentational components for each major section (Hero, About, Services, Packages, Gallery, Testimonials, Contact, Footer)

**State Management**
- TanStack Query (React Query) for server state management and API data fetching
- Local React state (useState, useEffect) for UI interactions and animations
- Form state managed through controlled components

**Design System**
- Custom color palette inspired by Holy Land themes (Sacred Gold, Jerusalem Stone, Holy Blue, etc.)
- Typography using Cinzel (serif headings), Inter (body text), and Great Vibes (accent font)
- Consistent spacing system using Tailwind units
- Border radius of 12-16px for modern softness
- Scroll-triggered animations and hover effects for enhanced interactivity

### Backend Architecture

**Server Framework**
- Express.js REST API with TypeScript
- HTTP server created using Node's native `http` module
- Middleware for JSON parsing and request logging

**API Structure**
- RESTful endpoints for contact form submissions (`POST /api/contacts`, `GET /api/contacts`)
- Centralized route registration in `server/routes.ts`
- Storage abstraction layer (`IStorage` interface) for database operations

**Development Environment**
- Vite middleware integration for development with HMR
- Separate production build process using esbuild for server bundling
- Environment-based configuration (NODE_ENV)

### Data Storage

**Database**
- PostgreSQL as the primary database
- Neon serverless PostgreSQL driver (`@neondatabase/serverless`) for edge-compatible database connections
- WebSocket support for connection pooling

**ORM & Schema Management**
- Drizzle ORM for type-safe database queries and schema definition
- Schema defined in `shared/schema.ts` with a single `contacts` table
- Drizzle Kit for database migrations (output to `./migrations` directory)
- Zod integration via `drizzle-zod` for runtime validation of insert operations

**Data Model**
- Contacts table: stores customer inquiries with fields for name, email, phone, preferred date, number of travelers, message, and timestamp
- Insert schema validation using Zod for form submissions

### External Dependencies

**Third-Party UI Libraries**
- Radix UI primitives (accordion, dialog, dropdown, popover, toast, etc.) for accessible component foundations
- Embla Carousel for hero image slider functionality
- cmdk for command palette components
- react-icons (specifically Simple Icons) for social media and payment icons
- Lucide React for consistent iconography

**Utilities & Helpers**
- class-variance-authority (CVA) for component variant management
- clsx and tailwind-merge for conditional className composition
- date-fns for date formatting and manipulation
- React Hook Form with Zod resolvers for form validation

**Development Tools**
- Replit-specific plugins for development environment integration (cartographer, dev banner, runtime error modal)
- TypeScript for type checking across the entire codebase
- PostCSS with Tailwind CSS and Autoprefixer

**Asset Management**
- Generated images stored in `attached_assets/generated_images/` directory
- Images imported as modules in components for optimized bundling
- Custom Vite alias (`@assets`) for simplified asset imports

**Session & Storage**
- connect-pg-simple for PostgreSQL-backed session storage (dependency present, suggesting future session management implementation)