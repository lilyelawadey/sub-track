const defaults = [
  {
    name: "Netflix",
    price: 200,
    date: "2026-11-30",
    enabled: true,
    days: 3
  },
  {
    name: "Spotify",
    price: 100,
    date: "2026-12-12",
    enabled: false,
    days: 1
  },
  {
    name: "iCloud",
    price: 50,
    date: "2026-12-03",
    enabled: true,
    days: 1
  }
];

let reminders = JSON.parse(
  localStorage.getItem("subtrackReminders")
) || defaults;

defaults.forEach(defaultItem => {
  if (!reminders.some(item => item.name === defaultItem.name)) {
    reminders.push(defaultItem);
  }
});

const subscriptions = JSON.parse(
  localStorage.getItem("subtrackSubscriptions")
) || [];

subscriptions.forEach(subscription => {
  const exists = reminders.some(
    item => item.name.toLowerCase() ===
      subscription.name.toLowerCase()
  );

  if (!exists) {
    reminders.push({
      name: subscription.name,
      price: subscription.price,
      date: subscription.date,
      enabled: false,
      days: 1
    });
  }
});

const netflix = reminders.find(
  item => item.name === "Netflix"
);

const toggle = document.getElementById("netflixToggle");
const dayButtons = document.querySelectorAll(".maryam-days button");
const list = document.getElementById("reminderList");
const message = document.getElementById("reminderMessage");

function saveReminders() {
  localStorage.setItem(
    "subtrackReminders",
    JSON.stringify(reminders)
  );
}

function formatDate(date) {
  return new Date(date + "T00:00:00")
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short"
    });
}

function reminderDate(item) {
  const date = new Date(item.date + "T00:00:00");

  date.setDate(date.getDate() - item.days);

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  });
}

function renderNetflix() {
  toggle.classList.toggle("active", netflix.enabled);

  toggle.setAttribute(
    "aria-pressed",
    String(netflix.enabled)
  );

  dayButtons.forEach(button => {
    const selected =
      Number(button.dataset.days) === netflix.days;

    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.disabled = !netflix.enabled;
  });
}

toggle.addEventListener("click", function () {
  netflix.enabled = !netflix.enabled;

  saveReminders();
  renderNetflix();

  message.textContent = netflix.enabled
    ? "Netflix reminder enabled."
    : "Netflix reminder disabled.";
});

dayButtons.forEach(button => {
  button.addEventListener("click", function () {
    netflix.days = Number(button.dataset.days);

    saveReminders();
    renderNetflix();

    message.textContent =
      "Netflix reminder set for " +
      reminderDate(netflix) + ".";
  });
});

function renderSubscriptions() {
  list.innerHTML = "";

  reminders.forEach(item => {
    if (item.name === "Netflix") {
      return;
    }

    const row = document.createElement("div");
    row.className = "maryam-sub-row";

    const icon = document.createElement("span");
    icon.className = "maryam-service-icon";

    if (item.name === "Spotify") {
      icon.classList.add("spotify-icon");
      icon.textContent = "≋";
    } else if (item.name === "iCloud") {
      icon.classList.add("icloud-icon");
      icon.textContent = "☁";
    } else {
      icon.classList.add("other-icon");
      icon.textContent = item.name.charAt(0);
    }

    const details = document.createElement("div");
    details.className = "maryam-details";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const description = document.createElement("p");

    description.textContent = item.enabled
      ? "Reminder · " + reminderDate(item)
      : "Next payment · " + formatDate(item.date);

    details.append(name, description);

    const status = document.createElement("button");
    status.className = "maryam-status";

    status.textContent = item.enabled
      ? item.days + (item.days === 1 ? " day" : " days")
      : "Off";

    status.setAttribute(
      "aria-label",
      "Change " + item.name + " reminder"
    );

    status.addEventListener("click", function () {
      if (!item.enabled) {
        item.enabled = true;
        item.days = 1;
      } else if (item.days === 1) {
        item.days = 3;
      } else if (item.days === 3) {
        item.days = 7;
      } else {
        item.enabled = false;
      }

      saveReminders();
      renderSubscriptions();

      message.textContent =
        item.name + " reminder updated.";
    });

    row.append(icon, details, status);
    list.appendChild(row);
  });
}

saveReminders();
renderNetflix();
renderSubscriptions();
//code by: maryam assem 19008126//
