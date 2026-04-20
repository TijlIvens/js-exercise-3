const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const basePath = path.join(__dirname, 'public', 'recipes');
const solutionPath = path.join(basePath, 'Recipes');
const startPath = path.join(basePath, 'start');

// Helper to write files
function write(filePath, content) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content.trim() + '\n');
}

const packageJson = `{
  "name": "recipes",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "light-server -p 4005 -s public/ -o -w \\"public/**/*.js, public/**/*.html, public/**/*.css\\""
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
    "light-server": "^2.9.1"
  }
}`;

const stylesCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f8fafc; color: #334155; }
header { padding: 1.5rem; background: #fff; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); text-align: center; }
.search-container { padding: 2rem; display: flex; justify-content: center; gap: 0.5rem; }
input { padding: 0.75rem 1rem; border: 1px solid #cbd5e1; border-radius: 9999px; outline: none; min-width: 300px; font-size: 1rem; }
button { padding: 0.75rem 1.5rem; background: #3b82f6; color: white; border: none; border-radius: 9999px; cursor: pointer; font-size: 1rem; transition: background 0.2s; }
button:hover { background: #2563eb; }
.controls { display: flex; justify-content: center; margin-bottom: 2rem; }
#list { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; padding: 0 2rem 2rem; max-width: 1200px; margin: 0 auto; }
.recipeBox { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); transition: transform 0.2s; cursor: pointer; display: flex; flex-direction: column; }
.recipeBox:hover { transform: translateY(-4px); }
.recipeBox img { width: 100%; height: 200px; object-fit: cover; }
.recipeInfo { padding: 1rem; display: flex; justify-content: space-between; align-items: center; }
.recipeInfo h3 { font-size: 1.1rem; color: #1e293b; }
.recipeInfo button { background: none; color: #ef4444; padding: 0.5rem; }
.recipeInfo button:hover { background: #fee2e2; }
a { text-decoration: none; color: inherit; }

/* Detail page */
.recipe-detail { max-width: 800px; margin: 2rem auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
.recipe-detail img { width: 100%; height: 400px; object-fit: cover; }
.detail-content { padding: 2rem; }
.tags { margin: 1rem 0; color: #64748b; font-size: 0.9rem; }
.ingredients { margin: 1.5rem 0; }
.ingredients ul { list-style: inside; margin-top: 0.5rem; }
.instructions { margin-top: 1.5rem; line-height: 1.6; }
.actions { margin-top: 1rem; }
`;

const indexHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Recipe Finder</title>
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
</head>
<body>
  <header>
    <h1>Recipe Finder</h1>
  </header>
  <main>
    <div class="search-container">
      <input type="text" id="searchInput" placeholder="Search for a recipe (e.g., Arrabiata)">
      <button id="searchButton"><i class="fa-solid fa-search"></i> Search</button>
    </div>
    <div class="controls">
      <button id="toggleFavorites">Show Favorites</button>
    </div>
    <div id="list"></div>
  </main>
  <script src="index.js"></script>
</body>
</html>
`;

const recipeHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Recipe Detail</title>
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
</head>
<body>
  <header>
    <button id="backButton"><i class="fa-solid fa-arrow-left"></i> Back</button>
    <h1 id="recipeTitle">Loading...</h1>
  </header>
  <main>
    <div class="recipe-detail">
      <img id="recipeImage" src="" alt="">
      <div class="detail-content">
        <div class="actions">
          <button id="likeButton"><i id="heartIcon" class="fa-regular fa-heart"></i> Like</button>
        </div>
        <p class="tags" id="recipeCategory"></p>
        <div class="ingredients">
          <h3>Ingredients</h3>
          <ul id="ingredientsList"></ul>
        </div>
        <div class="instructions">
          <h3>Instructions</h3>
          <p id="recipeInstructions"></p>
        </div>
      </div>
    </div>
  </main>
  <script src="recipe.js"></script>
</body>
</html>
`;


const part1Js = `
// index.js [Part 1]
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const list = document.getElementById("list");

searchButton.addEventListener("click", () => {
    fetchMeals(searchInput.value);
    searchInput.value = "";
});

async function fetchMeals(query) {
    const response = await fetch(\`https://www.themealdb.com/api/json/v1/1/search.php?s=\${query}\`);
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
        item.innerHTML = \`
            <a href="/recipe.html?recipeId=\${meal.idMeal}">
                <div class="recipeBox">
                    <img src="\${meal.strMealThumb}/preview" alt="\${meal.strMeal}">
                    <div class="recipeInfo">
                        <h3>\${meal.strMeal}</h3>
                    </div>
                </div>
            </a>
        \`;
        list.appendChild(item);
    });
}
`;

const part2Js = `
// index.js [Part 2] Add Like functionality to list items
// (Replace innerHTML in showMeals with this)
function showMeals(meals) {
    list.innerHTML = "";
    if (!meals) return;
    
    meals.forEach(meal => {
        const isLiked = getIsRecipeLiked(meal.idMeal);
        const heartClass = isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart";

        const item = document.createElement("div");
        item.innerHTML = \`
            <a href="/recipe.html?recipeId=\${meal.idMeal}">
                <div class="recipeBox">
                    <img src="\${meal.strMealThumb}/preview" alt="\${meal.strMeal}">
                    <div class="recipeInfo">
                        <h3>\${meal.strMeal}</h3>
                        <button class="likeToggle" data-id="\${meal.idMeal}">
                            <i class="\${heartClass}"></i>
                        </button>
                    </div>
                </div>
            </a>
        \`;
        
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
`;

const part3Js = `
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
        const res = await fetch(\`https://www.themealdb.com/api/json/v1/1/lookup.php?i=\${id}\`);
        const data = await res.json();
        // create and append node, similar to showMeals logic but for a single meal
        if (data.meals && data.meals[0]) {
             // To simplify, you could store currentMeals and just filter, 
             // but here we fetch because they might not be in the search anymore.
             // See solution for a clean implementation.
        }
    }
}
`;

const part4Js = `
// recipe.js [Part 4] Detail page
const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('recipeId');

document.getElementById('backButton').addEventListener('click', () => {
    history.back();
});

async function loadRecipe() {
    const res = await fetch(\`https://www.themealdb.com/api/json/v1/1/lookup.php?i=\${recipeId}\`);
    const data = await res.json();
    const meal = data.meals[0];
    
    document.getElementById('recipeTitle').innerText = meal.strMeal;
    document.getElementById('recipeImage').src = meal.strMealThumb;
    document.getElementById('recipeCategory').innerText = \`Category: \${meal.strCategory} | Area: \${meal.strArea}\`;
    document.getElementById('recipeInstructions').innerText = meal.strInstructions;
    
    // Ingredients
    const list = document.getElementById('ingredientsList');
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[\`strIngredient\${i}\`];
        const measure = meal[\`strMeasure\${i}\`];
        if (ingredient && ingredient.trim() !== '') {
            const li = document.createElement('li');
            li.innerText = \`\${measure} \${ingredient}\`;
            list.appendChild(li);
        }
    }
}
loadRecipe();
`;

// Solution index.js
const solutionIndexJs = `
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
        const response = await fetch(\`https://www.themealdb.com/api/json/v1/1/search.php?s=\${query}\`);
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
        item.innerHTML = \`
            <a href="/recipe.html?recipeId=\${meal.idMeal}">
                <div class="recipeBox">
                    <img src="\${meal.strMealThumb}/preview" alt="\${meal.strMeal}">
                    <div class="recipeInfo">
                        <h3>\${meal.strMeal}</h3>
                        <button class="likeToggle" data-id="\${meal.idMeal}">
                            <i class="\${heartClass}"></i>
                        </button>
                    </div>
                </div>
            </a>
        \`;
        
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
    const promises = likes.map(id => fetch(\`https://www.themealdb.com/api/json/v1/1/lookup.php?i=\${id}\`).then(r => r.json()));
    const results = await Promise.all(promises);
    
    const favMeals = results.map(data => data.meals[0]).filter(m => m);
    showMeals(favMeals);
}

// Init
fetchMeals("chicken"); // load some defaults
`;

// Solution recipe.js
const solutionRecipeJs = `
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
        const res = await fetch(\`https://www.themealdb.com/api/json/v1/1/lookup.php?i=\${recipeId}\`);
        const data = await res.json();
        const meal = data.meals[0];
        
        document.getElementById('recipeTitle').innerText = meal.strMeal;
        document.getElementById('recipeImage').src = meal.strMealThumb;
        document.getElementById('recipeCategory').innerText = \`Category: \${meal.strCategory} | Area: \${meal.strArea}\`;
        
        // Handle instructions with line breaks
        document.getElementById('recipeInstructions').innerHTML = meal.strInstructions.replace(/\\n/g, '<br/>');
        
        const list = document.getElementById('ingredientsList');
        // TheMealDB has up to 20 ingredients
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[\`strIngredient\${i}\`];
            const measure = meal[\`strMeasure\${i}\`];
            if (ingredient && ingredient.trim() !== '') {
                const li = document.createElement('li');
                li.innerText = \`\${measure} \${ingredient}\`;
                list.appendChild(li);
            }
        }
    } catch(e) {
        console.error(e);
        document.getElementById('recipeTitle').innerText = "Error loading recipe";
    }
}

loadRecipe();
`;


// --- GENERATE ALL RECIPES FILES ---

// Start project (empty scripts)
write(path.join(startPath, 'package.json'), packageJson);
write(path.join(startPath, 'public', 'index.html'), indexHtml);
write(path.join(startPath, 'public', 'recipe.html'), recipeHtml);
write(path.join(startPath, 'public', 'styles.css'), stylesCss);
write(path.join(startPath, 'public', 'index.js'), '// Write your index.js code here\n');
write(path.join(startPath, 'public', 'recipe.js'), '// Write your recipe.js code here\n');

// Solution project
write(path.join(solutionPath, 'package.json'), packageJson);
write(path.join(solutionPath, 'public', 'index.html'), indexHtml);
write(path.join(solutionPath, 'public', 'recipe.html'), recipeHtml);
write(path.join(solutionPath, 'public', 'styles.css'), stylesCss);
write(path.join(solutionPath, 'public', 'index.js'), solutionIndexJs);
write(path.join(solutionPath, 'public', 'recipe.js'), solutionRecipeJs);

// Parts snippets
write(path.join(basePath, 'part1.js'), part1Js);
write(path.join(basePath, 'part2.js'), part2Js);
write(path.join(basePath, 'part3.js'), part3Js);
write(path.join(basePath, 'part4.js'), part4Js);

// Create Zips
console.log("Creating SetupRecipes.zip...");
execSync('zip -r -q SetupRecipes.zip .', { cwd: startPath });
// Move zip out
fs.renameSync(path.join(startPath, 'SetupRecipes.zip'), path.join(basePath, 'SetupRecipes.zip'));

console.log("Creating SolutionRecipes.zip...");
execSync('zip -r -q SolutionRecipes.zip .', { cwd: solutionPath });
fs.renameSync(path.join(solutionPath, 'SolutionRecipes.zip'), path.join(basePath, 'SolutionRecipes.zip'));

console.log("Recipes setup complete.");
