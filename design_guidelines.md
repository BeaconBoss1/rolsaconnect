# RolsaConnect Design Guidelines

## Design Approach
**Utility-Focused Application** - Following a clean, minimalist design system approach emphasizing usability and accessibility. Drawing inspiration from modern green-tech platforms with emphasis on clarity and environmental consciousness.

## Typography
- **Font Family**: Inter or Roboto
- **Hierarchy**: 
  - Page Titles: text-3xl font-semibold
  - Section Headers: text-xl font-medium
  - Body Text: text-base
  - Labels: text-sm font-medium
  - Helper Text: text-sm text-gray-600

## Layout System
- **Spacing Units**: Tailwind units of 4, 6, 8, 12 for consistent rhythm (p-4, gap-6, mb-8, py-12)
- **Max Widths**: Form cards at max-w-md (centered), content sections at max-w-4xl
- **Card Style**: Rounded corners (rounded-xl), gentle shadows (shadow-lg), clean spacing (p-8)

## Color Strategy
Light Mode: Soft green accents on white backgrounds
Dark Mode: Deep green accents on charcoal tones
Green accents for CTAs, focus states, and brand touchpoints
Ensure WCAG 2.1 AA contrast compliance across all text/background combinations

## Page-Specific Components

### Sign Up Page
- Centered form card with fields: Name, Email, Password, Confirm Password
- Primary CTA: "Create Account" button in brand green
- Minimal layout, clean field spacing (gap-6)

### Login Page
- Centered form card with Email + Password fields
- "Forgot Password?" link (text-sm, right-aligned)
- Green "Log In" button
- Optional tagline below form: "Access your energy tools" (text-gray-600)

### Carbon Footprint Calculator Page
- Single input section card
- Input fields: Monthly Electricity (kWh), Number of Residents
- "Calculate Carbon Footprint" button
- Results card displaying:
  - Total Annual CO₂ (kg) - prominent display
  - Annual Energy Use
  - Recommendation text with actionable tips
  - Simple horizontal bar chart comparing "Your Home" vs "UK Average"

### Navigation
- Top navigation bar: "Home | Calculator | Login"
- Light/dark mode toggle in top-right corner
- Simple, clean layout with adequate touch targets

## Interactive Elements
- **Light/Dark Mode Toggle**: Small switch component, smooth transitions between themes, theme persistence
- **Buttons**: Rounded (rounded-lg), adequate padding (px-6 py-3), clear hover states
- **Form Inputs**: Rounded borders, clear focus states with green accent, proper spacing

## Accessibility Requirements
- WCAG 2.1 AA compliant contrast ratios
- Clear focus indicators on all interactive elements
- Proper semantic HTML structure
- Responsive touch targets (minimum 44x44px)

## Responsive Behavior
- Mobile-first approach
- Form cards stack vertically on mobile
- Navigation adapts to hamburger menu on small screens
- Calculator inputs and results remain readable on all viewports

## Professional Polish
- Consistent spacing throughout
- Gentle transitions on theme changes and interactions
- No clutter - every element serves a purpose
- Clean, professional aesthetic suitable for educational/professional presentation