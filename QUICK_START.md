# Quick Start Guide - Dynamic E-Commerce Application

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## 📋 Features Overview

### 1. **Browse Products**

- Visit `/shop` to see all products
- Products are loaded dynamically from the Redux store
- Switch between grid and list views

### 2. **View Product Details**

- Click on any product to see detailed information
- URL format: `/product-details/:id`
- Features:
  - Image gallery
  - Product description
  - Price information
  - Quantity selector
  - Add to Cart button
  - Add to Wishlist button
  - Buy Now button (adds to cart and goes to checkout)

### 3. **Shopping Cart**

- Access via cart icon in header (shows item count)
- Visit `/cart` to manage your cart
- Features:
  - View all cart items
  - Update quantities
  - Remove items
  - See total price
  - Clear entire cart
  - Proceed to checkout

### 4. **Wishlist**

- Access via user menu or `/wishlist`
- Features:
  - Save products for later
  - Add to cart from wishlist
  - Remove items
  - Clear entire wishlist

### 5. **User Account**

- Login at `/login`
- Access account at `/account`
- View order history (coming soon)

## 🎨 UI Features

### Toast Notifications

- Success messages when adding to cart
- Success messages when adding to wishlist
- Confirmation messages for removals
- Info messages for clearing cart/wishlist

### Dynamic Counts

- Cart icon shows number of items in cart
- Updates in real-time as you add/remove items

### Empty States

- Friendly messages when cart is empty
- Friendly messages when wishlist is empty
- Call-to-action buttons to continue shopping

### Loading States

- Spinner while products are loading
- Error messages if something goes wrong
- "Product not found" page for invalid product IDs

## 🛠️ Technical Details

### State Management

- **Redux Toolkit** for centralized state management
- Three main slices:
  - `products`: Product catalog and details
  - `cart`: Shopping cart management
  - `wishlist`: Wishlist management

### Routing

- React Router v6 for navigation
- Dynamic routes for product details
- 404 page for invalid routes

### Styling

- Bootstrap-based theme
- Custom CSS for medical/pharmacy theme
- Responsive design for all devices

## 📱 Available Routes

- `/` - Home page
- `/shop` - Product catalog
- `/product-details/:id` - Product details
- `/cart` - Shopping cart
- `/wishlist` - Wishlist
- `/checkout` - Checkout page
- `/account` - User account
- `/login` - Login page
- `/about` - About us
- `/contact` - Contact page
- `/faq` - FAQ page
- `/blog` - Blog
- `/locations` - Store locations
- `/team-details` - Team information

## 🔧 Development

### Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   └── sections/
│       └── ... (various section components)
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   └── ... (other pages)
├── redux/
│   ├── store.js
│   └── slices/
│       ├── productSlice.js
│       ├── cartSlice.js
│       ├── wishlistSlice.js
│       └── authSlice.js
├── data/
│   └── products.js (sample data)
└── App.jsx
```

### Adding New Products

Edit `src/data/products.js` to add new products with the following structure:

```javascript
{
  id: 1,
  title: "Product Name",
  price: 99.99,
  oldPrice: 129.99,
  images: ["/img/product/1.png"],
  description: "Product description",
  categories: ["Category 1", "Category 2"],
  sku: "SKU-001"
}
```

## 🐛 Troubleshooting

### Products not loading

- Check browser console for errors
- Verify `src/data/products.js` exists and is properly formatted
- Check Redux DevTools to see if products are in the store

### Cart/Wishlist not updating

- Check Redux DevTools to verify actions are being dispatched
- Clear browser cache and reload
- Check browser console for errors

### Routing issues

- Ensure React Router is properly configured in `App.jsx`
- Check that all route paths match your navigation links
- Verify the Layout component is wrapping routes correctly

## 📚 Additional Resources

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Router Documentation](https://reactrouter.com/)
- [React Documentation](https://react.dev/)

## 🎯 Next Steps

1. **Test the Application**: Browse products, add to cart, manage wishlist
2. **Customize Products**: Edit `src/data/products.js` with your own products
3. **Customize Styling**: Modify CSS files in `src/styles/`
4. **Add Backend**: Connect to a real API for products and user data
5. **Deploy**: Build and deploy to your hosting platform

## 💡 Tips

- Use Redux DevTools extension to debug state changes
- Check the browser console for any errors
- Toast notifications appear in the top-right corner
- Cart and wishlist persist during the session (add localStorage for persistence)

---

**Need Help?** Check the `IMPLEMENTATION_SUMMARY.md` file for detailed technical information about the implementation.
