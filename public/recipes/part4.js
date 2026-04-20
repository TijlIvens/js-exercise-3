// recipe.js [Part 4] Detail page
const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('recipeId');

document.getElementById('backButton').addEventListener('click', () => {
    history.back();
});

async function loadRecipe() {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`);
    const data = await res.json();
    const meal = data.meals[0];
    
    document.getElementById('recipeTitle').innerText = meal.strMeal;
    document.getElementById('recipeImage').src = meal.strMealThumb;
    document.getElementById('recipeCategory').innerText = `Category: ${meal.strCategory} | Area: ${meal.strArea}`;
    document.getElementById('recipeInstructions').innerText = meal.strInstructions;
    
    // Ingredients
    const list = document.getElementById('ingredientsList');
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim() !== '') {
            const li = document.createElement('li');
            li.innerText = `${measure} ${ingredient}`;
            list.appendChild(li);
        }
    }
}
loadRecipe();
