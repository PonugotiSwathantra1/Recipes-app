
import React, { useState } from "react";
import "./MealFinder.css"; // import CSS file

export default function MealFinder() {
  const [ingredient, setIngredient] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [longMealMessage, setLongMealMessage] = useState("");

  const fetchMeals = async () => {
    if (!ingredient) return;
    setLoading(true);
    setLongMealMessage("");
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      let fetchedMeals = data.meals || [];

      if (fetchedMeals.length === 0) {
        setMeals([]);
      } else {
        // Simulate quick vs long meals.
        const quickMeals = fetchedMeals.filter(
          (meal) => meal.strMeal.length <= 20
        );

        if (quickMeals.length === 0) {
          setLongMealMessage(
            "These meals take more than 30 minutes. I can only give you quick recipes."
          );
          setMeals([]);
        } else {
          setMeals(quickMeals);
        }
      }
    } catch (error) {
      console.error("Error fetching meals:", error);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">🍳 Taylor's Quick Meal Finder</h1>
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Enter an ingredient (e.g. chicken, rice, fish)"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
        />
        <button
          onClick={fetchMeals}
          disabled={loading}
          className="search-button"
        >
          {loading ? "Searching..." : "Find Meals"}
        </button>
      </div>

      {longMealMessage && <p className="warning-message">{longMealMessage}</p>}

      {meals.length === 0 && !loading && !longMealMessage && (
        <p className="no-results">No meals found. Try another ingredient.</p>
      )}

      <div className="meals-grid">
        {meals.map((meal) => (
          <div key={meal.idMeal} className="meal-card">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="meal-image"
            />
            <div className="meal-info">
              <h2 className="meal-title">{meal.strMeal}</h2>
              <span className="quick-meal-badge">Quick Meal</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
