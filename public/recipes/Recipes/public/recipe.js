const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('recipeId');
const likeButton = document.getElementById('likeButton');
const heartIcon = document.getElementById('heartIcon');

document.getElementById('backButton').addEventListener('click', () => {
    history.back();
});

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

function updateLikeUI() {
    if (getIsRecipeLiked(recipeId)) {
        heartIcon.className = "fa-solid fa-heart";
    } else {
        heartIcon.className = "fa-regular fa-heart";
    }
}

likeButton.addEventListener('click', () => {
    if(!recipeId) return;
    toggleLike(recipeId);
    updateLikeUI();
});

async function loadRecipe() {
    if(!recipeId) return;
    
    updateLikeUI();
    
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`);
        const data = await res.json();
        const meal = data.meals[0];
        
        document.getElementById('recipeTitle').innerText = meal.strMeal;
        document.getElementById('recipeImage').src = meal.strMealThumb;
        document.getElementById('recipeCategory').innerText = `Category: ${meal.strCategory} | Area: ${meal.strArea}`;
        
        // Handle instructions with line breaks
        document.getElementById('recipeInstructions').innerHTML = meal.strInstructions.replace(/\n/g, '<br/>');
        
        const list = document.getElementById('ingredientsList');
        // TheMealDB has up to 20 ingredients
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ingredient && ingredient.trim() !== '') {
                const li = document.createElement('li');
                li.innerText = `${measure} ${ingredient}`;
                list.appendChild(li);
            }
        }
    } catch(e) {
        console.error(e);
        document.getElementById('recipeTitle').innerText = "Error loading recipe";
    }
}

loadRecipe();
