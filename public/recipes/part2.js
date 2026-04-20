// index.js [Part 2] Add Like functionality to list items
// (Replace innerHTML in showMeals with this)
function showMeals(meals) {
    list.innerHTML = "";
    if (!meals) return;
    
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
            e.preventDefault(); // Prevent navigating to detail page
            toggleLike(meal.idMeal);
            // Quick visual update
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
