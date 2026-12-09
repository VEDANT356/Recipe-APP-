import "./Navbar.css";

function Navbar({
    search,
    setSearch,
    onSearch,
    showFavorites,
    setShowFavorites,
    favoritesCount,
}) {
    return (
        <nav className="navbar">
            <div className="logo">
                <span>♨</span> Recipe <b>App</b>
            </div>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search for a recipe..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") onSearch();
                    }}
                />

                <button onClick={onSearch}>Search</button>
            </div>

            <button
                className="favorites"
                onClick={() => setShowFavorites(!showFavorites)}
            >
                <span>{showFavorites ? "♥" : "♡"}</span>
                {showFavorites ? "All Recipes" : "Favorites"}

                {favoritesCount > 0 && (
                    <strong>{favoritesCount}</strong>
                )}
            </button>
        </nav>
    );
}

export default Navbar;
