# Raymond E. Favors Portfolio Website - Replit Development Guide

## Overview

This is a modern, AI-powered portfolio website for Raymond E. Favors ("The Geektrepreneur"), built as a full-stack application using React, TypeScript, Express, and PostgreSQL. The project follows a monorepo structure with separate client and server directories, featuring a futuristic dark theme with neon accents and smooth animations.

## User Preferences

Preferred communication style: Simple, everyday language.

Contact Information:
- Email: raymond@thegeektrepreneur.com
- Phone: 866-358-3662
- SMS notifications: 806-548-5361

Social Media:
- LinkedIn: https://www.linkedin.com/in/raymond-favors-81b77580/
- Facebook: https://www.facebook.com/profile.php?id=61574957735101
- Instagram: https://www.instagram.com/thegeektrepreneur/
- X (Twitter): https://x.com/Koollbreezze

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth transitions and interactions
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ESM modules)
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for server bundling

### Database Architecture
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (configured for Neon Database)
- **Schema Management**: Drizzle Kit for migrations
- **Storage Layer**: Abstracted storage interface with in-memory fallback

## Key Components

### Frontend Structure
- **Single Page Application**: All content sections on one scrollable page
- **Component-based**: Modular sections (Hero, About, Services, Ecosystem, etc.)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Dark Theme**: Futuristic aesthetic with neon cyan, purple, and electric blue accents
- **Smooth Navigation**: Scroll-to-section functionality with animated navigation

### UI Components
- **shadcn/ui**: Complete component library for consistent design
- **Custom Styling**: Extended Tailwind config with custom color variables
- **Font Integration**: Google Fonts (Inter and Space Grotesk)
- **Icons**: Font Awesome for iconography

### Backend Structure
- **Express Server**: RESTful API architecture with middleware setup
- **Route Registration**: Centralized route management system
- **Error Handling**: Global error middleware with proper status codes
- **Development Tools**: Request logging and performance monitoring

## Data Flow

### Client-Server Communication
1. **API Requests**: Centralized fetch wrapper with error handling
2. **Query Management**: TanStack Query for caching and state synchronization
3. **Authentication**: Session-based auth with connect-pg-simple (configured but not implemented)
4. **Error Boundaries**: Comprehensive error handling throughout the stack

### Database Operations
1. **Schema Definition**: Type-safe schema using Drizzle ORM
2. **Storage Interface**: Abstract storage layer for CRUD operations
3. **Memory Fallback**: In-memory storage for development/testing
4. **Migration System**: Drizzle Kit for database schema management

## External Dependencies

### Development Tools
- **Vite Plugins**: React support, runtime error overlay, Replit cartographer
- **Development Server**: Hot module replacement with proxy setup
- **TypeScript**: Strict type checking with path mapping

### Production Dependencies
- **UI Libraries**: Radix UI primitives with custom styling
- **Animation**: Framer Motion for advanced animations
- **Form Handling**: React Hook Form with Zod validation
- **Utilities**: Class variance authority, clsx, date-fns

### Database Integration
- **Neon Database**: Serverless PostgreSQL with connection pooling
- **Session Storage**: PostgreSQL-backed session management
- **Type Safety**: Full TypeScript integration with Drizzle

## Deployment Strategy

### Build Process
1. **Client Build**: Vite builds React app to `dist/public`
2. **Server Build**: esbuild bundles Express server to `dist/index.js`
3. **Asset Handling**: Static file serving in production

### Environment Configuration
- **Development**: Concurrent client/server with HMR
- **Production**: Single Node.js process serving both API and static files
- **Database**: Environment-based connection string configuration

### Hosting Requirements
- **Node.js**: ESM module support required
- **PostgreSQL**: Database connection for production
- **Static Assets**: Served from Express in production mode

### Performance Optimizations
- **Code Splitting**: Vite handles automatic code splitting
- **Asset Optimization**: Built-in Vite optimizations for images and fonts
- **Database Queries**: Drizzle ORM with prepared statements
- **Caching**: React Query handles client-side caching

## Key Features

### Portfolio Sections
- **Hero**: Full-screen introduction with animated background
- **About**: Personal branding with statistics and achievements (with real social media links)
- **Services**: AI business consulting offerings with detailed descriptions
- **Brand Ecosystem**: Showcase of related business ventures
- **Testimonials**: Client success stories with social proof
- **Portfolio**: Project showcase with filtering capabilities
- **Booking**: Advanced consultation scheduling with Google Calendar integration and SMS notifications

### Technical Features
- **Responsive Design**: Mobile-optimized across all devices
- **SEO Ready**: Meta tags and semantic HTML structure
- **Accessibility**: ARIA labels and keyboard navigation support
- **Performance**: Lazy loading and optimized asset delivery
- **Type Safety**: End-to-end TypeScript coverage

### Recent Changes (July 21, 2024)
- **Booking System**: Implemented comprehensive consultation booking system
  - Custom booking form with date/time selection
  - Google Calendar integration (requires API credentials)
  - SMS notification system to 806-548-5361 (requires Twilio setup)
  - Backend API endpoints for booking management
  - Real-time booking storage and validation
- **Contact Information**: Updated all contact details
  - Email: raymond@thegeektrepreneur.com
  - Phone: 866-358-3662
- **Social Media Integration**: Added real social media links
  - LinkedIn, Facebook, Instagram, X (Twitter) profiles connected
  - Links open in new tabs with proper security attributes