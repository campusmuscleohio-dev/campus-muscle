# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (uses Turbopack for fast builds)
- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint`
- **Generate and Push schema to database**: `npx prisma generate`
- **Open Prisma Studio**: `npx prisma studio`

## Project Overview

This is a URL Shortener application built with Next.js 15 and modern web development patterns. The application allows users to create shortened URLs and track their usage.

### Pre-configured Authentication
- NextAuth.js v5 (beta) with Google OAuth provider ready to use
- Configuration in `auth.ts` exports handlers, signIn, signOut, and auth functions
- API routes in `app/api/auth/[...nextauth]/route.ts` handle OAuth flow
- Requires `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` environment variables
- Authentication state handling already implemented in main page

### Technical Foundation
- **App Router**: Next.js 13+ app directory structure for file-based routing
- **Server Actions**: "use server" pattern for backend functionality
- **Styling**: TailwindCSS v4 with responsive design utilities
- **TypeScript**: Full type safety throughout the application
- **Modern React**: React 19 with latest patterns and features

### Key Technologies Stack
- Next.js 15.4.4 with App router and Turbopack
- React 19.1.0
- TypeScript 5
- TailwindCSS 4
- NextAuth.js 5.0.0-beta.29
- Prisma 6.2.0 with PostgreSQL
- Framer Motion for animations
- Lucide React for icons
- Class Variance Authority (CVA) for component variants
- ESLint 9 for code quality

### Design System & Theme
- **Modern glassmorphism design** with gradient backgrounds and backdrop blur effects
- **Color palette**: Purple/pink gradients as primary, blue/cyan as secondary, green/emerald as accent
- **Theme configuration** available in `lib/theme.ts` with:
  - Consistent color scales (50-900 shades)
  - Pre-defined gradients for backgrounds and text
  - Glassmorphism effect utilities
  - Animation variants for Framer Motion
- **Utility functions** in `lib/utils.ts` for:
  - `cn()` function for conditional class merging
  - Common animation variants (fadeInUp, fadeInLeft, fadeInRight, staggerChildren)

### Database & Prisma
- **Schema location**: `schema.prisma` in project root
- **Prisma client**: Configured in `lib/prisma.ts` with global instance for development
- **Current model**: People table with id, email, firstName, lastName, createdAt, updatedAt
- **Database**: PostgreSQL with UUID primary keys
- **Environment**: Configure DATABASE_URL in `.env` file

### Development Guidance
- Components should be placed in the `components/` directory
- Use TypeScript for all new files
- Follow existing patterns for server actions and authentication
- Use the theme configuration from `lib/theme.ts` for consistent colors and effects
- Leverage Framer Motion for smooth animations using predefined variants
- Use `cn()` utility for conditional styling
- TailwindCSS classes are preferred, especially glassmorphism patterns
- API routes go in `app/api/` following App Router conventions
- Use Lucide React icons for consistent iconography
- Import Prisma client from `prisma.ts` for database operations - prisma client name is db
- Follow standard react convention and make the front end components modular. The majority of the styling for each page should be done in a component, not on the page route itself.
