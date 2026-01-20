const onResponse = (artistData, albumData, trackData) => {};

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
