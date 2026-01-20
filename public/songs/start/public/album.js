const onResponse = (albumData, trackData) => {};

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
