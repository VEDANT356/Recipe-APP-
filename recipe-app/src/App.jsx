
import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import RecipeList from "./components/RecipeList";
import RecipeDetailsModal from "./components/RecipeDetailsModal";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 12; X
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem("recipeFavorites");
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "recipeFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const fetchRandomRecipes = async () => {
    try {
      setLoading(true);

      const requests = Array.from({ length: 12 }, () =>
        fetch(`${API_URL}/random.php`).then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch recipes");
          }
          return response.json();
        })
      );

      const results = await Promise.all(requests);

      const uniqueRecipes = [
        ...new Map(
          results
            .filter((result) => result.meals?.length)
            .map((result) => [
              result.meals[0].idMeal,
              result.meals[0],
            ])
        ).values(),
      ];

      setRecipes(uniqueRecipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreRecipes = async () => {
    try {
      setLoadMoreLoading(true);

      const requests = Array.from({ length: 6 }, () =>
        fetch(`${API_URL}/random.php`).then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch recipes");
          }
          return response.json();
        })
      );

      const results = await Promise.all(requests);

      const newRecipes = results
        .filter((result) => result.meals?.length)
        .map((result) => result.meals[0]);

      setRecipes((prev) => {
        const existingIds = new Set(
          prev.map((recipe) => recipe.idMeal)
        );

        const uniqueNewRecipes = newRecipes.filter(
          (recipe) => !existingIds.has(recipe.idMeal)
        );

        return [...prev, ...uniqueNewRecipes];
      });
    } catch (error) {
      console.error("Error loading more recipes:", error);
    } finally {
      setLoadMoreLoading(false);
    }
  };

  const searchRecipes = async () => {
    if (!search.trim()) {
      setShowFavorites(false);
      setActiveCategory("All");
      fetchRandomRecipes();
      return;
    }

    try {
      setLoading(true);
      setShowFavorites(false);
      setActiveCategory("All");

      const response = await fetch(
        `${API_URL}/search.php?s=${encodeURIComponent(search.trim())}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error searching recipes:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const getRecipeDetails = async (id) => {
    try {
      setModalLoading(true);
      setSelectedRecipe(null);

      const response = await fetch(
        `${API_URL}/lookup.php?i=${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipe details");
      }

      const data = await response.json();
      setSelectedRecipe(data.meals?.[0] || null);
    } catch (error) {
      console.error("Error fetching recipe details:", error);
      setSelectedRecipe(null);
    } finally {
      setModalLoading(false);
    }
  };

  const closeRecipeModal = () => {
    setSelectedRecipe(null);
    setModalLoading(false);
  };

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const alreadyFavorite = prev.some(
        (item) => item.idMeal === recipe.idMeal
      );

      return alreadyFavorite
        ? prev.filter((item) => item.idMeal !== recipe.idMeal)
        : [...prev, recipe];
    });
  };

  useEffect(() => {
    fetchRandomRecipes();
  }, []);

  const filteredRecipes =
    activeCategory === "All"
      ? recipes
      : recipes.filter(
        (recipe) =>
          recipe.strCategory?.toLowerCase() ===
          activeCategory.toLowerCase()
      );

  const displayedRecipes = showFavorites
    ? favorites
    : filteredRecipes;

  const canLoadMore =
    !showFavorites &&
    !search.trim() &&
    activeCategory === "All";

  return (
    <div className="app">
      <Navbar
        search={search}
        setSearch={setSearch}
        onSearch={searchRecipes}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
        favoritesCount={favorites.length}
      />

      <main>
        <Hero />

        {!showFavorites && (
          <CategoryFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        )}

        <RecipeList
          recipes={displayedRecipes}
          loading={loading && !showFavorites}
          showFavorites={showFavorites}
          onToggleFavorite={toggleFavorite}
          onGetRecipe={getRecipeDetails}
          favorites={favorites}
          onRetry={fetchRandomRecipes}
          onExplore={() => setShowFavorites(false)}
          onLoadMore={loadMoreRecipes}
          loadMoreLoading={loadMoreLoading}
          canLoadMore={canLoadMore}
        />
      </main>

      <RecipeDetailsModal
        recipe={selectedRecipe}
        loading={modalLoading}
        onClose={closeRecipeModal}
      />
    </div>
  );
}

export default App;
