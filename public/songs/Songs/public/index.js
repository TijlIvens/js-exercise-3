const artistListElement = document.getElementById("list");
const inputElement = document.getElementById("input");
const searchButton = document.getElementById("searchButton");
const searchType = document.getElementById("searchType");

const createCard = (title, imageSrc, subtitle, link) => {
  const linkElement = document.createElement("a");
  const itemBox = document.createElement("div");
  const image = document.createElement("img");
  const info = document.createElement("div");
  const name = document.createElement("p");

  name.innerText = title;

  image.src = imageSrc;

  linkElement.href = link;

  itemBox.className = "artistBox";
  info.className = "artistInfo";

  info.appendChild(name);

  itemBox.appendChild(image);
  itemBox.appendChild(info);
  linkElement.appendChild(itemBox);

  if (subtitle) {
    const sub = document.createElement("p");
    sub.innerText = subtitle;
    sub.className = "subMessage";
    info.appendChild(sub);
  }

  return linkElement;
};

const onResponse = (responseItems, type) => {
  artistListElement.innerHTML = "";

  if (responseItems.length === 0) {
    const noResults = document.createElement("p");
    noResults.className = "noResults";
    noResults.innerText = "No results found. Try another search.";
    artistListElement.appendChild(noResults);
    return;
  }

  responseItems.forEach((item) => {
    let card;
    if (type === "artist") {
      card = createCard(
        item.strArtist,
        item.strArtistThumb,
        item.strGenre,
        `/artist?artistId=${item.idArtist}`
      );
    } else if (type === "album") {
      card = createCard(
        item.strAlbum,
        item.strAlbumThumb,
        item.strArtist,
        `/album?albumId=${item.idAlbum}`
      );
    } else if (type === "track") {
      card = createCard(
        item.strTrack,
        item.strTrackThumb || item.strAlbumThumb,
        `${item.strArtist} - ${item.strAlbum}`,
        `/track?trackId=${item.idTrack}`
      );
    }

    if (card) artistListElement.appendChild(card);
  });
};

const searchMusic = (query, type) => {
  if (!query) {
    onResponse([], type);
    return;
  }

  let url = "";
  if (type === "artist") {
    url = `https://www.theaudiodb.com/api/v1/json/2/search.php?s=${encodeURIComponent(
      query
    )}`;
  } else if (type === "album") {
    url = `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(
      query
    )}`;
  } else if (type === "track") {
    if (query.includes("-")) {
      const parts = query.split("-");
      const artist = parts[0].trim();
      const track = parts[1].trim();

      if (artist && track) {
        url = `https://www.theaudiodb.com/api/v1/json/2/searchtrack.php?s=${encodeURIComponent(
          artist
        )}&t=${encodeURIComponent(track)}`;
      }
    }
  }

  fetch(url)
    .then((res) => res.json())
    .then((res) => {
      console.log(res);
      if (type === "artist") {
        onResponse(res.artists ?? [], type);
      } else if (type === "album") {
        onResponse(res.album ?? [], type);
      } else if (type === "track") {
        onResponse(res.track ?? [], type);
      }
    })
    .catch((err) => {
      console.error("Error fetching data:", err);
      onResponse([], type);
    });
};

searchButton.addEventListener("click", () => {
  const query = inputElement.value;
  const type = searchType.value;
  searchMusic(query, type);
});

inputElement.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    const query = inputElement.value;
    const type = searchType.value;
    searchMusic(query, type);
  }
});

searchType.addEventListener("change", () => {
  if (searchType.value === "track") {
    inputElement.placeholder = "Track Name or Artist - Track Name";
  } else {
    inputElement.placeholder = "Search for music...";
  }
});
