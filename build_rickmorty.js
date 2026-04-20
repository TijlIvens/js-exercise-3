const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const basePath = path.join(__dirname, 'public', 'rickmorty');
const solutionPath = path.join(basePath, 'RickMorty');
const startPath = path.join(basePath, 'start');

function write(filePath, content) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content.trim() + '\n');
}

const packageJson = `{
  "name": "rickmorty",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "light-server -p 4006 -s public/ -o -w \\"public/**/*.js, public/**/*.html, public/**/*.css\\""
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
    "light-server": "^2.9.1"
  }
}`;

const stylesCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Avenir Next', 'Helvetica Neue', sans-serif; background: #272b33; color: white; }
header { padding: 2rem; text-align: center; background: #202329; margin-bottom: 2rem; }
h1 { color: #facc15; font-size: 2.5rem; text-transform: uppercase; letter-spacing: 2px; }

.search-container { display: flex; justify-content: center; gap: 1rem; margin-bottom: 1.5rem; }
input { padding: 0.75rem 1.5rem; border-radius: 8px; border: none; font-size: 1rem; width: 300px; background: #3c3e44; color: white; }
input:focus { outline: 2px solid #facc15; }
button { padding: 0.75rem 1.5rem; border-radius: 8px; border: none; background: #facc15; color: #202329; font-weight: bold; cursor: pointer; transition: background 0.2s; font-size: 1rem; }
button:hover { background: #eab308; }

.controls { text-align: center; margin-bottom: 2rem; }

#list { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; max-width: 1200px; margin: 0 auto; padding: 0 2rem 2rem; }

.charBox { background: #3c3e44; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s; position: relative; }
.charBox:hover { transform: scale(1.02); box-shadow: 0 10px 20px rgba(0,0,0,0.5); }
.charBox img { width: 100%; height: 280px; object-fit: cover; }
.charInfo { padding: 1rem; }
.charInfo h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
.charInfo p { color: #9ca3af; font-size: 0.9rem; }

.status { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 5px; }
.status.Alive { background: #55cc44; }
.status.Dead { background: #d63d2e; }
.status.unknown { background: #9e9e9e; }

.bookmarkBtn { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); padding: 0.5rem; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer; border: none; }
.bookmarkBtn:hover { background: rgba(0,0,0,0.8); }

a { text-decoration: none; color: inherit; }

/* Detail Page */
.detail-container { max-width: 800px; margin: 0 auto 3rem; background: #3c3e44; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; md:flex-row; }
.detail-header { display: flex; align-items: center; background: #202329; padding: 1rem 2rem; gap: 1rem; }
.detail-img { width: 100%; max-height: 400px; object-fit: cover; }
.detail-info { padding: 2rem; }
.detail-info .label { color: #9ca3af; font-size: 0.9rem; margin-top: 1rem; }
.detail-info .value { font-size: 1.2rem; margin-bottom: 0.5rem; }

/* Pagination */
.pagination { display: flex; justify-content: center; gap: 1rem; margin-bottom: 3rem; }
`;

const indexHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Rick and Morty Explorer</title>
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
</head>
<body>
  <header>
    <h1>Rick & Morty</h1>
  </header>
  <main>
    <div class="search-container">
      <input type="text" id="searchInput" placeholder="Search characters...">
      <button id="searchButton"><i class="fa-solid fa-search"></i> Search</button>
    </div>
    
    <div class="controls">
      <button id="toggleBookmarks">Show Bookmarks</button>
    </div>
    
    <div id="list"></div>
    
    <div class="pagination" id="pagination">
      <button id="prevButton" disabled>Previous</button>
      <button id="nextButton">Next</button>
    </div>
  </main>
  <script src="index.js"></script>
</body>
</html>
`;

const characterHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Character Detail</title>
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
</head>
<body>
  <div class="detail-header">
    <button id="backButton"><i class="fa-solid fa-arrow-left"></i> Back</button>
    <h2 id="charNameHeader">Loading...</h2>
  </div>
  <main style="padding: 2rem;">
    <div class="detail-container">
      <img id="charImage" class="detail-img" src="" alt="">
      <div class="detail-info">
        <button id="bookmarkButton" style="float:right;"><i id="bookmarkIcon" class="fa-regular fa-bookmark"></i> Bookmark</button>
        
        <div class="label">Status & Species</div>
        <div class="value"><span id="charStatusIcon" class="status"></span><span id="charStatus"></span> - <span id="charSpecies"></span></div>
        
        <div class="label">Last known location:</div>
        <div class="value" id="charLocation"></div>
        
        <div class="label">Origin:</div>
        <div class="value" id="charOrigin"></div>
        
        <div class="label">Number of Episodes:</div>
        <div class="value" id="charEpisodesCount"></div>
      </div>
    </div>
  </main>
  <script src="character.js"></script>
</body>
</html>
`;

const part1Js = `
// index.js [Part 1]
const list = document.getElementById("list");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

let currentPage = 1;

async function fetchCharacters(page) {
    const res = await fetch(\`https://rickandmortyapi.com/api/character/?page=\${page}\`);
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
        item.innerHTML = \`
            <div class="charBox">
                <a href="/character.html?id=\${char.id}">
                    <img src="\${char.image}" alt="\${char.name}">
                    <div class="charInfo">
                        <h3>\${char.name}</h3>
                        <p><span class="status \${char.status}"></span>\${char.status} - \${char.species}</p>
                    </div>
                </a>
            </div>
        \`;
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
`;

const part2Js = `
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
        const res = await fetch(\`https://rickandmortyapi.com/api/character/?name=\${query}\`);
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
`;

const part3Js = `
// index.js [Part 3] Bookmarks

// Add this into showCharacters looping over \`chars\`
function showCharacters(chars) {
    list.innerHTML = "";
    chars.forEach(char => {
        const isBookmarked = getIsBookmarked(char.id);
        const iconClass = isBookmarked ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
        
        const item = document.createElement("div");
        item.innerHTML = \`
            <div class="charBox">
                <button class="bookmarkBtn" data-id="\${char.id}">
                    <i class="\${iconClass}"></i>
                </button>
                <a href="/character.html?id=\${char.id}">
                    <img src="\${char.image}" alt="\${char.name}">
                    <div class="charInfo">
                        <h3>\${char.name}</h3>
                        <p><span class="status \${char.status}"></span>\${char.status} - \${char.species}</p>
                    </div>
                </a>
            </div>
        \`;
        
        // Event listener for bookmarking
        const btn = item.querySelector('.bookmarkBtn');
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Don't trigger the <a> tag
            toggleBookmark(char.id);
            const icon = btn.querySelector('i');
            icon.className = getIsBookmarked(char.id) ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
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
`;

const part4Js = `
// character.js [Part 4] Detail Logic
const urlParams = new URLSearchParams(window.location.search);
const charId = urlParams.get('id');

const backButton = document.getElementById('backButton');
backButton.addEventListener('click', () => history.back());

async function loadCharacter() {
    if(!charId) return;
    
    const res = await fetch(\`https://rickandmortyapi.com/api/character/\${charId}\`);
    const char = await res.json();
    
    document.getElementById('charNameHeader').innerText = char.name;
    document.getElementById('charImage').src = char.image;
    
    document.getElementById('charStatus').innerText = char.status;
    document.getElementById('charStatusIcon').className = \`status \${char.status}\`;
    document.getElementById('charSpecies').innerText = char.species;
    document.getElementById('charLocation').innerText = char.location.name;
    document.getElementById('charOrigin').innerText = char.origin.name;
    document.getElementById('charEpisodesCount').innerText = char.episode.length;
    
    // Setup Bookmark button
    const bookmarkBtn = document.getElementById('bookmarkButton');
    const bookmarkIcon = document.getElementById('bookmarkIcon');
    
    const updateIcon = () => {
        const marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
        bookmarkIcon.className = marks.includes(char.id) ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
    };
    
    updateIcon();
    
    bookmarkBtn.addEventListener('click', () => {
        // We can reuse the toggle logic or rewrite it here
        let marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
        if (marks.includes(char.id)) {
            marks = marks.filter(m => m !== char.id);
        } else {
            marks.push(char.id);
        }
        localStorage.setItem('bookmarkedChars', JSON.stringify(marks));
        updateIcon();
    });
}

loadCharacter();
`;

// Solution files
const solutionIndexJs = `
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
        const res = await fetch(\`https://rickandmortyapi.com/api/character/?page=\${page}\`);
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
        const res = await fetch(\`https://rickandmortyapi.com/api/character/?name=\${query}\`);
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
        const res = await fetch(\`https://rickandmortyapi.com/api/character/\${marks.join(',')}\`);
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
        item.innerHTML = \`
            <div class="charBox">
                <button class="bookmarkBtn" data-id="\${char.id}">
                    <i class="\${iconClass}"></i>
                </button>
                <a href="/character.html?id=\${char.id}">
                    <img src="\${char.image}" alt="\${char.name}">
                    <div class="charInfo">
                        <h3>\${char.name}</h3>
                        <p><span class="status \${char.status}"></span>\${char.status} - \${char.species}</p>
                    </div>
                </a>
            </div>
        \`;
        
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
`;

const solutionCharacterJs = `
const urlParams = new URLSearchParams(window.location.search);
const charId = urlParams.get('id');

const backButton = document.getElementById('backButton');
backButton.addEventListener('click', () => history.back());

async function loadCharacter() {
    if(!charId) return;
    
    try {
        const res = await fetch(\`https://rickandmortyapi.com/api/character/\${charId}\`);
        const char = await res.json();
        
        document.getElementById('charNameHeader').innerText = char.name;
        document.getElementById('charImage').src = char.image;
        
        document.getElementById('charStatus').innerText = char.status;
        document.getElementById('charStatusIcon').className = \`status \${char.status}\`;
        document.getElementById('charSpecies').innerText = char.species;
        document.getElementById('charLocation').innerText = char.location.name;
        document.getElementById('charOrigin').innerText = char.origin.name;
        document.getElementById('charEpisodesCount').innerText = char.episode.length;
        
        // Setup Bookmark button
        const bookmarkBtn = document.getElementById('bookmarkButton');
        const bookmarkIcon = document.getElementById('bookmarkIcon');
        
        const updateIcon = () => {
            const marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
            bookmarkIcon.className = marks.includes(char.id) ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
        };
        
        updateIcon();
        
        bookmarkBtn.addEventListener('click', () => {
            let marks = JSON.parse(localStorage.getItem('bookmarkedChars') || '[]');
            if (marks.includes(char.id)) {
                marks = marks.filter(m => m !== char.id);
            } else {
                marks.push(char.id);
            }
            localStorage.setItem('bookmarkedChars', JSON.stringify(marks));
            updateIcon();
        });
    } catch(e) {
        console.error(e);
        document.getElementById('charNameHeader').innerText = "Error loading character";
    }
}

loadCharacter();
`;

// GENERATE FILES

write(path.join(startPath, 'package.json'), packageJson);
write(path.join(startPath, 'public', 'index.html'), indexHtml);
write(path.join(startPath, 'public', 'character.html'), characterHtml);
write(path.join(startPath, 'public', 'styles.css'), stylesCss);
write(path.join(startPath, 'public', 'index.js'), '// Write your index.js code here\\n');
write(path.join(startPath, 'public', 'character.js'), '// Write your character.js code here\\n');

write(path.join(solutionPath, 'package.json'), packageJson);
write(path.join(solutionPath, 'public', 'index.html'), indexHtml);
write(path.join(solutionPath, 'public', 'character.html'), characterHtml);
write(path.join(solutionPath, 'public', 'styles.css'), stylesCss);
write(path.join(solutionPath, 'public', 'index.js'), solutionIndexJs);
write(path.join(solutionPath, 'public', 'character.js'), solutionCharacterJs);


// Snippets
write(path.join(basePath, 'part1.js'), part1Js);
write(path.join(basePath, 'part2.js'), part2Js);
write(path.join(basePath, 'part3.js'), part3Js);
write(path.join(basePath, 'part4.js'), part4Js);

// ZIP
console.log("Creating SetupRickMorty.zip...");
execSync('zip -r -q SetupRickMorty.zip .', { cwd: startPath });
fs.renameSync(path.join(startPath, 'SetupRickMorty.zip'), path.join(basePath, 'SetupRickMorty.zip'));

console.log("Creating SolutionRickMorty.zip...");
execSync('zip -r -q SolutionRickMorty.zip .', { cwd: solutionPath });
fs.renameSync(path.join(solutionPath, 'SolutionRickMorty.zip'), path.join(basePath, 'SolutionRickMorty.zip'));

console.log("RickMorty setup complete.");
