
const defaultReminders = [
  {
    name: "Netflix",
    price: 200,
    date: "2026-12-30",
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
    date: "2026-12-20",
    enabled: true,
    days: 1
  }
];

let reminders = JSON.parse(
  localStorage.getItem("subtrackReminders")
) || defaultReminders;

const addedSubscriptions = JSON.parse(
  localStorage.getItem("subtrackSubscriptions")
) || [];

addedSubscriptions.forEach(subscription => {
  const exists = reminders.some(
    item => item.name === subscription.name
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

function createReminderCard(item, index) {
  const card = document.createElement("div");
  card.className = "reminder-card";

  const row = document.createElement("div");
  row.className = "reminder-row";

  const details = document.createElement("div");

  const name = document.createElement("strong");
  name.textContent = item.name;

  const payment = document.createElement("p");
  payment.textContent =
    "EGP " + item.price + " due " + formatDate(item.date);

  details.append(name, payment);

  const toggle = document.createElement("button");
  toggle.className =
    "reminder-toggle" + (item.enabled ? " active" : "");

  toggle.setAttribute("aria-label", "Toggle " + item.name);
  toggle.setAttribute("aria-pressed", String(item.enabled));

  toggle.addEventListener("click", function () {
    reminders[index].enabled = !reminders[index].enabled;
    saveReminders();
    renderReminders();

    document.getElementById("reminderMessage").textContent =
      item.name + " reminder " +
      (item.enabled ? "enabled" : "disabled");
  });

  row.append(details, toggle);
  card.appendChild(row);

  const label = document.createElement("strong");
  label.textContent = "Notify me before renewal";
  label.style.fontSize = "13px";
  card.appendChild(label);

  const daysContainer = document.createElement("div");
  daysContainer.className = "reminder-days";

  [1, 3, 7].forEach(day => {
    const button = document.createElement("button");

    button.textContent = day + (day === 1 ? " day" : " days");

    if (item.days === day) {
      button.classList.add("active");
    }

    button.disabled = !item.enabled;

    button.addEventListener("click", function () {
      reminders[index].days = day;
      saveReminders();
      renderReminders();

      document.getElementById("reminderMessage").textContent =
        item.name + " reminder updated.";
    });

    daysContainer.appendChild(button);
  });

  card.appendChild(daysContainer);

  return card;
}

function renderReminders() {
  const upcoming = document.getElementById("upcomingReminders");
  const list = document.getElementById("reminderList");

  upcoming.innerHTML = "";
  list.innerHTML = "";

  let enabledCount = 0;

  reminders.forEach((item, index) => {
    list.appendChild(createReminderCard(item, index));

    if (item.enabled) {
      enabledCount++;

      const summary = document.createElement("div");
      summary.className = "reminder-card";

      const title = document.createElement("strong");
      title.textContent = item.name;

      const date = new Date(item.date + "T00:00:00");
      date.setDate(date.getDate() - item.days);

      const message = document.createElement("p");
      message.textContent =
        "Reminder on " + date.toLocaleDateString("en-GB");

      summary.append(title, message);
      upcoming.appendChild(summary);
    }
  });

  if (enabledCount === 0) {
    upcoming.textContent = "No active reminders.";
  }
}

saveReminders();
renderReminders();
