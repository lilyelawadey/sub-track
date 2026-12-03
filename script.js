// SubTrack — Payment Reminders interactions

const mainReminder = document.getElementById("mainReminder");
const reminderOptions = document.querySelectorAll(".reminder-option");
const notice = document.getElementById("notice");
const calendarButton = document.getElementById("calendarButton");
const spotifyStatus = document.getElementById("spotifyStatus");

// Turn the main Netflix reminder on or off.
mainReminder.addEventListener("change", () => {
  notice.textContent = mainReminder.checked
    ? "Netflix payment reminders are enabled."
    : "Netflix payment reminders are turned off.";
});

// Choose how many days before renewal to receive a notification.
reminderOptions.forEach((button) => {
  button.addEventListener("click", () => {
    reminderOptions.forEach((option) => option.classList.remove("active"));
    button.classList.add("active");
    notice.textContent = `You will be notified ${button.dataset.days} day(s) before renewal.`;
  });
});

// The screenshot shows Spotify reminders as Off.
// Click the status to switch them on or off.
spotifyStatus.style.cursor = "pointer";
spotifyStatus.title = "Click to turn Spotify reminders on or off";
spotifyStatus.addEventListener("click", () => {
  const isOff = spotifyStatus.textContent.trim() === "Off";
  spotifyStatus.textContent = isOff ? "On" : "Off";
  notice.textContent = `Spotify reminders are now ${isOff ? "on" : "off"}.`;
});

// Simple placeholder action for the calendar button.
calendarButton.addEventListener("click", () => {
  notice.textContent = "Payment calendar selected — connect this button to your calendar page.";
});

// Bottom navigation active state.
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    notice.textContent = `${item.textContent} page selected.`;
  });
});

document.getElementById("overviewLink").addEventListener("click", (event) => {
  event.preventDefault();
  notice.textContent = "You are viewing the payment reminders page.";
});
