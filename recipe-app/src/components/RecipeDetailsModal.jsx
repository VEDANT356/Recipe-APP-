
import "./RecipeDetailsModal.css";

function RecipeDetailsModal({ recipe, loading, onClose }) {
    if (!loading && !recipe) return null;

    const ingredients = recipe
        ? Array.from({ length: 20 }, (_, index) => ({
              ingredient: recipe[`strIngredient${index + 1}`],
              measure: recipe[`strMeasure${index + 1}`],
          })).filter((item) => item.ingredient?.trim())
        : [];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="recipe-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-modal" onClick={onClose}>
                    ×
                </button>

                {loading ? (
                    <div className="modal-loading">
                        <div className="spinner"></div>
                        <p>Loading recipe...</p>
                    </div>
                ) : (
                    <>
                        <img
                            className="modal-image"
                            src={recipe.strMealThumb}
                            alt={recipe.strMeal}
                        />

                        <div className="modal-content">
                            <span className="modal-category">
                                {recipe.strArea} • {recipe.strCategory}
                            </span>

                            <h2>{recipe.strMeal}</h2>

                            <h3>Ingredients</h3>

                            <div className="ingredients-list">
                                {ingredients.map((item, index) => (
                                    <div className="ingredient" key={index}>
                                        <span>{item.ingredient}</span>
                                        <span>{item.measure}</span>
                                    </div>
                                ))}
                            </div>

                            <h3>Instructions</h3>

                            <p className="instructions">
                                {recipe.strInstructions}
                            </p>

                            {recipe.strYoutube && (
                                <a
                                    className="youtube-button"
                                    href={recipe.strYoutube}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Watch on YouTube
                                </a>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default RecipeDetailsModal;
