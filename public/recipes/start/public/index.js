const onSearchRecipeResponse = (recipeData) => {};

const searchRecipes = (query) => {
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    .then((res) => res.json())
    .then(onSearchRecipeResponse);
};

const onRecipeByIdResponse = (recipeData) => {};

const getRecipeById = (id) => {
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`)
    .then((res) => res.json())
    .then(onRecipeResponse);
};
