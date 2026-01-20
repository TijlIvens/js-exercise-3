const trackImage = document.getElementById("image");
const trackName = document.getElementById("trackName");
const trackArtist = document.getElementById("trackArtist");
const trackAlbum = document.getElementById("trackAlbum");
const trackDesc = document.getElementById("trackDesc");
const trackGenre = document.getElementById("trackGenre");
const trackDuration = document.getElementById("trackDuration");
const likeButton = document.getElementById("trackLikeButton");
const likeIcon = document.getElementById("trackLikeIcon");
const goBackButton = document.getElementById("goBackButton");

const urlParams = new URLSearchParams(window.location.search);
const trackId = urlParams.get("trackId");

goBackButton.addEventListener("click", () => {
  window.history.back();
});

const updateLikeButtonState = () => {
  const likedTracks = JSON.parse(localStorage.getItem("likedTracks") || "[]");
  const isLiked = likedTracks.includes(trackId);

  if (isLiked) {
    likeIcon.className = "fa-solid fa-heart";
  } else {
    likeIcon.className = "fa-regular fa-heart";
  }
};

const toggleLike = () => {
  const likedTracks = JSON.parse(localStorage.getItem("likedTracks") || "[]");
  const index = likedTracks.indexOf(trackId);

  if (index === -1) {
    likedTracks.push(trackId);
  } else {
    likedTracks.splice(index, 1);
  }

  localStorage.setItem("likedTracks", JSON.stringify(likedTracks));
  updateLikeButtonState();
};

likeButton.addEventListener("click", toggleLike);

const formatDuration = (ms) => {
  if (!ms) return "Unknown";
  const minutes = Math.floor(ms / 60000);
  const seconds = ((ms % 60000) / 1000).toFixed(0);
  return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
};

const showTrackDetails = (track) => {
  trackName.innerText = track.strTrack;

  // Link Artist
  const artistLink = document.createElement("a");
  artistLink.href = `/artist.html?artistId=${track.idArtist}`;
  artistLink.innerText = track.strArtist;
  artistLink.style.textDecoration = "underline";

  // Link Album
  const albumLink = document.createElement("a");
  albumLink.href = `/album.html?albumId=${track.idAlbum}`;
  albumLink.innerText = track.strAlbum;
  albumLink.style.textDecoration = "underline";

  trackArtist.innerHTML = "";
  trackArtist.appendChild(artistLink);

  trackAlbum.innerHTML = "";
  trackAlbum.appendChild(albumLink); // Note: Original HTML structure was: <span id="trackArtist"></span> &bull; <span id="trackAlbum"></span> in track.html, so this replaces the span content correctly.
  trackDesc.innerText = track.strDescriptionEN || "";
  trackGenre.innerText = track.strGenre || "Unknown";
  trackDuration.innerText = formatDuration(track.intDuration);

  // Tracks often don't have individual thumbs, so fallback to album thumb or artist thumb if possible
  trackImage.src =
    track.strTrackThumb ||
    track.strAlbumThumb ||
    "https://www.theaudiodb.com/images/media/album/thumb/replacement.jpg";
};

if (trackId) {
  fetch(`https://www.theaudiodb.com/api/v1/json/2/track.php?h=${trackId}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.track && data.track[0]) {
        const track = data.track[0];

        // If no track thumb, fetch album to get album thumb
        if (!track.strTrackThumb && track.idAlbum) {
          fetch(
            `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${track.idAlbum}`
          )
            .then((res) => res.json())
            .then((albumData) => {
              if (albumData.album && albumData.album[0]) {
                track.strAlbumThumb = albumData.album[0].strAlbumThumb;
              }
              showTrackDetails(track);
            });
        } else {
          showTrackDetails(track);
        }
      }
    });

  updateLikeButtonState();
}
