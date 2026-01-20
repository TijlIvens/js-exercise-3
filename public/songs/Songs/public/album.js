const albumImage = document.getElementById("image");
const albumName = document.getElementById("albumName");
const albumArtist = document.getElementById("albumArtist");
const albumDesc = document.getElementById("albumDesc");
const trackList = document.getElementById("trackList");
const likeButton = document.getElementById("albumLikeButton");
const likeIcon = document.getElementById("albumLikeIcon");
const goBackButton = document.getElementById("goBackButton");

const urlParams = new URLSearchParams(window.location.search);
const albumId = urlParams.get("albumId");

goBackButton.addEventListener("click", () => {
  window.history.back();
});

const updateLikeButtonState = () => {
  const likedAlbums = JSON.parse(localStorage.getItem("likedAlbums") || "[]");
  const isLiked = likedAlbums.includes(albumId);

  if (isLiked) {
    likeIcon.className = "fa-solid fa-heart";
  } else {
    likeIcon.className = "fa-regular fa-heart";
  }
};

const toggleLike = () => {
  const likedAlbums = JSON.parse(localStorage.getItem("likedAlbums") || "[]");
  const index = likedAlbums.indexOf(albumId);

  if (index === -1) {
    likedAlbums.push(albumId);
  } else {
    likedAlbums.splice(index, 1);
  }

  localStorage.setItem("likedAlbums", JSON.stringify(likedAlbums));
  updateLikeButtonState();
};

likeButton.addEventListener("click", toggleLike);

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

const showAlbumDetails = (album) => {
  albumName.innerText = album.strAlbum;

  const artistLink = document.createElement("a");
  artistLink.href = `/artist?artistId=${album.idArtist}`;
  artistLink.innerText = album.strArtist;
  artistLink.style.textDecoration = "underline";

  albumArtist.innerHTML = "";
  albumArtist.appendChild(artistLink);
  albumDesc.innerText = album.strDescriptionEN || "";
  albumImage.src = album.strAlbumThumb;
};

const onResponse = (albumData, trackData) => {
  showAlbumDetails(albumData);
  showTracks(trackData);
};

const fetchAlbumDetails = (albumId) => {
  fetch(`https://www.theaudiodb.com/api/v1/json/2/album.php?m=${albumId}`)
    .then((res) => res.json())
    .then((albumData) => {
      if (albumData.album && albumData.album[0]) {
        fetch(`https://www.theaudiodb.com/api/v1/json/2/track.php?m=${albumId}`)
          .then((res) => res.json())
          .then((trackData) => onResponse(albumData.album[0], trackData.track));
      }
    });
};

fetchAlbumDetails(albumId);
updateLikeButtonState();
