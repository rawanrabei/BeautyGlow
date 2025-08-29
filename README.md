# BeautyGlow - Beauty & Skincare Website

## 🎨 Overview
BeautyGlow is a modern, responsive beauty and skincare e-commerce website built with HTML5, CSS3, and JavaScript. The website features a beautiful pink gradient theme and a comprehensive product catalog.

## ✨ Features

### 🛍️ E-commerce Features
- **Product Catalog**: 16+ products across 4 categories (Skincare, Makeup, Hair Care, Fragrance)
- **Shopping Cart**: Add products to cart with quantity management
- **User Authentication**: Login/Register system with admin privileges
- **Category Pages**: Dedicated pages for each product category
- **Featured Products Carousel**: Beautiful carousel showcasing all products

### 🎨 Design Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Pink Gradient Theme**: Beautiful linear gradient pink color scheme
- **Modern UI**: Clean, professional design with smooth animations
- **Welcome Popup**: Engaging welcome message for first-time visitors

### 🔧 Technical Features
- **Multi-Page Application**: Separate HTML files for different sections
- **Centralized JavaScript**: All JavaScript code is in `js/multi-page.js`
- **Local Storage**: Persistent cart data and user preferences
- **Error Handling**: Comprehensive error handling and fallbacks
- **Image Fallbacks**: Graceful handling of missing product images
- **Cross-Browser Compatible**: Works on all modern browsers

## 📁 File Structure

```
NTI-finalproject/
├── index.html              # Home page with featured products carousel
├── products.html           # All products page
├── skincare.html          # Skincare category page
├── makeup.html            # Makeup category page
├── haircare.html          # Hair care category page
├── fragrance.html         # Fragrance category page
├── about.html             # About us page
├── contact.html           # Contact page
├── cart.html              # Shopping cart page
├── login.html             # Login/Register page
├── add-product.html       # Admin add product page
├── css/
│   ├── bootstrap.min.css  # Bootstrap framework
│   └── index.css          # Custom styles
├── js/
│   ├── multi-page.js      # Main JavaScript functionality (ALL JS CODE)
│   ├── bootstrap.bundle.min.js
│   ├── jquery-3.7.1.min.js
│   └── popper.min.js
└── images/
    └── rawan/             # Product images folder
        ├── 1.jpg          # Product images (1-16)
        ├── 2.jpg
        ├── ...
        ├── 16.jpg
        └── placeholder.jpg
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Download or clone the project files
2. Add your product images to `images/rawan/` folder:
   - Name them `1.jpg`, `2.jpg`, `3.jpg`, etc. (up to 16)
   - Recommended size: 400x300 pixels
   - Format: JPG, PNG, or WebP
3. Open `index.html` in your web browser

### Adding Product Images
1. Place your product images in the `images/rawan/` folder
2. Name them according to the product ID (1.jpg, 2.jpg, etc.)
3. The website will automatically use these images
4. If an image is missing, it will show a placeholder

## 👤 User Accounts

### Customer Account
- **Email**: Any valid email
- **Password**: Any password (6+ characters)
- **Features**: Browse products, add to cart, checkout

### Admin Account
- **Email**: admin@test.com
- **Password**: 123456
- **Features**: All customer features + add/remove products

## 🛠️ Troubleshooting

### Website Freezes or Stops Working
If the website freezes or stops responding:

1. **Check Browser Console**: Press F12 and check for JavaScript errors
2. **Clear Browser Cache**: Clear cache and cookies
3. **Disable Extensions**: Try disabling browser extensions
4. **Use Different Browser**: Test in a different browser
5. **Check Image Files**: Ensure product images are properly named and accessible

### Common Issues

#### Images Not Loading
- Ensure images are in `images/rawan/` folder
- Check image file names (1.jpg, 2.jpg, etc.)
- Verify image file formats (JPG, PNG, WebP)

#### Carousel Not Working
- Check if Swiper.js is loading properly
- Ensure JavaScript is enabled in browser
- Check for JavaScript errors in console

#### Cart Not Saving
- Ensure localStorage is enabled
- Check for JavaScript errors
- Try logging in first

## 🎨 Customization

### Changing Colors
Edit `css/index.css` to modify the color scheme:
```css
/* Main gradient colors */
background: linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #c71585 100%);
```

### Adding Products
Edit `js/multi-page.js` to add more products:
```javascript
{
    id: 17,
    name: "New Product",
    price: 29.99,
    image: "images/rawan/17.jpg",
    category: "Skincare",
    description: "Product description"
}
```

### Modifying Categories
Update category names in `js/multi-page.js`:
```javascript
const categoryClasses = {
    'Skincare': 'category-skincare',
    'Makeup': 'category-makeup',
    'Hair Care': 'category-haircare',
    'Fragrance': 'category-fragrance'
};
```

## 🔧 Development

### Adding New Pages
1. Create new HTML file
2. Copy structure from existing pages
3. Update navbar links
4. Add page-specific JavaScript to `js/multi-page.js`

### Modifying Styles
- Edit `css/index.css` for custom styles
- Use Bootstrap classes for layout
- Follow existing naming conventions

### JavaScript Functions
- All functions are in `js/multi-page.js`
- Use try-catch blocks for error handling
- Test thoroughly before deployment

## 📱 Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🐛 Known Issues
- Some older browsers may not support all CSS features
- LocalStorage may be disabled in private browsing mode
- Image loading may be slow on slow connections

## 📞 Support
For technical support or questions:
1. Check the troubleshooting section above
2. Review browser console for errors
3. Ensure all files are properly loaded
4. Test in different browsers

## 📄 License
This project is for educational purposes. Feel free to modify and use for your own projects.

---

**Note**: This website is designed to work offline and doesn't require a server. All data is stored locally in the browser's localStorage.

## 🔄 Recent Changes

### ✅ Removed Dark Mode
- **Removed**: All dark mode functionality and related code
- **Removed**: Dark mode toggle buttons from all pages
- **Removed**: Dark mode CSS styles
- **Removed**: Dark mode JavaScript functions
- **Result**: Cleaner, simpler codebase focused on core functionality

### ✅ Centralized JavaScript
- **Moved**: All JavaScript code to `js/multi-page.js`
- **Removed**: Inline JavaScript from all HTML files
- **Added**: Comprehensive error handling
- **Added**: All required functions for website functionality
- **Result**: Better maintainability and cleaner HTML files

### ✅ Improved Code Organization
- **Centralized**: All functions in one file
- **Simplified**: HTML files contain only structure and content
- **Enhanced**: Error handling and debugging
- **Optimized**: Performance and loading times
