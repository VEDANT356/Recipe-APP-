# 🍲 RecipeBook — Discover. Cook. Enjoy.

A modern, responsive recipe discovery web application built with **React.js and Vite**, powered by the **TheMealDB API**.

RecipeBook allows users to explore recipes, search for their favorite dishes, browse by category, save favorites, and view detailed cooking instructions through an interactive interface.

🔗 **Live Demo:** https://recipe-app-kohl-one.vercel.app/

---

## 📸 Screenshots

### 🏠 Home Page
<!-- Add your latest homepage screenshot here -->

### 🍽️ Recipe Details
<!-- Add your latest recipe details modal screenshot here -->

### ❤️ Favorites
<!-- Add your favorites page screenshot here -->

---

## ✨ Features

### 🔍 Recipe Discovery
- Search recipes by name.
- Browse recipes by category.
- Fetch recipe data dynamically from TheMealDB API.
- Explore random recipes.

### 📖 Recipe Details
- View detailed recipe information.
- Ingredients and measurements.
- Step-by-step cooking instructions.
- Recipe category and cuisine origin.
- Interactive recipe details modal.

### ❤️ Favorites System
- Add and remove recipes from favorites.
- Save favorites using LocalStorage.
- Favorites remain available after refreshing the page.

### ⚡ User Experience
- Skeleton loading animations.
- Pagination for recipe browsing.
- Loading and error handling.
- Responsive recipe cards.
- Clean and intuitive navigation.

### 📱 Responsive Design
Optimized for:
- Desktop
- Tablets
- Mobile devices

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | UI development |
| Vite | Development and build tool |
| JavaScript (ES6+) | Application logic |
| CSS3 | Styling and responsive design |
| TheMealDB API | Recipe data |
| LocalStorage | Persistent favorites |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
recipe-app/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── CategoryFilter/
│   │   ├── RecipeCard/
│   │   ├── RecipeList/
│   │   ├── RecipeSkeleton/
│   │   ├── RecipeDetailsModal/
│   │   └── Footer/
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

---

## 🔌 API Integration

RecipeBook uses the free **TheMealDB API** to retrieve recipe information.

API Base URL:

```text
https://www.themealdb.com/api/json/v1/1
```

API endpoints used:

- `search.php?s=` — Search recipes.
- `filter.php?c=` — Filter recipes by category.
- `lookup.php?i=` — Retrieve complete recipe details.
- `random.php` — Fetch random recipes.

The application uses JavaScript Fetch API and async/await to handle asynchronous requests and dynamically update the interface.

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/VEDANT356/Recipe-APP-.git
```

### 2. Navigate to the project folder

```bash
cd recipe-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

---

## 🧠 What I Learned

Building RecipeBook helped me improve my understanding of:

- Component-based development with React.
- React Hooks and state management.
- API integration using Fetch API.
- Async/await and error handling.
- Passing data and functions through props.
- LocalStorage for persistent data.
- Conditional rendering.
- Reusable components.
- Responsive web design.
- Organizing a React project into components.

---

## 🚀 Future Improvements

- Firebase Authentication (Email/Password and Google Login).
- Protected Routes.
- Firebase Firestore integration.
- Toast Notifications.
- Recipe Sharing.
- Recently Viewed Recipes.
- User Feedback and Rating System.
- Dark / Light Theme.

---

## 👨‍💻 About the Developer

**Vedant Kotkar**

Computer Science Student | Aspiring Frontend Developer

### Skills
- HTML5
- CSS3
- JavaScript
- React.js
- API Integration
- Responsive Web Design
- Git & GitHub

### Connect With Me

- **LinkedIn:** https://www.linkedin.com/in/vedant-kotkar-48976236b/
- **GitHub:** https://github.com/VEDANT356
- **Instagram:** https://www.instagram.com/st.v3dant

---
