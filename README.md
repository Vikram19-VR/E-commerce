# ShopEasy - E-Commerce Website

A fully responsive e-commerce website built with **HTML5, CSS3, JavaScript, and Bootstrap 5**.

## Tech Stack
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (DOM Manipulation)
- Bootstrap 5 (Responsive Grid, Components)
- Font Awesome (Icons)

## Project Structure
```
ecommerce-website/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Custom styles
└── js/
    ├── products.js     # Product data + card rendering + search + filter
    ├── cart.js         # Cart logic (add, remove, update qty, checkout, GST)
    └── app.js          # App initialization + cart toggle
```

## Features
- 16 products across 4 categories (Grocery, Dairy, Snacks, Beverages)
- Category filter buttons
- Live search by product name
- Add to cart with quantity selector
- Cart sidebar with slide-in animation
- Real-time price update with 18% GST calculation
- Order confirmation modal
- Toast notifications on add to cart
- Fully responsive (mobile + desktop)

## How to Run
Just open `index.html` in any browser — no server needed!

## Key JavaScript Concepts Used
- DOM Manipulation (querySelector, innerHTML, addEventListener)
- Array methods (find, filter, map, reduce)
- Template literals for dynamic HTML
- Event handling (onclick, keyup)
- Bootstrap Modal via JavaScript API
