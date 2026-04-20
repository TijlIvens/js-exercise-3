const onRecipeResponse = (recipeData) => {};

const getRecipeById = (id) => {
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`)
    .then((res) => res.json())
    .then(onRecipeResponse);
};
