# Givenchy Luxury Fashion E-Commerce

A luxury fashion e-commerce website inspired by high-end fashion brands, built with React, Tailwind CSS, and GSAP. This application provides a complete shopping experience with product browsing, cart management, and checkout functionality.

## Features

### Navigation & UI

- **Animated Logo**: The Givenchy logo starts large and centered in the hero section, then smoothly animates to the navigation bar on scroll using GSAP ScrollTrigger
- **Fixed Navigation**: Responsive navbar that becomes fixed at the top when scrolling
- **Off-Canvas Panels**: Multiple sliding panels for enhanced user experience:
  - Contact Us panel
  - Menu panel
  - Shopping cart panel
  - Search overlay
  - Newsletter subscription panel

### Shopping Experience

- **Product Catalog**: Browse products across multiple categories:

  - Women's Shoes
  - Men's Shoes
  - Women's Handbags
  - Men's Handbags
  - Fashion Jewelry
  - Men's Collection (clothing)
  - Women's Collection (clothing)

- **Product Details**:

  - Click any product card to view detailed information
  - Multiple size options for each product (automatically assigned based on category)
  - Quantity selection
  - Add to cart functionality

- **Shopping Cart**:

  - Dynamic cart panel with item management
  - Adjust quantities or remove items
  - Real-time price calculations (subtotal, tax, shipping)
  - Free shipping on orders over $500

- **Checkout Flow**:
  - Multi-step checkout process (Shipping → Payment → Review)
  - Form validation
  - Order summary with itemized breakdown
  - Secure payment information collection

### Interactive Features

- **Image Hover Effects**: Collection images swap to alternate views on hover with smooth transitions
- **Product Filtering**: Filter products by style, category, and price range
- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Luxury-style easing and transitions throughout the application

### User Authentication

- **Sign In Page**: Dedicated sign-in page with:
  - Google and Apple sign-in options
  - Email/password authentication
  - Account creation option

### Content Sections

- **Hero Section**: Large hero with animated logo and gender navigation buttons
- **Luxury Collections**: Featured product collections with hover image effects
- **Fashion Jewelry**: Promotional section with call-to-action
- **Givenchy Services**: Three-column service showcase with video content:
  - Book an Appointment
  - Personalisation
  - Shipping & Returns
- **Newsletter Signup**: Email subscription section

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Givenchy
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables (optional):
   Create a `.env` file in the root directory:

```env
VITE_PEXELS_API_KEY=your_pexels_api_key_here
```

4. Start the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Project Structure

```
src/
  components/
    Header.jsx              # Main navigation bar with logo animation
    Hero.jsx                # Hero section with large logo
    ContactPanel.jsx        # Right-side contact panel
    MenuPanel.jsx           # Right-side menu panel
    CartPanel.jsx           # Shopping cart overlay
    CartNotification.jsx   # Empty cart notification
    ProductDetail.jsx       # Product detail modal
    Checkout.jsx            # Multi-step checkout page
    ProductPage.jsx         # Product listing page with filters
    GenderPage.jsx          # Gender-specific product pages
    SignIn.jsx              # User authentication page
    SearchOverlay.jsx       # Search functionality overlay
    NewsletterPanel.jsx     # Newsletter subscription panel
    Footer.jsx              # Site footer
  asset/
    collections/            # Product collection images
    image/                  # General images
    video/                  # Service section videos
    jewelry/                # Jewelry images
  App.jsx                   # Main app component with routing and state management
  main.jsx                  # React entry point
  index.css                 # Tailwind CSS styles
```

## Technologies

- **React 18**: UI library
- **Tailwind CSS 3**: Utility-first CSS framework
- **GSAP 3**: Animation library with ScrollTrigger plugin
- **Vite**: Build tool and development server

## Key Functionality

### State Management

The application uses React's `useState` hooks for state management:

- Cart items and quantities
- Panel visibility states
- Product selection
- Page navigation
- User interactions

### Product Data

- Products are generated programmatically with:
  - Multiple size options (automatically assigned by category)
  - Price, style, and description
  - Category-specific attributes

### Image Handling

- Product images fetched from Pexels API (with fallback)
- Collection images with hover effects
- Responsive image loading

## Development

### Adding New Products

Products are defined in `ProductPage.jsx` and `GenderPage.jsx`. To add new products:

1. Add product data to the appropriate `baseProducts` object
2. Available sizes are automatically assigned based on product type

### Customizing Styles

The application uses Tailwind CSS with custom easing (`luxury-ease`). Styles can be customized in:

- `src/index.css` for global styles
- Component-level Tailwind classes for component-specific styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational/demonstration purposes.
