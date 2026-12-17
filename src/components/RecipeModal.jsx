import React, { useEffect, useState } from "react";
import { X, Heart, ExternalLink } from "lucide-react";

const API = "https://www.themealdb.com/api/json/v1/1";

export default function RecipeModal({ recipe, saved, onClose, onToggleSave }) {
  const [details, setDetails] = useState(recipe);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!recipe?.idMeal) return;
      setLoading(true);
      try {
        const response = await fetch(`${API}/lookup.php?i=${recipe.idMeal}`);
        const data = await response.json();
        if (active && data.meals?.[0]) setDetails(data.meals[0]);
      } catch {
        // The summary card remains visible if detailed lookup is unavailable.
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [recipe]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const ingredients = Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const ingredient = details[`strIngredient${n}`]?.trim();
    const measure = details[`strMeasure${n}`]?.trim();
    return ingredient ? `${measure ? `${measure} ` : ""}${ingredient}` : null;
  }).filter(Boolean);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="recipe-modal" role="dialog" aria-modal="true" aria-label={details.strMeal}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <img className="modal-image" src={details.strMealThumb} alt={details.strMeal} />
        <div className="modal-body">
          <div className="modal-title-row">
            <div><span className="eyebrow">{details.strArea || "World"} cuisine · {details.strCategory || "Recipe"}</span><h2>{details.strMeal}</h2></div>
            <button className={`save-button modal-save ${saved ? "is-saved" : ""}`} onClick={() => onToggleSave(recipe)} aria-label="Toggle bookmark"><Heart fill={saved ? "currentColor" : "none"} /></button>
          </div>
          {loading && <p className="muted">Loading recipe details…</p>}
          <h3>Ingredients</h3>
          <ul className="ingredient-list">{ingredients.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>Instructions</h3>
          <p className="instructions">{details.strInstructions || "Detailed instructions are not available for this recipe."}</p>
          {details.strYoutube && <a className="youtube-link" href={details.strYoutube} target="_blank" rel="noreferrer">Watch preparation video <ExternalLink size={15} /></a>}
        </div>
      </section>
    </div>
  );
}
