# 🎮 Gaming Gear Store - Cửa Hàng Thiết Bị Chơi Game

A modern, responsive web-based e-commerce platform for gaming equipment and video games. Built with HTML5, CSS3, Bootstrap, and jQuery, this project showcases a complete shopping experience with product browsing, detailed product views, shopping cart management, and payment processing.

**Language:** Vietnamese (Tiếng Việt)

---

## 📋 Project Overview

Gaming Gear Store is a full-featured online retail platform specializing in gaming peripherals, consoles, and video games. The website provides an intuitive user interface with smooth interactions, responsive design for all devices, and a modern dark-themed UI.

### Key Features:

- 🏠 **Home Page** - Hero carousel, featured products, trending games, and customer testimonials
- 🛒 **Shop Page** - Product catalog with filtering and browsing capabilities
- 🎮 **Product Detail** - Detailed product information with image zoom functionality
- 🛍️ **Shopping Cart** - Manage items in cart with quantity adjustments
- 💳 **Payment Page** - Checkout and payment processing interface
- 📱 **Responsive Design** - Fully responsive on mobile, tablet, and desktop
- 🔍 **Search Functionality** - Quick product search feature
- 🎠 **Carousel Sliders** - Dynamic product and content carousels

---

## 📁 Project Structure

```
gaming-gear-store/
├── home.html                      # Homepage with featured products and categories
├── shop.html                      # Product listing and browsing page
├── product-detail.html            # Individual product detail page
├── shopping-cart.html             # Shopping cart management page
├── payment.html                   # Payment and checkout page
│
├── css/
│   ├── style.css                  # Custom styles and theme
│   ├── bootstrap.min.css          # Bootstrap framework
│   ├── all.min.css                # Font Awesome icons
│   ├── jquery-ui.css              # jQuery UI styling
│   ├── jquery-ui.theme.css        # jQuery UI theme
│   ├── owl.carousel.css           # Owl Carousel styling
│   ├── owl.theme.default.css      # Owl Carousel theme
│   └── easyzoom.css               # Image zoom library
│
├── js/
│   ├── script.js                  # Main JavaScript functionality
│   ├── main.js                    # Additional functionality (optional)
│   ├── bootstrap.bundle.min.js    # Bootstrap JavaScript
│   ├── jquery-3.7.1.min.js        # jQuery library
│   ├── jquery-ui.js               # jQuery UI library
│   ├── owl.carousel.js            # Carousel library
│   ├── easyzoom.js                # Image zoom functionality
│   └── jquery.mousewheel.js       # Mouse wheel scrolling support
│
├── scss/
│   └── style.scss                 # SCSS source file
│
├── fonts/
│   ├── Inter/                     # Inter font family
│   └── Tektur/                    # Tektur font family
│
├── images/                        # Product images, banners, logos, brand logos
├── webfonts/                      # Web fonts directory
│
├── README.md                      # Project documentation
└── K305T35_TranThanhDuyen.fig     # Design file (Figma)
```

---

## 🎨 Pages & Features

### 1. **Home Page** (`home.html`)

- Main hero carousel with promotional banners
- Product categories carousel (PlayStation, ROG Ally, Gaming Controllers, etc.)
- Flash sale promotional banners
- Trending gaming gear products with tabs (Featured/New)
- Video game showcase section with popular games
- Customer testimonials carousel
- Blog/news section
- Brand partner carousel
- Responsive navigation header and footer

### 2. **Shop Page** (`shop.html`)

- Product catalog with grid layout
- Breadcrumb navigation
- Product filtering options
- Product sorting capabilities
- Responsive product cards
- Quick view and add to cart functionality

### 3. **Product Detail Page** (`product-detail.html`)

- High-quality product image with zoom functionality
- Detailed product information
- Product specifications and description
- Customer reviews and ratings
- Related/recommended products
- Add to cart with quantity selection
- Easy zoom library for image magnification

### 4. **Shopping Cart Page** (`shopping-cart.html`)

- List of items in cart
- Quantity adjustment controls
- Remove item functionality
- Cart summary with subtotal and taxes
- Proceed to checkout button
- Empty cart handling

### 5. **Payment Page** (`payment.html`)

- Order review
- Shipping address form
- Payment method selection
- Billing address section
- Order summary
- Apply promo/coupon code
- Final checkout button

---

## 🛠️ Technologies Used

