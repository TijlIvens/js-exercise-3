// index.js [Part 1]
const list = document.getElementById("list");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

let currentPage = 1;

async function fetchCharacters(page) {
    const res = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}`);
    const data = await res.json();
    showCharacters(data.results);
    
    // Simple pagination logic
    prevButton.disabled = !data.info.prev;
    nextButton.disabled = !data.info.next;
}

function showCharacters(chars) {
    list.innerHTML = "";
    if (!chars) return;
    
    chars.forEach(char => {
        const item = document.createElement("div");
        item.innerHTML = `
            <div class="charBox">
                <a href="/character.html?id=${char.id}">
                    <img src="${char.image}" alt="${char.name}">
                    <div class="charInfo">
                        <h3>${char.name}</h3>
                        <p><span class="status ${char.status}"></span>${char.status} - ${char.species}</p>
                    </div>
                </a>
            </div>
        `;
        list.appendChild(item);
    });
}

// Initial fetch
fetchCharacters(currentPage);

nextButton.addEventListener("click", () => {
    currentPage++;
    fetchCharacters(currentPage);
});
prevButton.addEventListener("click", () => {
    currentPage--;
    fetchCharacters(currentPage);
});
