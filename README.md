<div align="center">

<img src="screenshots/logo.png" alt="Zaiqa logo" width="90" />

# Zaiqa

### Order it. Or cook it.

A food ordering and recipe website built with **React** and **Vite**: glass-style cards, gradients, animations and light/dark modes.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?logo=css3&logoColor=white)
![API](https://img.shields.io/badge/API-TheMealDB-FF6B35)
![Status](https://img.shields.io/badge/Phase-Front%20End-E91E63)

</div>

---

## About

People who want to eat usually jump between one app to order food and another website to find a recipe. **Zaiqa brings both together: every dish can be ordered or cooked.**

Visitors can browse dishes, search and filter them, save favourites, add to cart, place a (demo) order and open a step-by-step recipe, all in a single page application with no page reloads.

> **Note:** This repository is the **front-end phase** only. Prices, delivery times and order tracking are demonstration values. No real payment, account or delivery takes place. The backend is the next phase.

---

## Screenshots

### Home
Animated banner, changing headline, live greeting and popular dishes.

<img src="screenshots/home-hero.png" alt="Zaiqa home page" width="100%" />

<img src="screenshots/home-popular.png" alt="Popular dishes on home page" width="100%" />

### Menu (Light and Dark mode)
Categories, search, price limit and sorting. The menu updates as the user types or selects.

<img src="screenshots/menu-light.png" alt="Menu in light mode" width="100%" />

<img src="screenshots/menu-dark.png" alt="Menu in dark mode" width="100%" />

### Recipes
Ingredient checklist and method for every dish.

<p align="center">
  <img src="screenshots/recipe-1.png" alt="Recipe window" width="40%" />
  <img src="screenshots/recipe-2.png" alt="Recipe ingredients and method" width="40%" />
</p>

### Cart and Checkout (with validation)

<img src="screenshots/checkout.png" alt="Checkout form validation" width="100%" />

### Orders and Tracking

<img src="screenshots/orders.png" alt="Order tracking" width="100%" />

### Team

<img src="screenshots/team.png" alt="Meet the kitchen crew" width="70%" />

---

## Features

| Module | Description |
|---|---|
| **Home** | Animated banner, changing headline, live greeting, popular dishes |
| **Menu** | Categories, search, price limit and sorting |
| **Favourites** | Save dishes for later |
| **Cart and Checkout** | Quantities, promo code, delivery fee and form validation |
| **Orders** | History, demo tracking and order again |
| **Recipes** | Ingredient checklist, method and video link where available |
| **Team** | Member profiles with pictures |
| **Theme** | Light and dark mode, saved between visits |

---

## Validation and Business Rules

| Check or event | Behaviour |
|---|---|
| Name | At least 3 letters; letters and spaces only |
| Phone | Format `0300-1234567` (dash optional) |
| Address | At least 10 characters |
| Promo code | `ZAIQA20` gives 20% off |
| Delivery fee | Rs 150, free from Rs 2,000 subtotal |
| Cart buttons | Add, increase, decrease and remove at zero |
| Search, filter, sort | Menu updates as the user types or selects |
| Failed loading | Menu and recipe show an error message |

---

## Tech Stack

| Technology | Use |
|---|---|
| **React 18 (Vite)** | Components, state and hooks |
| **CSS3** | Responsive layout, glass effect, 3D tilt, animation |
| **TheMealDB API** | Dish names, photos and recipes |
| **localStorage** | Cart, favourites, orders and theme |
| **Hash routing** | Moving between pages without reload |

---

## Design

- Pink to orange gradient identity
- Frosted glass cards and floating food vectors
- Layout that adapts to mobile screens
- Reduced-motion settings are respected

---

## Getting Started

**Requirements:** [Node.js](https://nodejs.org/) (LTS) and an internet connection (dishes and recipes load from TheMealDB).

```bash
# 1. Clone the repository
git clone https://github.com/maimoonaamjid/Zaiqa.git

# 2. Go into the folder
cd Zaiqa

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## Project Structure

```
Zaiqa/
├── public/
├── screenshots/        # images used in this README
├── src/
│   ├── App.jsx         # app shell, routing, theme
│   ├── Home.jsx        # home page
│   ├── Hero.jsx        # animated hero banner
│   ├── About.jsx       # team page
│   ├── art.jsx         # food vector illustrations
│   ├── Menu.jsx        # menu, search, filter, sort
│   ├── FoodCard.jsx    # dish card
│   ├── Checkout.jsx    # cart and checkout form
│   ├── Recipe.jsx      # recipe window
│   ├── Orders.jsx      # order history and tracking
│   ├── food.js         # shared data and helpers
│   └── style.css       # shared theme
├── index.html
├── package.json
└── vite.config.js
```

> Adjust the paths above if your folders are arranged differently.

---

## Team

**COMSATS University Islamabad, Abbottabad Campus** | Department of Computer Science | Web Technologies | BSE-5B

| Member | Reg. No | Components |
|---|---|---|
| **Maimoona Amjid** | FA24-BSE-065 | `App.jsx`, `Home.jsx`, `Hero.jsx`, `About.jsx`, `art.jsx` |
| **Danyal Ali** | FA24-BSE-064 | `Menu.jsx`, `FoodCard.jsx` |
| **Muhammad Adil Zahid** | FA24-BSE-069 | `Checkout.jsx` (cart and checkout form) |
| **Kamil Khan** | FA24-BSE-095 | `Recipe.jsx` |
| **Wajahat Hussain** | FA24-BSE-068 | `Orders.jsx` (history and tracking) |

**Subject teacher:** Bushra Mushtaq

---

## Limitations and Future Work

- Dish data depends on an external service and an internet connection.
- Prices, delivery times and order tracking are demo values.

**Next phase (backend):** user accounts, database, real orders, admin panel and online payment.

---

## Acknowledgements

Recipes and photos from [TheMealDB](https://www.themealdb.com/).

<div align="center">

Made with ❤️ by the Zaiqa kitchen crew

</div>
