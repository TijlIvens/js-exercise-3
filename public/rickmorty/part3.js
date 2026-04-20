// index.js [Part 3] Bookmarks

// Add this into showCharacters looping over `chars`
function showCharacters(chars) {
    list.innerHTML = "";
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
