# Overview

This is a full-stack TypeScript application featuring a personal portfolio website for Alex Chen, a Product Director specializing in AI and Web3 technologies. The application uses a modern React frontend with shadcn/ui components and an Express.js backend, structured as a monorepo with shared types and database schema.

The portfolio showcases Alex's professional experience, skills, projects, and contact information through a responsive, single-page application with smooth scrolling navigation and modern UI components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for client-side routing
- **Component Structure**: Modular section-based components (hero, experience, skills, projects, etc.)

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Server**: Custom Vite integration for hot module replacement
- **Storage Layer**: Abstract storage interface with in-memory implementation
- **API Structure**: RESTful API routes with /api prefix
- **Middleware**: Request logging, JSON parsing, and error handling

## Database and Schema
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Migrations**: Drizzle Kit for schema migrations
- **Current Schema**: User table with id, username, and password fields

## Build and Development
- **Monorepo Structure**: Separate client and server directories with shared types
- **Development**: Concurrent client and server development with HMR
- **Production Build**: Vite builds client, esbuild bundles server
- **Path Aliases**: Configured for clean imports (@, @shared, @assets)

## Authentication and Security
- **Session Management**: Configured for connect-pg-simple session store
- **Password Handling**: Basic user authentication structure in place
- **CORS**: Development-friendly configuration

# External Dependencies

## UI and Styling
- **shadcn/ui**: Complete component library with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for UI components
- **Google Fonts**: Inter font family for typography

## Database and ORM
- **Neon Database**: Serverless PostgreSQL database
- **Drizzle ORM**: Type-safe database toolkit
- **Drizzle Kit**: Schema management and migrations

## Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking
- **ESBuild**: Server bundling for production
- **Replit Integration**: Runtime error overlay and cartographer plugins

## Third-party Services
- **Unsplash**: Stock photography for profile images
- **React Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing library

## Form and Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation library
- **Hookform Resolvers**: Integration between React Hook Form and Zod