# Paradise Nursery Shopping Application

## Overview
**Paradise Nursery** is an interactive online plant shop web application built with React and Redux Toolkit. Users can explore houseplants organized by category, add plants to their shopping cart, adjust item quantities, and view dynamically calculated item and cart totals.

## Features
- **Landing Page & Company Info:** Welcomes visitors to Paradise Nursery with background styling, company details (`AboutUs`), and a **Get Started** button.
- **Categorized Plant Catalog:** Displays houseplants grouped into three categories (*Air Purifying Plants*, *Low Maintenance Favorites*, and *Statement & Foliage Plants*), with at least six unique plants per category showing thumbnails, names, and prices.
- **Interactive Shopping Cart State:** Uses Redux Toolkit (`CartSlice`) to add items, disable **Add to Cart** buttons once a plant is added, increment/decrement quantities, remove items, and update the navbar cart badge in real time.
- **Cart Summary & Navigation:** Shared navigation bar across catalog and cart views, per-item and total cart cost calculations, a **Continue Shopping** button, and a **Checkout** button displaying a *Coming Soon* message.

## Technologies Used
- React
- Redux Toolkit & React Redux
- CSS3
