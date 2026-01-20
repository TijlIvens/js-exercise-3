// Part 4 is now extended or we can create part5.js for the Search Expansion
// Let's create part5.js which contains the expanded search logic

const artistListElement = document.getElementById("list");
const inputElement = document.getElementById("input");
const searchButton = document.getElementById("searchButton");
const searchType = document.getElementById("searchType");
const ctaElement = document.getElementById("cta");

const createCard = (title, imageSrc, subtitle, link) => {
  // ... create card logic ...
  // See index.js in Songs/public/index.js for full code
};

const onResponse = (response, type) => {
  // ... handle response logic ...
};

const searchMusic = () => {
  const query = inputElement.value;
  const type = searchType.value;

  let url = "";
  if (type === "artist") {
    url = `https://www.theaudiodb.com/api/v1/json/2/search.php?s=${query}`;
  } else if (type === "album") {
    url = `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?a=${query}`;
  } else if (type === "track") {
    url = `https://www.theaudiodb.com/api/v1/json/2/searchtrack.php?s=${query}`;
  }

  fetch(url)
    .then((res) => res.json())
    .then((res) => onResponse(res, type));
};
