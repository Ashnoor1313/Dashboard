# Overview

This is a marketing analytics dashboard application called "ADmyBRAND Insights" built with a full-stack TypeScript architecture. The application provides real-time marketing performance monitoring, campaign management, and data visualization capabilities. It features a modern React frontend with shadcn/ui components, an Express.js backend, and uses Drizzle ORM for database operations with PostgreSQL.

## Recent Updates (January 2025)
- ✅ Implemented comprehensive Data Management features with export hub for CSV/PDF/Excel formats
- ✅ Added Team Collaboration system with real-time discussions and member management
- ✅ Created advanced Theme Customization with dark/light mode, color themes, and accessibility options
- ✅ Built Global Search functionality for finding metrics, charts, and insights instantly
- ✅ Optimized for Vercel deployment with production-ready configuration
- ✅ Enhanced glassmorphism design with customizable transparency effects

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side is built using **React 18** with **TypeScript** and follows a component-based architecture:

- **UI Framework**: Uses shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS custom properties for theming, supporting both light and dark modes
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Organized into layout components (Header, Sidebar), dashboard components (MetricsGrid, ChartsSection, RealTimeStats), and reusable UI components

## Backend Architecture

The server-side uses **Express.js** with TypeScript in ESM format:

- **Framework**: Express.js with middleware for JSON parsing, logging, and error handling
- **Development Setup**: Custom Vite integration for development mode with HMR support
- **Storage Layer**: Abstracted storage interface (IStorage) with in-memory implementation for development
- **API Structure**: RESTful API design with /api prefix for all endpoints
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

## Data Architecture

**Database Schema** (PostgreSQL with Drizzle ORM):
- **Users Table**: Authentication and user management (id, username, password)
- **Campaigns Table**: Marketing campaign data (id, name, platform, status, budget, spent, conversions, CTR, timestamps)
- **Metrics Table**: Analytics metrics (id, date, revenue, users, conversions, growth_rate)

**Data Validation**: Uses Zod schemas integrated with Drizzle for runtime type safety and validation

## Development Architecture

- **Monorepo Structure**: Client, server, and shared code in separate directories
- **TypeScript Configuration**: Strict mode enabled with path mapping for clean imports
- **Shared Types**: Common schemas and types in shared directory accessible to both client and server
- **Build Process**: Separate build steps for client (Vite) and server (esbuild) with production bundling

## Styling and Theming

- **Design System**: shadcn/ui "new-york" style with neutral base colors
- **Theme Support**: Light/dark mode with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Variants**: Class Variance Authority (CVA) for component styling variants

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

## UI and Styling Dependencies
- **@radix-ui/***: Complete set of accessible UI primitives (dialogs, dropdowns, tooltips, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant styling utility
- **clsx**: Conditional CSS class utility

## Data and State Management
- **@tanstack/react-query**: Server state management and caching
- **@hookform/resolvers**: Form validation resolvers
- **react-hook-form**: Form state management
- **zod**: Runtime type validation

## Visualization and Charts
- **recharts**: React charting library for data visualization
- **embla-carousel-react**: Carousel component for content display

## Development and Build Tools
- **vite**: Frontend build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **esbuild**: JavaScript bundler for server-side code
- **tsx**: TypeScript execution for development

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **jspdf**: PDF generation for reports
- **papaparse**: CSV parsing and generation
- **cmdk**: Command palette component

## Replit-Specific Dependencies
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment

# Deployment Configuration

## Vercel Deployment
The application is configured for seamless Vercel deployment with the following files:
- `vercel.json`: Deployment configuration for static hosting
- `.vercelignore`: Files excluded from deployment
- `README.md`: Comprehensive documentation
- Production build optimizations with code splitting

## Build Process
- **Client Build**: `vite build` - Creates optimized static assets
- **Server Build**: `esbuild` - Bundles server code for production
- **Assets**: Optimized for CDN delivery with gzip compression
- **Code Splitting**: Vendor, UI, charts, and utilities separated for better caching

## Performance Optimizations
- Bundle size optimization with manual chunks
- Tree shaking for unused code elimination
- CSS optimization with Tailwind purging
- Image optimization and lazy loading ready