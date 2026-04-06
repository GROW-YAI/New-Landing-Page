# Monger Foods 
A modern, responsive landing page for Monger Biotechnologies built with React and Vite.

##  Features

- **React Components**: Modular component architecture
- **Vite Build Tool**: Fast development and optimized production builds
- **Responsive Design**: Mobile-first approach with CSS media queries
- **Interactive Elements**: Smooth animations and transitions
- **Accessibility Widget**: Integrated Boafo accessibility widget
- **Smooth Scrolling**: Navigation with scroll spy functionality


##  Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

##  Components Overview

### Navbar
- Fixed navigation bar with logo
- Responsive mobile menu (hamburger icon)
- Active link highlighting with scroll spy
- Smooth scroll to sections

### Hero
- Full-screen hero section
- Automatic image slider with 3D rotation effect
- Gradient overlay for text readability
- Call-to-action button

### About
- Company overview and mission/vision
- Glassmorphic design elements
- Integrated video and image media
- Responsive layout

### InnovatorProfile
- Profile card with image and biography
- "View More/Less" toggle functionality
- Elegant separator design
- Hover effects

### Products
- Product showcase grid
- Responsive card layout
- Hover animations
- Product categories

### Contact
- Contact information display
- Functional contact form
- Social media links
- Responsive design

### Footer
- Company logo
- Quick navigation links
- Social media icons
- Copyright information

##  Boafo Accessibility Widget

The website includes the Boafo accessibility widget for enhanced accessibility features.

### Configuration

The widget is configured in `index.html`:

```html
<script
  src="https://unpkg.com/boafo-accessibility-widget/public/widget.bundle.js"
  data-api-key="boafo_5678"
  defer
></script>
```

### Environment Variables

Create a `.env` file in the root directory:

```env
BOAFO_API_KEY=boafo_5678
```

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

##  Key Features Implemented

1. **Component Architecture**: All HTML sections converted to React components
2.  **State Management**: React hooks (useState, useEffect) for interactive elements
3.  **Smooth Animations**: CSS transitions and keyframe animations preserved
4.  **Mobile Menu**: Functional hamburger menu for mobile devices
5.  **Image Slider**: Automatic hero image slider with smooth transitions
6.  **Scroll Spy**: Active navigation highlighting based on scroll position
7.  **View More/Less**: Toggle functionality for innovator profile
8.  **Form Handling**: Contact form with submission handling
9.  **Accessibility**: Integrated Boafo accessibility widget
10.  **Responsive**: Mobile-first responsive design

##  Migration Notes

This project was converted from plain HTML/CSS/JavaScript to React + Vite while maintaining:
- All original class names and IDs
- Identical visual design and styling
- All interactive functionality
- Responsive behavior
- Media assets and structure

##  Original Files

The original HTML file has been preserved as `Index.html` for reference.

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request