### Frontend:

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling with custom theme and animations
- **SCSS** - CSS preprocessing for maintainability
- **Bootstrap 5** - Responsive grid system and components
- **jQuery 3.7.1** - DOM manipulation and interactions
- **Owl Carousel** - Carousel/slider functionality
- **EasyZoom** - Image magnification on product pages
- **Font Awesome** - Icon library (all.min.css)
- **jQuery UI** - Additional UI components
- **jQuery Mousewheel** - Mouse wheel scroll enhancement

### Fonts:

- **Inter** - Primary font for body text
- **Tektur** - Heading and accent font

### Design Tool:

- **Figma** - Design mockups (K305T35_TranThanhDuyen.fig)

---

## 🎯 Color Scheme & Design

- **Primary Background**: Dark purple (`#0f0e1c`)
- **Text Color**: Light gray/white (`#fdfdfd`)
- **Accent Color**: Red (`#e92020`) - Used for highlights and scrollbar
- **Theme**: Dark mode gaming aesthetic
- **Typography**: Modern and clean with custom fonts

---

## 📱 Responsive Design

The website is fully responsive with breakpoints for:

- **Desktop**: 1200px and above (5+ items in carousels)
- **Tablet**: 768px - 1199px (3-4 items in carousels)
- **Small Devices**: 576px - 767px (2 items in carousels)
- **Mobile**: Below 576px (1-2 items in carousels)

---

## 🚀 Getting Started

### Prerequisites:

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Web server (optional, for deployment)

### Installation:

1. Clone or download the project files
2. Open `home.html` in your web browser

---

## 🔧 Key JavaScript Functionality

### Navigation & Search:

- **Search Bar Toggle** - Click search icon to open/close search form
- Click outside or close button to hide search

### Carousels:

- **Categories Carousel** - Horizontal scrolling of product categories
- **Feedback Carousel** - Customer testimonials with auto-play
- **Blog Carousel** - News and blog posts display
- **Brands Carousel** - Partner brand logos
- **Mouse Wheel Support** - Scroll carousels using mouse wheel

### Interactive Elements:

- Dropdown navigation menus
- Responsive mobile navigation with offcanvas
- Product filtering and sorting
- Shopping cart item management
- Image zoom on product detail page

---

## 🎨 Customization

### Colors:

Edit `css/style.css` to change the color scheme:

```css
html {
    scrollbar-color: #e92020 #333; /* Red scrollbar on dark background */
}

body {
    background-color: #0f0e1c; /* Dark purple background */
    color: #fdfdfd; /* Light text */
}
```

### Fonts:

Modify `css/style.css` to use different fonts:

- Inter font for body text
- Tektur font for headings

### Carousel Settings:

Adjust carousel behavior in `js/script.js`:

```javascript
// Change number of items, margins, responsive breakpoints
cat.owlCarousel({
  margin: 10,
  loop: true,
  responsive: { ... }
});
```

---

## 📦 Product Categories

The store features the following product categories:

- 🎮 PlayStation
- 🎮 ROG Ally (ASUS handheld device)
- 🕹️ Gaming Controllers
- ⌨️ Gaming Keyboards
- 🖱️ Gaming Mice
- 🎧 Gaming Headsets
- 🪑 Gaming Chairs

---

## 📧 Contact & Support

For design inquiries or collaboration:

- **Designer**: Trần Thanh Duyên
- **Figma**: https://www.figma.com/design/4tNHXkL6IAuqbQhX0K1BN5/K305T35_TranThanhDuyen?node-id=0-1&p=f&t=XfZjPHhpyvvpgnPL-0

---

## 📄 License

This project is created for educational and commercial use. Ensure proper licensing for all third-party libraries and assets used.

---

## 🙏 Credits

### Libraries & Frameworks:

- [Bootstrap 5](https://getbootstrap.com/) - Responsive CSS framework
- [jQuery](https://jquery.com/) - JavaScript library
- [Owl Carousel](https://owlcarousel2.github.io/OwlCarousel2/) - Carousel slider
- [Font Awesome](https://fontawesome.com/) - Icon library
- [jQuery UI](https://jqueryui.com/) - UI components
- [EasyZoom](https://i-like-robots.github.io/EasyZoom/) - Image zoom library

### Fonts:

- [Inter Font](https://fonts.google.com/specimen/Inter) - Google Fonts
- [Tektur Font](https://fonts.google.com/specimen/Tektur) - Google Fonts

---

## 🎮 Enjoy Shopping for Gaming Gear!

Happy browsing and enjoy the ultimate gaming experience with our premium selection of gaming equipment and video games.

---

**Last Updated**: February 2026  
**Version**: 1.0  
**Status**: Production Ready (Frontend)
