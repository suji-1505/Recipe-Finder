# Recipe Finder App

A responsive recipe discovery application built with React and Vite. It uses TheMealDB public API to search recipes, browse categories, view ingredients and cooking instructions, and bookmark favourites.

## Features
- Search recipes by name
- Browse recipes by category
- Recipe cards with food images
- Detailed recipe view with ingredients and instructions
- Save and remove favourite recipes
- Bookmarks persist using browser localStorage
- Loading, error, and empty states
- Responsive layout for desktop and mobile

## Tech stack
- React
- Vite
- JavaScript
- CSS
- TheMealDB API
- Browser localStorage

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the `recipe-finder-app` folder in VS Code.
3. Open a terminal in that folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed in the terminal.

## Production build
Run `npm run build`. The optimized website will be created in the `dist` folder.

## API
This project uses the free public TheMealDB API:
https://www.themealdb.com/api.php

No API key is required for the basic endpoints used in this project.

## Project structure
```text
recipe-finder-app/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── hooks/
    │   └── useRecipes.js
    └── components/
        ├── RecipeCard.jsx
        
        └── RecipeModal.jsx
```
## Live Demo

Try the deployed Recipe Finder App here:

https://recipe-finder-acs5.vercel.app/

Try the deployed Recipe Finder App here:

https://recipe-finder-acs5.vercel.app/
