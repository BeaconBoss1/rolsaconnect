# RolsaConnect - Green Energy Platform

## Overview
RolsaConnect is a clean, modern green-energy platform that helps users calculate their carbon footprint and discover sustainable energy solutions. Built with React, TypeScript, Express, and PostgreSQL.

## Project Architecture

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with Shadcn UI components
- **State Management**: TanStack Query (React Query)
- **Charts**: Recharts for data visualization
- **Theme**: Light/Dark mode toggle with smooth transitions

### Backend
- **Server**: Express.js with TypeScript
- **Database**: PostgreSQL (Neon)
- **ORM**: Drizzle ORM
- **Authentication**: Replit Auth (OpenID Connect)
- **Session Management**: Express session with PostgreSQL store

### Design System
- **Colors**: Green energy theme with WCAG 2.1 AA compliant contrast
- **Typography**: Inter font family
- **Components**: Shadcn UI components with custom green accents
- **Layout**: Responsive, mobile-first design

## Core Features

### 1. Authentication (Replit Auth)
- User login/logout via Replit OpenID Connect
- Supports Google, GitHub, email/password authentication
- Session persistence with PostgreSQL
- Protected routes and API endpoints

### 2. Landing Page
- Hero section with brand messaging
- Feature cards showcasing platform capabilities
- Call-to-action buttons for getting started
- Responsive design with beautiful gradients

### 3. User Dashboard (Home)
- Personalized welcome message
- Quick access to carbon calculator
- Getting started guide
- User avatar with fallback initials

### 4. Carbon Footprint Calculator
- Input fields for monthly electricity (kWh) and number of residents
- Real-time calculation of annual CO₂ emissions
- Annual energy use calculation
- Personalized recommendations for reducing emissions
- Comparison chart: User's home vs UK average
- Beautiful results display with charts

### 5. Light/Dark Mode
- Toggle switch in navigation bar
- Smooth theme transitions
- Theme persistence via localStorage
- All colors properly configured for both modes

## Data Models

### User
```typescript
{
  id: string (UUID)
  email: string
  firstName: string
  lastName: string
  profileImageUrl: string
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Carbon Footprint Result
```typescript
{
  id: string (UUID)
  userId: string (references User)
  monthlyElectricity: number (kWh)
  numberOfResidents: number
  annualCO2: decimal (kg)
  annualEnergyUse: number (kWh)
  recommendation: string
  createdAt: timestamp
}
```

## Calculation Logic
- **Annual Energy**: Monthly electricity × 12
- **Annual CO₂**: Annual energy × 0.233 (UK grid carbon intensity factor)
- **UK Average**: ~2,700 kg CO₂ per household annually
- **Recommendations**: Based on comparison with UK average

## User Preferences
- Clean, minimalist design
- Green energy theme with subtle accents
- Professional polish suitable for educational/professional presentation
- WCAG 2.1 AA accessibility standards
- Smooth interactions and transitions

## Recent Changes
- Initial project setup with full-stack TypeScript
- Implemented Replit Auth integration
- Created all core pages: Landing, Home, Calculator
- Built navigation with theme toggle
- Configured green energy design system
- Set up PostgreSQL database with Drizzle ORM
- Implemented carbon footprint calculation logic

## Navigation Structure
- **/** - Landing page (logged out) / Home page (logged in)
- **/calculator** - Carbon footprint calculator (protected)
- **/api/login** - Initiates login flow
- **/api/logout** - Logs out user
