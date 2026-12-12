
import "./RecipeSkeleton.css";

function RecipeSkeleton() {
    return (
        <article className="recipe-card skeleton-card">
            <div className="skeleton-image"></div>

            <div className="skeleton-content">
                <div className="skeleton-title"></div>
                <div className="skeleton-meta"></div>
                <div className="skeleton-button"></div>
            </div>
        </article>
    );
}

export default RecipeSkeleton;
