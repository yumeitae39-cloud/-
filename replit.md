# AI School Scheduling System

## Overview

This is an AI-powered school scheduling system designed to automate class timetabling for educational institutions. The application uses OpenAI's GPT models to intelligently generate course schedules while optimizing for teacher preferences, fairness, and operational efficiency. The system provides comprehensive management tools for teachers, courses, schedules, and analytics to help administrators make data-driven scheduling decisions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool for fast development experience and optimized production builds
- Wouter for lightweight client-side routing

**UI & Styling**
- Tailwind CSS for utility-first styling
- shadcn/ui component library (New York style variant) for consistent, accessible UI components
- Custom design system following Material Design patterns for data-dense educational applications
- CSS variables for theme customization with light/dark mode support
- System fonts (Noto Sans SC for Chinese, Inter for English) for optimal readability

**State Management**
- TanStack Query (React Query) for server state management, caching, and automatic refetching
- React hooks for local component state

**Key Design Decisions**
- Component-based architecture using shadcn/ui promotes consistency and maintainability
- TypeScript path aliases (@/, @shared/, @assets/) simplify imports and improve code organization
- Separation of concerns with dedicated pages for different functionality (teachers, courses, schedules, analytics)

### Backend Architecture

**Runtime & Framework**
- Node.js with Express.js for RESTful API server
- TypeScript throughout for end-to-end type safety
- Separate development and production entry points (index-dev.ts, index-prod.ts)

**API Design**
- RESTful endpoints following conventional HTTP methods (GET, POST, PATCH, DELETE)
- Session-based authentication with role-based access control
- Structured error handling with appropriate HTTP status codes

**Authentication & Authorization**
- Passport.js with local strategy for username/password authentication
- Express-session with PostgreSQL session store (connect-pg-simple)
- Scrypt-based password hashing with salt for security
- Role-based access: admin users have full CRUD access, teacher users have limited access
- Session cookies with 7-day expiration

**Key Design Decisions**
- Middleware pattern for authentication checks (requireAuth, requireAdmin)
- Raw body capture for webhook verification capabilities
- Trust proxy configuration for deployment behind reverse proxies

### Database & ORM

**Database**
- PostgreSQL as the primary relational database
- Neon serverless PostgreSQL adapter for scalable cloud deployment
- WebSocket support for real-time database connections

**ORM & Schema Management**
- Drizzle ORM for type-safe database operations
- Drizzle Kit for schema migrations
- Zod integration (drizzle-zod) for runtime validation

**Data Models**
- **Users**: Authentication with username, password (hashed), role (admin/teacher), and optional teacher linkage
- **Teachers**: Profile with name, subject, email, grade, and JSON preferences (preferred days/periods, max periods per day)
- **Courses**: Subject courses with name, subject, grade, class number, periods per week, and teacher assignment
- **Schedules**: Time slot allocations mapping courses to specific days (Monday-Friday) and periods (1-8)
- **Conflicts**: Detected scheduling conflicts with resolution status tracking
- **Analytics**: Per-teacher metrics including satisfaction scores, fairness scores, and preference match rates

**Key Design Decisions**
- JSONB fields for flexible teacher preferences without schema changes
- Auto-incrementing identity columns for primary keys
- Foreign key relationships maintain referential integrity
- Timestamps track record creation for audit trails

### AI Scheduling Engine

**AI Provider Integration**
- OpenAI GPT models for intelligent schedule optimization
- Optional integration (gracefully handles missing API key)
- Comment notes GPT-5 as the newest model (released August 7, 2025 in this context)

**Scheduling Algorithm**
- Multi-constraint optimization considering:
  - Teacher time preferences (preferred days and periods)
  - Fair distribution of courses across teachers
  - Maximum periods per day constraints
  - Grade and class number requirements
  - Subject expertise matching

**Conflict Detection & Resolution**
- Automated identification of scheduling conflicts
- Conflict tracking with resolution status
- Real-time conflict display in the UI

**Analytics & Metrics**
- Satisfaction scoring based on preference matching
- Fairness metrics across teacher workload distribution
- Preference match rate calculation

**Key Design Decisions**
- AI generation is opt-in via POST endpoint, not automatic
- Separates AI logic from core CRUD operations for modularity
- Stores analytics separately for historical tracking

### Data Import/Export

**File Format Support**
- Excel import/export (XLSX) for teacher and course data using xlsx library
- PDF generation for schedule reports using jsPDF with autotable plugin

**Key Design Decisions**
- Client-side file processing reduces server load
- Standardized format for bulk data operations
- Export capabilities support offline reporting needs

## External Dependencies

### Core Infrastructure
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver with WebSocket support
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tool

### Authentication & Sessions
- **passport**: Authentication middleware framework
- **passport-local**: Username/password authentication strategy
- **express-session**: Session management middleware
- **connect-pg-simple**: PostgreSQL-backed session store

### AI & Machine Learning
- **openai**: OpenAI API client for GPT model access (optional dependency)

### UI Component Libraries
- **@radix-ui/***: Headless UI primitives for accessible components (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui**: Pre-built component patterns using Radix UI
- **lucide-react**: Icon library for consistent iconography

### Forms & Validation
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Validation resolver integration
- **zod**: Runtime type validation and schema definition

### Utilities
- **class-variance-authority**: Type-safe variant management for components
- **clsx** & **tailwind-merge**: Utility for conditional className composition
- **date-fns**: Date manipulation and formatting
- **cmdk**: Command palette component

### File Processing
- **xlsx**: Excel file reading and writing
- **jspdf** & **jspdf-autotable**: PDF generation with table support

### Development Tools
- **vite**: Fast development server and build tool
- **@vitejs/plugin-react**: React support for Vite
- **@replit/vite-plugin-***: Replit-specific development enhancements (error overlay, cartographer, dev banner)
- **tsx**: TypeScript execution for development scripts
- **esbuild**: Fast bundler for production server code

### Deployment Considerations
- Application uses session cookies requiring stable session storage
- Database migrations managed through Drizzle Kit's push command
- Environment variables required: DATABASE_URL, SESSION_SECRET, OPENAI_API_KEY (optional)
- Production build separates client (Vite) and server (esbuild) bundles