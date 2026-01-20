const artistImage = document.getElementById("image");
const artistName = document.getElementById("artistName");
const artistGenre = document.getElementById("artistGenre");
const artistBio = document.getElementById("artistBio");
const albumList = document.getElementById("albumList");
const trackList = document.getElementById("trackList");
const likeButton = document.getElementById("artistLikeButton");
const likeIcon = document.getElementById("artistLikeIcon");
const goBackButton = document.getElementById("goBackButton");

const urlParams = new URLSearchParams(window.location.search);
const artistId = urlParams.get("artistId");

const updateLikeButtonState = () => {
  const likedArtists = JSON.parse(localStorage.getItem("likedArtists") || "[]");
  const isLiked = likedArtists.includes(artistId);

  if (isLiked) {
    likeIcon.className = "fa-solid fa-heart";
  } else {
    likeIcon.className = "fa-regular fa-heart";
  }
};

const toggleLike = () => {
  const likedArtists = JSON.parse(localStorage.getItem("likedArtists") || "[]");
  const index = likedArtists.indexOf(artistId);

  if (index === -1) {
    likedArtists.push(artistId);
  } else {
    likedArtists.splice(index, 1);
  }

  localStorage.setItem("likedArtists", JSON.stringify(likedArtists));
  updateLikeButtonState();
};

likeButton.addEventListener("click", toggleLike);

goBackButton.addEventListener("click", () => {
  window.history.back();
});

const showAlbums = (albums) => {
  albumList.innerHTML = "";
  if (!albums) return;

  albums.forEach((album) => {
    if (!album.strAlbumThumb) return;

    const div = document.createElement("div");
    div.className = "albumItem";

    const img = document.createElement("img");
    img.src = album.strAlbumThumb;

    const p = document.createElement("p");
    p.innerText = album.strAlbum;

    div.appendChild(img);
    div.appendChild(p);

    const link = document.createElement("a");
    link.href = `/album?albumId=${album.idAlbum}`;
    link.appendChild(div);

    albumList.appendChild(link);
  });
};

const showTracks = (tracks) => {
  trackList.innerHTML = "";
  if (!tracks) return;

  tracks.forEach((track, index) => {
    const div = document.createElement("div");
    div.className = "trackItem";

    const p = document.createElement("p");
    p.innerText = `${index + 1}. ${track.strTrack}`;

    const link = document.createElement("a");
    link.href = `/track?trackId=${track.idTrack}`;
    link.className = "trackLink";

    div.appendChild(p);
    link.appendChild(div);
    trackList.appendChild(link);
  });
};

const showArtistDetails = (artist) => {
  artistName.innerText = artist.strArtist;
  artistGenre.innerText = artist.strGenre || "Unknown Genre";
  artistBio.innerText = artist.strBiographyEN || "";
  artistImage.src = artist.strArtistThumb;
};

const onResponse = (artistData, albumData, trackData) => {
  showArtistDetails(artistData);
  showAlbums(albumData);
  showTracks(trackData);
};

const fetchArtistDetails = (artistId) => {
  fetch(`https://www.theaudiodb.com/api/v1/json/2/artist.php?i=${artistId}`)
    .then((res) => res.json())
    .then((artistData) => {
      if (artistData.artists && artistData.artists[0]) {
        fetch(
          `https://www.theaudiodb.com/api/v1/json/2/album.php?i=${artistId}`
        )
          .then((res) => res.json())
          .then((albumData) => {
            fetch(
              `https://www.theaudiodb.com/api/v1/json/2/track-top10.php?s=${artistData.artists[0].strArtist}`
            )
              .then((res) => res.json())
              .then((trackData) => {
                onResponse(
                  artistData.artists[0],
                  albumData.album,
                  trackData.track
                );
              });
          });
      }
    });
};

fetchArtistDetails(artistId);
updateLikeButtonState();
