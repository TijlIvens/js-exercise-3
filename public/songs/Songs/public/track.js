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

  const artistLink = document.createElement("a");
  artistLink.href = `/artist?artistId=${track.idArtist}`;
  artistLink.innerText = track.strArtist;
  artistLink.style.textDecoration = "underline";

  const albumLink = document.createElement("a");
  albumLink.href = `/album?albumId=${track.idAlbum}`;
  albumLink.innerText = track.strAlbum;
  albumLink.style.textDecoration = "underline";

  trackArtist.innerHTML = "";
  trackArtist.appendChild(artistLink);

  trackAlbum.innerHTML = "";
  trackAlbum.appendChild(albumLink);
  trackDesc.innerText = track.strDescriptionEN || "";
  trackGenre.innerText = track.strGenre || "Unknown";
  trackDuration.innerText = formatDuration(track.intDuration);

  trackImage.src = track.strTrackThumb;
};

const onResponse = (trackData) => {
  showTrackDetails(trackData);
};

const fetchTrackData = (trackId) => {
  fetch(`https://www.theaudiodb.com/api/v1/json/2/track.php?h=${trackId}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.track && data.track[0]) {
        const track = data.track[0];

        if (!track.strTrackThumb && track.idAlbum) {
          fetch(
            `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${track.idAlbum}`
          )
            .then((res) => res.json())
            .then((albumData) => {
              if (albumData.album && albumData.album[0]) {
                track.strTrackThumb = albumData.album[0].strAlbumThumb;
              }
              onResponse(track);
            });
        } else {
          onResponse(track);
        }
      }
    });
};

fetchTrackData(trackId);
updateLikeButtonState();
