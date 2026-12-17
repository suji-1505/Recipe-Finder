
import React, { useMemo, useState } from "react";
import {
  Search,
  Bookmark,
  ChefHat,
  Sparkles,
  X,
  UtensilsCrossed
} from "lucide-react";

import { useRecipes } from "./hooks/useRecipes";
import RecipeCard from "./components/RecipeCard";
import RecipeModal from "./components/RecipeModal";

const readSaved = () => {
  try {
    return JSON.parse(
      localStorage.getItem("recipe-finder-bookmarks") || "[]"
    );
  } catch {
    return [];
  }
};

export default function App() {
  const {
    recipes,
    categories,
    loading,
    error,
    searchRecipes,
    loadByCategory
  } = useRecipes();

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedRecipes, setSavedRecipes] = useState(readSaved);
  const [showSaved, setShowSaved] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const savedIds = useMemo(
    () => new Set(savedRecipes.map((r) => r.idMeal)),
    [savedRecipes]
  );

  const visibleRecipes = showSaved ? savedRecipes : recipes;

  const toggleSave = (recipe) => {
    setSavedRecipes((current) => {
      const next = current.some(
        (r) => r.idMeal === recipe.idMeal
      )
        ? current.filter((r) => r.idMeal !== recipe.idMeal)
        : [recipe, ...current];

      localStorage.setItem(
        "recipe-finder-bookmarks",
        JSON.stringify(next)
      );

      return next;
    });
  };

  const submitSearch = (event) => {
    event.preventDefault();
    setShowSaved(false);
    setActiveCategory("All");
    searchRecipes(query.trim());
  };

  const chooseCategory = (category) => {
    setActiveCategory(category);
    setShowSaved(false);
    setQuery("");
    loadByCategory(category);
  };

  const clearSearch = () => {
    setQuery("");
    setActiveCategory("All");
    setShowSaved(false);
    searchRecipes("");
  };

  return (
    <main>
      <header className="topbar">
        <a
          className="brand"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            clearSearch();
          }}
        >
          <span className="brand-icon">
            <ChefHat size={23} />
          </span>
          <span>
            recipe<span className="brand-accent">finder</span>
          </span>
        </a>

        <nav>
          <button
            className={`nav-button ${!showSaved ? "active" : ""}`}
            onClick={() => setShowSaved(false)}
          >
            Discover
          </button>

          <button
            className={`nav-button ${showSaved ? "active" : ""}`}
            onClick={() => setShowSaved(true)}
          >
            <Bookmark size={16} />
            Saved
            <span className="saved-count">
              {savedRecipes.length}
            </span>
          </button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="hero-kicker">
            <Sparkles size={14} />
            YOUR NEXT MEAL STARTS HERE
          </span>

          <h1>
            Find a little
            <br />
            <em>food inspiration.</em>
          </h1>

          <p>
            Explore delicious recipes from around the world.
            Search, discover, and save the ones you'll love.
          </p>

          <form className="search-form" onSubmit={submitSearch}>
            <Search size={20} />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes… try chicken, pasta, curry"
              aria-label="Search recipes"
            />

            {query && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}

            <button className="search-submit" type="submit">
              Search
            </button>
          </form>

          <div className="hero-note">
            <span className="note-dot" />
            Fresh ideas for everyday cooking
          </div>
        </div>

        <div className="hero-art">
          <img
            src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg"
            alt="A freshly prepared meal"
          />

          <div className="floating-label">
            <span>✦</span> Made with love
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              {showSaved
                ? "YOUR PERSONAL COLLECTION"
                : "EXPLORE & GET INSPIRED"}
            </span>

            <h2>
              {showSaved
                ? "Saved recipes"
                : "What sounds delicious?"}
            </h2>
          </div>

          <span className="result-count">
            {visibleRecipes.length}{" "}
            {visibleRecipes.length === 1 ? "recipe" : "recipes"}
          </span>
        </div>

        {!showSaved && (
          <div className="category-row">
            <button
              className={`category-chip ${
                activeCategory === "All" ? "selected" : ""
              }`}
              onClick={() => chooseCategory("All")}
            >
              All recipes
            </button>

            {categories.slice(0, 9).map((category) => (
              <button
                key={category.idCategory}
                className={`category-chip ${
                  activeCategory === category.strCategory
                    ? "selected"
                    : ""
                }`}
                onClick={() => chooseCategory(category.strCategory)}
              >
                {category.strCategory}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <span className="loader" />
            <p>Finding something delicious…</p>
          </div>
        ) : error && !showSaved ? (
          <div className="empty-state">
            <UtensilsCrossed size={32} />
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="search-submit" onClick={clearSearch}>
              Try again
            </button>
          </div>
        ) : visibleRecipes.length ? (
          <div className="recipe-grid">
            {visibleRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                saved={savedIds.has(recipe.idMeal)}
                onToggleSave={toggleSave}
                onOpen={setSelectedRecipe}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Bookmark size={32} />

            <h3>
              {showSaved
                ? "No saved recipes yet"
                : "No recipes found"}
            </h3>

            <p>
              {showSaved
                ? "Tap the heart on any recipe to keep it here for later."
                : "Try another search or choose a different category."}
            </p>

            <button className="search-submit" onClick={clearSearch}>
              {showSaved ? "Explore recipes" : "Clear filters"}
            </button>
          </div>
        )}
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          <span className="brand-icon">
            <ChefHat size={18} />
          </span>
          <span>
            recipe<span className="brand-accent">finder</span>
          </span>
        </a>

        <p>Discover. Cook. Enjoy.</p>

        <span className="footer-credit">
          Powered by TheMealDB API
        </span>
      </footer>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          saved={savedIds.has(selectedRecipe.idMeal)}
          onClose={() => setSelectedRecipe(null)}
          onToggleSave={toggleSave}
        />
      )}
    </main>
  );
}
