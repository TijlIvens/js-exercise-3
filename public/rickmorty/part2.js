// index.js [Part 2] Search
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

searchButton.addEventListener("click", () => {
    const query = searchInput.value;
    if(query) {
        searchCharacters(query);
    } else {
        fetchCharacters(1);
    }
});

async function searchCharacters(query) {
    try {
        const res = await fetch(`https://rickandmortyapi.com/api/character/?name=${query}`);
        const data = await res.json();
        
        if(data.error) {
            list.innerHTML = "<p>No characters found.</p>";
            prevButton.style.display = "none";
            nextButton.style.display = "none";
            return;
        }
        
        showCharacters(data.results);
        
        // Hide pagination for simplicity during search
        prevButton.style.display = "none";
        nextButton.style.display = "none";
    } catch(e) {
        console.error("Search failed");
    }
}
