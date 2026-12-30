# ShopEase — Mini E-Commerce Store

A multi-page React store built with Vite, React Router, React Context and Framer Motion.

## Setup

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # development server: http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Features

- **Routes:** `/`, `/product/:id`, `/cart`, `/checkout`, and a 404 page
- **Listing:** 16 products from `products.json`; category, price range, search and sort filters (`useReducer`)
- **Cart:** `CartContext` with `addItem`, `removeItem`, `updateQty`, `clearCart`; navbar badge; saved in `localStorage`; 10% tax
- **Product detail:** quantity selector, related products, not-found message
- **Checkout:** controlled form, required-field and email validation, success screen, cart cleared
- **UI:** responsive layout with collapsible filters, saved dark mode, animated toasts, loading skeletons, active nav link, page transitions

No real payment is processed and no email is sent.

## Project structure

```
src/
  components/   Navbar, Filters, SearchBar, ProductGrid, ProductCard, CartItem, ...
  context/      CartContext, ToastContext
  hooks/        useProducts, useFilters, useTheme
  pages/        Home, ProductDetail, Cart, Checkout, NotFound
  data/         products.json
  utils/        format.js
  index.css
public/images/  product illustrations (SVG)
```

## Screenshots

| Home | Product detail |
|---|---|
| ![Home](screenshots/home.png) | ![Product](screenshots/product.png) |
| **Cart** | **Checkout** |
| ![Cart](screenshots/cart.png) | ![Checkout](screenshots/checkout.png) |
| **Dark mode** | **Mobile** |
| ![Dark](screenshots/dark.png) | ![Mobile](screenshots/mobile.png) |

## Deploy

- **Vercel:** push to GitHub, import the repository at vercel.com and keep the Vite defaults.
- **Netlify:** build command `npm run build`, publish directory `dist`.

`vercel.json` and `public/_redirects` make page refreshes work on both.

**Live URL:** https://shopease-zeta-nine.vercel.app/
