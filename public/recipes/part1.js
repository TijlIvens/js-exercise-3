// index.js [Part 1]
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const list = document.getElementById("list");

searchButton.addEventListener("click", () => {
    fetchMeals(searchInput.value);
    searchInput.value = "";
});

async function fetchMeals(query) {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await response.json();
    showMeals(data.meals);
}

function showMeals(meals) {
    list.innerHTML = "";
    if (!meals) {
        list.innerHTML = "<p>No recipes found.</p>";
        return;
    }
    
    meals.forEach(meal => {
        const item = document.createElement("div");
        item.innerHTML = `
            <a href="/recipe.html?recipeId=${meal.idMeal}">
                <div class="recipeBox">
                    <img src="${meal.strMealThumb}/preview" alt="${meal.strMeal}">
                    <div class="recipeInfo">
                        <h3>${meal.strMeal}</h3>
                    </div>
                </div>
            </a>
        `;
        list.appendChild(item);
    });
}
