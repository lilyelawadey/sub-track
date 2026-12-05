
let isFavourite =
  localStorage.getItem("subtrackSpotifyFavourite") === "true";

const favouriteButton =
  document.getElementById("favouriteButton");

const unusedCount =
  document.getElementById("unusedCount");

const unusedDescription =
  document.getElementById("unusedDescription");

const reviewTitle =
  document.getElementById("reviewTitle");

const message =
  document.getElementById("unusedMessage");

function renderUnusedAlerts() {
  if (isFavourite) {
    unusedCount.textContent = "0 unused plans";

    unusedDescription.textContent =
      "All unused alerts have been reviewed";

    reviewTitle.textContent = "Favourites";

    favouriteButton.textContent =
      "Remove from favourites";

    favouriteButton.classList.add("selected");

    message.textContent =
      "Spotify is in your favourites. Its unused alert has been cleared.";

  } else {
    unusedCount.textContent = "1 unused plan";

    unusedDescription.textContent =
      "No recorded use for at least 7 days";

    reviewTitle.textContent = "Ready to review";

    favouriteButton.textContent =
      "Add to favourites";

    favouriteButton.classList.remove("selected");

    message.textContent =
      "Favoriting a plan clears its unused alert.";
  }

  favouriteButton.setAttribute(
    "aria-pressed",
    String(isFavourite)
  );
}

favouriteButton.addEventListener("click", function () {
  isFavourite = !isFavourite;

  localStorage.setItem(
    "subtrackSpotifyFavourite",
    String(isFavourite)
  );

  renderUnusedAlerts();
});

renderUnusedAlerts();
//code by: adham akef 19006661//
