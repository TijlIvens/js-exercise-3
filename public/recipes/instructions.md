Download het start project hier: 
Run: `npm install` om alle packages te downloaden
Run: `npm start` om de server te starten

Recepten app:
- Recepeten opzoeken
- Recepten opslaan in localStorage
- Opgeslagen recepten weergeven
- Details van een recept weergeven

Deel 1: Recepten opzoeken

Implementeer de search, als er op search wordt geklikt moet de search query worden uitgevoerd op de API. 
De resultaten moeten worden weergegeven in de list. 
De HTML van een recept item wordt hieronder weergegeven:

```html
<a href="/recipe.html?recipeId=52772">
    <div class="recipeBox">
        <img src="..." alt="...">
        <div class="recipeInfo">
            <h3>Teriyaki Chicken Casserole</h3>
        </div>
    </div>
</a>
```
Elk recept item moet een link zijn naar de recept pagina met de id van het recept meegegeven in de url. 
Als er geen recepten gevonden worden moet er een melding worden weergegeven: "No recipes found" in de list. (Maak zelf de nodige p tag nog aan)
Zorg ervoor dat de input terug wordt leeg gemaakt als er op search wordt geklikt.
Wanneer de app opstart moet er al een standaard query gedaan worden. (Bijvoorbeeld chicken)

Deel 2: Recepten opslagen

Voeg een like button toe aan de html van een recept item. Als er op de like button wordt geklikt moet het recept worden opgeslagen in localStorage. Als het recept al is opgeslagen moet de like button worden omgezet naar een unlike button en moet het recept worden verwijderd uit localStorage.

De HTML van de volledige recept item wordt hieronder weergegeven:

```html
<a href="/recipe.html?recipeId=52772">
    <div class="recipeBox">
        <img src="..." alt="...">
        <div class="recipeInfo">
            <h3>Teriyaki Chicken Casserole</h3>
            <button class="likeButton"><i class="fa-regular fa-heart"></i></button>
        </div>
    </div>
</a>
```

De class van de i in de like button moet: `fa-solid fa-heart` zijn als het recept is opgeslagen en `fa-regular fa-heart` zijn als het recept niet is opgeslagen. 

Deel 3: Opgeslagen recepten weergeven

Implementeer een toggle knop om de opgeslagen recepten weer te geven. Als er op de toggle knop wordt geklikt moet de opgeslagen recepten worden weergegeven. 

Haal alle id's op uit localStorage en voer de `getRecipeById` functie voor elk id. Zorg ervoor dat de cards voor de recepten juist worden toegevoegd. Maak gebruik van herbruikbare code.
Zorg ervoor dat een recipe terug uit de lijst verdwijnt als die unliked wordt. 

Deel 4: Recept details

Haal de details van het recept op via de id in de url. Gebruik de `getRecipeById` functie. 

Als je data hebt ontvangen dienen de volgende velden gevuld te worden:
- recipeTitle
- recipeImage
- recipeCategory: met volgende tekst: Category: <category>| Area: <area>
- recipeInstructions: vervang de \n door <br/> Zodat alle enters juist worden weergegeven
- ingredientsList: Je kan de ingrediënten en de hoeveelheden uit de data halen met de volgende code: 

```javascript
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
```
Alle ingrediënten en hoeveelheden moeten in een lijst worden weergegeven. 

Zorg ervoor dat de like button ook gelinkt is aan de like functionaliteit in localStorage.

Implementeer de go back knop.