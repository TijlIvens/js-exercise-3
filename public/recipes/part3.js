// index.js [Part 3] Show Favorites
const toggleFavoritesButton = document.getElementById("toggleFavorites");
let showingFavorites = false;

toggleFavoritesButton.addEventListener("click", () => {
    showingFavorites = !showingFavorites;
    toggleFavoritesButton.innerText = showingFavorites ? "Show All Search Results" : "Show Favorites";
    
    if (showingFavorites) {
        showFavoriteMeals();
    } else {
        list.innerHTML = "<p>Use search to find recipes</p>"; // Or show previously searched meals
    }
});

async function showFavoriteMeals() {
    list.innerHTML = "";
    const likes = JSON.parse(localStorage.getItem('likedRecipes') || '[]');
    if (likes.length === 0) {
        list.innerHTML = "<p>No favorites yet.</p>";
        return;
    }
    
    for (const id of likes) {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        // create and append node, similar to showMeals logic but for a single meal
        if (data.meals && data.meals[0]) {
             // To simplify, you could store currentMeals and just filter, 
             // but here we fetch because they might not be in the search anymore.
             // See solution for a clean implementation.
        }
    }
}
