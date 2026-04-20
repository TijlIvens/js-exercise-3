// character.js [Part 4] Detail Logic
const urlParams = new URLSearchParams(window.location.search);
const charId = urlParams.get('id');

const backButton = document.getElementById('backButton');
backButton.addEventListener('click', () => history.back());

async function loadCharacter() {
    if(!charId) return;
    
    const res = await fetch(`https://rickandmortyapi.com/api/character/${charId}`);
    const char = await res.json();
    
    document.getElementById('charNameHeader').innerText = char.name;
    document.getElementById('charImage').src = char.image;
    
    document.getElementById('charStatus').innerText = char.status;
    document.getElementById('charStatusIcon').className = `status ${char.status}`;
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
