const onResponse = (trackData) => {};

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
