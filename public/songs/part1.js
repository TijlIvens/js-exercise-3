const artistListElement = document.getElementById("list");
const searchInput = document.getElementById("input");
const searchButton = document.getElementById("searchButton");

let artists = [];

const addArtistToDOM = (artist) => {
  if (!artist || !artist.strArtistThumb) return;

  const artistLink = document.createElement("a");
  const artistBox = document.createElement("div");
  const artistImage = document.createElement("img");
  const artistInfo = document.createElement("div");
  const artistName = document.createElement("p");

  artistName.innerText = artist.strArtist;
  artistImage.src = artist.strArtistThumb;
  artistImage.alt = artist.strArtist;

  artistLink.href = `/artist.html?artistId=${artist.idArtist}`;

  artistBox.className = "artistBox";
  artistInfo.className = "artistInfo";

  artistInfo.appendChild(artistName);

  artistBox.appendChild(artistImage);
  artistBox.appendChild(artistInfo);
  artistLink.appendChild(artistBox);
  artistListElement.appendChild(artistLink);
};

const onResponse = (response) => {
  artistListElement.innerHTML = "";

  if (!response || !response.artists) {
    // Handle no results
    return;
  }

  artists = response.artists;
  artists.forEach((artist) => {
    addArtistToDOM(artist);
  });
};

const searchArtist = () => {
  const query = searchInput.value;
  if (!query) return;

  fetch(`https://www.theaudiodb.com/api/v1/json/2/search.php?s=${query}`)
    .then((res) => res.json())
    .then((res) => onResponse(res));
};

searchButton.addEventListener("click", searchArtist);
