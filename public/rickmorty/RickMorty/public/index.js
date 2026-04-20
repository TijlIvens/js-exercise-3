const list = document.getElementById("list");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const toggleBookmarksButton = document.getElementById("toggleBookmarks");
const paginationDiv = document.getElementById("pagination");

let currentPage = 1;
let showingBookmarks = false;

async function fetchCharacters(page) {
    try {
        const res = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}`);
        const data = await res.json();
        showCharacters(data.results);
        
        prevButton.disabled = !data.info.prev;
        nextButton.disabled = !data.info.next;
        paginationDiv.style.display = "flex";
    } catch(e) {
        console.error(e);
    }
}

async function searchCharacters(query) {
    try {
        const res = await fetch(`https://rickandmortyapi.com/api/character/?name=${query}`);
        const data = await res.json();
        
        if(data.error) {
            list.innerHTML = "<p>No characters found.</p>";
            paginationDiv.style.display = "none";
            return;
        }
        
        showCharacters(data.results);
        paginationDiv.style.display = "none";
    } catch(e) {
        console.error("Search failed");
    }
}

async function fetchBookmarks() {
    const marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
    if(marks.length === 0) {
        list.innerHTML = "<p>No bookmarks saved yet.</p>";
        paginationDiv.style.display = "none";
        return;
    }
    
    try {
        // Fetch specific characters e.g. /api/character/1,2,3
        const res = await fetch(`https://rickandmortyapi.com/api/character/${marks.join(',')}`);
        let data = await res.json();
        
        // Wrap in array if only one object returned
        if(!Array.isArray(data)) data = [data]; 
        
        showCharacters(data);
        paginationDiv.style.display = "none";
    } catch(e) {
        console.error("Bookmarks fetch failed");
    }
}

function showCharacters(chars) {
    list.innerHTML = "";
    if (!chars) return;
    
    chars.forEach(char => {
        const isBookmarked = getIsBookmarked(char.id);
        const iconClass = isBookmarked ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
        
        const item = document.createElement("div");
        item.innerHTML = `
            <div class="charBox">
                <button class="bookmarkBtn" data-id="${char.id}">
                    <i class="${iconClass}"></i>
                </button>
                <a href="/character.html?id=${char.id}">
                    <img src="${char.image}" alt="${char.name}">
                    <div class="charInfo">
                        <h3>${char.name}</h3>
                        <p><span class="status ${char.status}"></span>${char.status} - ${char.species}</p>
                    </div>
                </a>
            </div>
        `;
        
        const btn = item.querySelector('.bookmarkBtn');
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleBookmark(char.id);
            btn.querySelector('i').className = getIsBookmarked(char.id) ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
            
            // Auto remove if we are in bookarks view
            if(showingBookmarks && !getIsBookmarked(char.id)) {
                item.remove();
                if(list.children.length === 0) {
                     list.innerHTML = "<p>No bookmarks saved yet.</p>";
                }
            }
        });
        
        list.appendChild(item);
    });
}

function getIsBookmarked(id) {
    const marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
    return marks.includes(id);
}

function toggleBookmark(id) {
    let marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
    if (marks.includes(id)) {
        marks = marks.filter(m => m !== id);
    } else {
        marks.push(id);
    }
    localStorage.setItem('bookmarkedChars', JSON.stringify(marks));
}

// Events
nextButton.addEventListener("click", () => {
    currentPage++;
    fetchCharacters(currentPage);
});

prevButton.addEventListener("click", () => {
    currentPage--;
    fetchCharacters(currentPage);
});

searchButton.addEventListener("click", () => {
    showingBookmarks = false;
    toggleBookmarksButton.innerText = "Show Bookmarks";
    const query = searchInput.value;
    if(query) {
        searchCharacters(query);
    } else {
        fetchCharacters(currentPage);
    }
    searchInput.value = "";
});

searchInput.addEventListener("keyup", (e) => {
    if(e.key === "Enter") searchButton.click();
});

toggleBookmarksButton.addEventListener("click", () => {
    showingBookmarks = !showingBookmarks;
    toggleBookmarksButton.innerText = showingBookmarks ? "Show All Characters" : "Show Bookmarks";
    
    if(showingBookmarks) {
        fetchBookmarks();
    } else {
        fetchCharacters(currentPage);
    }
});

// Init
fetchCharacters(currentPage);
