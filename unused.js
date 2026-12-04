// Unused alerts | Adham Akef | 19006661

const favouriteKey = "subtrack.favourites.spotify";
const inactivityLimit = 7;

// Use the project's November demo dates so the Figma example is repeatable.
const reviewDate = Date.UTC(2026, 10, 30);
const lastUsedDate = Date.UTC(2026, 10, 18);
const millisecondsPerDay = 24 * 60 * 60 * 1000;
const daysSinceUse = Math.floor((reviewDate - lastUsedDate) / millisecondsPerDay);

const alertCount = document.getElementById("alert-count");
const spotifyAlert = document.getElementById("spotify-alert");
const emptyMessage = document.getElementById("empty-message");
const favouriteButton = document.getElementById("favourite-button");
const feedback = document.getElementById("alerts-feedback");

let isFavourite = false;

try {
  isFavourite = localStorage.getItem(favouriteKey) === "true";
} catch {
  // The button still works for this visit if browser storage is unavailable.
}

function updateAlerts() {
  const showSpotifyAlert = daysSinceUse >= inactivityLimit && !isFavourite;

  spotifyAlert.hidden = !showSpotifyAlert;
  emptyMessage.hidden = showSpotifyAlert;
  alertCount.textContent = showSpotifyAlert ? "1 unused plan" : "0 unused plans";

  if (isFavourite) {
    feedback.textContent = "Spotify is in your favourites. Its unused alert is cleared.";
  }
}

favouriteButton.addEventListener("click", function () {
  isFavourite = true;

  try {
    localStorage.setItem(favouriteKey, "true");
  } catch {
    // Keep the updated state on the current page.
  }

  updateAlerts();
});

updateAlerts();