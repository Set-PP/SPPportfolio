# Project Overview

## Overview

This is a full-stack web application built with React and Express.js, featuring a portfolio website for an architectural designer named Set P. The application showcases architectural design services, portfolio projects, and professional information through a modern, responsive interface. The frontend is built with React and shadcn/ui components, while the backend uses Express.js with Drizzle ORM for database operations.

## User Preferences

Preferred communication style: Simple, everyday language.
Content editing: User wants easy editing capabilities for all text and images.

## Recent Changes

### Portfolio Complete with Real Projects (August 14, 2025)
- **Complete Portfolio Update**: All 6 portfolio projects now feature Set Paing Phyo's actual architectural work
- **Diverse Project Range**: Showcases residential exteriors, interior design, and commercial architecture
- **Professional Branding**: Profile photo, contact information, and social media links updated with real details
- **Content Accuracy**: All personal information, skills, and project descriptions reflect actual expertise
- **Image Assets**: Professional 3D renderings and architectural visualizations replace stock photos
- **Hero Section**: Updated background with modern architectural theme to match professional aesthetic

### Content Management System (August 14, 2025)
- **Configuration-Based Content**: Implemented centralized content management through `client/src/config/profile.ts`
- **Easy Editing**: All text, images, and portfolio content can now be modified in one file
- **Auto-reload**: Website updates automatically when configuration changes are saved
- **Documentation**: Created `EDITING_GUIDE.md` with simple instructions for content updates
- **Profile Photo Management**: Supports both web URLs and local asset imports for profile images
- **Portfolio Flexibility**: Easy addition/modification of portfolio projects, skills, and employment history

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for consistent theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Animations**: Framer Motion for smooth animations and transitions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API development
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Storage**: In-memory storage with interface for easy migration to persistent storage
- **Development**: Hot module replacement and error handling for development experience

### Data Storage Solutions
- **Primary Database**: PostgreSQL configured via Drizzle ORM with type-safe schema definitions
- **ORM**: Drizzle ORM with Zod integration for runtime validation and type inference
- **Migration System**: Drizzle Kit for database schema migrations and management
- **Development Storage**: In-memory storage implementation with interface-based design for easy switching

### Authentication and Authorization
- **Current State**: Basic user schema defined with username/password fields
- **Storage Interface**: Designed for user CRUD operations with extensible interface pattern
- **Session Management**: Prepared infrastructure using connect-pg-simple for PostgreSQL session storage

### Project Structure
- **Monorepo Design**: Shared schema and types between client and server
- **Client Directory**: Contains React application with organized component structure
- **Server Directory**: Express.js API with modular route and storage architecture
- **Shared Directory**: Common TypeScript definitions and database schema

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database with @neondatabase/serverless driver
- **Connection**: Configured via DATABASE_URL environment variable

### UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **shadcn/ui**: Pre-built component library built on Radix UI with consistent design system
- **Lucide React**: Icon library for consistent iconography throughout the application

### Development and Build Tools
- **Vite**: Modern build tool with hot module replacement and optimized bundling
- **TypeScript**: Static type checking across the entire application
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **PostCSS**: CSS processing with autoprefixer for browser compatibility

### Animation and Interaction
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Embla Carousel**: Lightweight carousel component for portfolio showcase

### Form Handling and Validation
- **React Hook Form**: Performant form library with built-in validation
- **Hookform Resolvers**: Integration layer for external validation libraries
- **Zod**: Runtime type validation integrated with Drizzle ORM schemas

### Development Environment
- **Replit Integration**: Custom plugins for development environment integration
- **Runtime Error Handling**: Development-time error overlay for debugging
- **Source Maps**: Configured for accurate debugging and error reporting