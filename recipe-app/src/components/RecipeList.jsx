
import "./RecipeList.css";
import RecipeCard from "./RecipeCard";
import RecipeSkeleton from "./RecipeSkeleton";

function RecipeList({
    recipes,
    loading,
    showFavorites,
    onToggleFavorite,
    onGetRecipe,
    favorites,
    onRetry,
    onExplore,
    currentPage,
    totalPages,
    onPageChange,
}) {
    if (loading) {
        return (
            <div className="recipe-grid">
                {Array.from({ length: 6 }).map((_, index) => (
                    <RecipeSkeleton key={index} />
                ))}
            </div>
        );
    }

    if (recipes.length === 0) {
        return (
            <div className="empty-state">
                <h2>
                    {showFavorites
                        ? "No Favorites Yet"
                        : "No Recipes Found"}
                </h2>

                <p>
                    {showFavorites
                        ? "Save your favorite recipes to see them here."
                        : "Try searching for another recipe or explore something new."}
                </p>

                <button onClick={showFavorites ? onExplore : onRetry}>
                    {showFavorites ? "Explore Recipes" : "Try Again"}
                </button>
            </div>
        );
    }

    return (
        <>
            {showFavorites && (
                <div className="favorites-heading">
                    <h2>Your Favorite Recipes</h2>
                    <p>{recipes.length} saved recipes</p>
                </div>
            )}

            <div className="recipe-grid">
                {recipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.idMeal}
                        recipe={recipe}
                        isFavorite={favorites.some(
                            (item) => item.idMeal === recipe.idMeal
                        )}
                        onToggleFavorite={onToggleFavorite}
                        onGetRecipe={onGetRecipe}
                    />
                ))}
            </div>

            {!showFavorites && totalPages > 1 && (
                <div className="pagination">
                    <button
                        className="pagination-arrow"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        ‹ Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                        (page) => (
                            <button
                                key={page}
                                className={`pagination-number ${
                                    currentPage === page ? "active" : ""
                                }`}
                                onClick={() => onPageChange(page)}
                            >
                                {page}
                            </button>
                        )
                    )}

                    <button
                        className="pagination-arrow"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next ›
                    </button>
                </div>
            )}
        </>
    );
}

export default RecipeList;
