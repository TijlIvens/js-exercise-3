const onResponse = (responseItems, type) => {};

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
