import { useCallback, useEffect, useState } from "react";

const API = "https://www.themealdb.com/api/json/v1/1";

export function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const searchRecipes = useCallback(async (query = "") => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API}/search.php?s=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error("Unable to connect to the recipe service.");
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError("We couldn't load recipes. Please check your internet connection and try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const response = await fetch(`${API}/categories.php`);
      if (!response.ok) throw new Error("Category request failed");
      const data = await response.json();
      setCategories(data.categories || []);
    } catch {
      setCategories([]);
    }
  }, []);

  const loadByCategory = useCallback(async (category) => {
    if (!category || category === "All") return searchRecipes("");
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API}/filter.php?c=${encodeURIComponent(category)}`);
      if (!response.ok) throw new Error("Unable to load this category.");
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch {
      setError("This category could not be loaded. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, [searchRecipes]);

  useEffect(() => {
    searchRecipes("");
    loadCategories();
  }, [searchRecipes, loadCategories]);

  return { recipes, categories, loading, error, searchRecipes, loadByCategory };
}
