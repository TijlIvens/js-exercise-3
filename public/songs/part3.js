const trackList = document.getElementById("trackList");

// ... inside showArtistDetails or wherever we call it ...

const showTracks = (tracks) => {
  trackList.innerHTML = "";
  if (!tracks) return;

  tracks.forEach((track, index) => {
    const div = document.createElement("div");
    div.className = "trackItem";

    const p = document.createElement("p");
    p.innerText = `${index + 1}. ${track.strTrack}`;

    div.appendChild(p);
    trackList.appendChild(div);
  });
};

// Call fetch in showArtistDetails using artist name
fetch(
  `https://www.theaudiodb.com/api/v1/json/2/track-top10.php?s=${artist.strArtist}`
)
  .then((res) => res.json())
  .then((data) => showTracks(data.track));
