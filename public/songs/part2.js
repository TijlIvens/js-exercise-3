const artistImage = document.getElementById("image");
const artistName = document.getElementById("artistName");
const artistGenre = document.getElementById("artistGenre");
const artistBio = document.getElementById("artistBio");
const albumList = document.getElementById("albumList");

const urlParams = new URLSearchParams(window.location.search);
const artistId = urlParams.get("artistId");

let currentArtist = null;

const showAlbums = (albums) => {
  albumList.innerHTML = "";
  if (!albums) return;

  albums.slice(0, 8).forEach((album) => {
    if (!album.strAlbumThumb) return;

    const div = document.createElement("div");
    div.className = "albumItem";

    const img = document.createElement("img");
    img.src = album.strAlbumThumb;

    const p = document.createElement("p");
    p.innerText = album.strAlbum;

    div.appendChild(img);
    div.appendChild(p);
    albumList.appendChild(div);
  });
};

const showArtistDetails = (artist) => {
  currentArtist = artist;
  artistName.innerText = artist.strArtist;
  artistGenre.innerText = artist.strGenre || "Unknown Genre";
  artistBio.innerText = artist.strBiographyEN || "";
  artistImage.src = artist.strArtistThumb;
};

if (artistId) {
  fetch(`https://www.theaudiodb.com/api/v1/json/2/artist.php?i=${artistId}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.artists && data.artists[0]) {
        showArtistDetails(data.artists[0]);
      }
    });

  fetch(`https://www.theaudiodb.com/api/v1/json/2/album.php?i=${artistId}`)
    .then((res) => res.json())
    .then((data) => showAlbums(data.album));
}
