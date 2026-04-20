const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const list = document.getElementById("list");
const toggleFavoritesButton = document.getElementById("toggleFavorites");

let currentMeals = [];
let showingFavorites = false;

searchButton.addEventListener("click", () => {
    showingFavorites = false;
    toggleFavoritesButton.innerText = "Show Favorites";
    fetchMeals(searchInput.value);
    searchInput.value = "";
});

searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        searchButton.click();
    }
});

toggleFavoritesButton.addEventListener("click", () => {
    showingFavorites = !showingFavorites;
    toggleFavoritesButton.innerText = showingFavorites ? "Show All Search Results" : "Show Favorites";
    
    if (showingFavorites) {
        showFavoriteMeals();
    } else {
        showMeals(currentMeals);
    }
});

async function fetchMeals(query) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await response.json();
        currentMeals = data.meals || [];
        showMeals(currentMeals);
    } catch(e) {
        console.error(e);
        list.innerHTML = "<p>Error loading recipes.</p>";
    }
}

function showMeals(meals) {
    list.innerHTML = "";
    if (!meals || meals.length === 0) {
        list.innerHTML = "<p>No recipes found.</p>";
        return;
    }
    
    meals.forEach(meal => {
        const isLiked = getIsRecipeLiked(meal.idMeal);
        const heartClass = isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart";

        const item = document.createElement("div");
        item.innerHTML = `
            <a href="/recipe.html?recipeId=${meal.idMeal}">
                <div class="recipeBox">
                    <img src="${meal.strMealThumb}/preview" alt="${meal.strMeal}">
                    <div class="recipeInfo">
                        <h3>${meal.strMeal}</h3>
                        <button class="likeToggle" data-id="${meal.idMeal}">
                            <i class="${heartClass}"></i>
                        </button>
                    </div>
                </div>
            </a>
        `;
        
        const likeBtn = item.querySelector('.likeToggle');
        likeBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            toggleLike(meal.idMeal);
            const icon = likeBtn.querySelector('i');
            icon.className = getIsRecipeLiked(meal.idMeal) ? "fa-solid fa-heart" : "fa-regular fa-heart";
        });
        
        list.appendChild(item);
    });
}

function getIsRecipeLiked(id) {
    const likes = JSON.parse(localStorage.getItem('likedRecipes') || '[]');
    return likes.includes(id);
}

function toggleLike(id) {
    let likes = JSON.parse(localStorage.getItem('likedRecipes') || '[]');
    if (likes.includes(id)) {
        likes = likes.filter(likedId => likedId !== id);
    } else {
        likes.push(id);
    }
    localStorage.setItem('likedRecipes', JSON.stringify(likes));
}

async function showFavoriteMeals() {
    list.innerHTML = "";
    const likes = JSON.parse(localStorage.getItem('likedRecipes') || '[]');
    if (likes.length === 0) {
        list.innerHTML = "<p>No favorites yet.</p>";
        return;
    }
    
    // Fetch all favorites concurrently
    const promises = likes.map(id => fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then(r => r.json()));
    const results = await Promise.all(promises);
    
    const favMeals = results.map(data => data.meals[0]).filter(m => m);
    showMeals(favMeals);
}

// Init
fetchMeals("chicken"); // load some defaults
