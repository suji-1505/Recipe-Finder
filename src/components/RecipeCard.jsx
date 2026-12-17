import React from "react";
import { Heart, ArrowUpRight } from "lucide-react";

export default function RecipeCard({ recipe, saved, onToggleSave, onOpen }) {
  return (
    <article className="recipe-card">
      <button className={`save-button ${saved ? "is-saved" : ""}`} onClick={() => onToggleSave(recipe)} aria-label={saved ? "Remove bookmark" : "Save recipe"}>
        <Heart size={18} fill={saved ? "currentColor" : "none"} />
      </button>
      <button className="image-button" onClick={() => onOpen(recipe)} aria-label={`View ${recipe.strMeal}`}>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} loading="lazy" />
      </button>
      <div className="recipe-card-content">
        <span className="eyebrow">{recipe.strArea || "World"} cuisine</span>
        <h3>{recipe.strMeal}</h3>
        <button className="text-link" onClick={() => onOpen(recipe)}>View recipe <ArrowUpRight size={15} /></button>
      </div>
    </article>
  );
}
