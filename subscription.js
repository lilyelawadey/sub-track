const form = document.getElementById("subscriptionForm");
const message = document.getElementById("subscriptionMessage");
const list = document.getElementById("subscriptionList");
const cycleButtons = document.querySelectorAll(".cycle-button");

let selectedCycle = "Monthly";

let subscriptions = JSON.parse(
  localStorage.getItem("subtrackSubscriptions")
) || [];

function selectCycle(cycle) {
  selectedCycle = cycle;

  cycleButtons.forEach(button => {
    const active = button.dataset.cycle === cycle;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

cycleButtons.forEach(button => {
  button.addEventListener("click", function () {
    selectCycle(button.dataset.cycle);
  });
});

function saveSubscriptions() {
  localStorage.setItem(
    "subtrackSubscriptions",
    JSON.stringify(subscriptions)
  );
}

function renderSubscriptions() {
  list.innerHTML = "";

  subscriptions.forEach((subscription, index) => {
    const card = document.createElement("div");
    card.className = "dania-item";

    const details = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = subscription.name;

    const price = document.createElement("p");
    price.textContent =
      "EGP " + Number(subscription.price).toFixed(2) +
      " · " + subscription.cycle;

    const date = document.createElement("p");
    date.textContent =
      "Next billing: " +
      new Date(subscription.date + "T00:00:00")
        .toLocaleDateString("en-GB");

    details.append(name, price, date);

    const deleteButton = document.createElement("button");
    deleteButton.className = "dania-delete";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      const removed = subscriptions[index];

      subscriptions.splice(index, 1);
      saveSubscriptions();

      let reminders = JSON.parse(
        localStorage.getItem("subtrackReminders")
      );

      if (reminders) {
        reminders = reminders.filter(
          item => item.name !== removed.name
        );

        localStorage.setItem(
          "subtrackReminders",
          JSON.stringify(reminders)
        );
      }

      renderSubscriptions();
      message.textContent = "Subscription deleted.";
    });

    card.append(details, deleteButton);
    list.appendChild(card);
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document
    .getElementById("subscriptionName").value.trim();

  const price = Number(
    document.getElementById("subscriptionPrice").value
  );

  const date = document
    .getElementById("renewalDate").value;

  if (!name || price <= 0 || !date) {
    message.textContent = "Please complete all fields.";
    return;
  }

  const exists = subscriptions.some(
    item => item.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    message.textContent = "Subscription already exists.";
    return;
  }

  subscriptions.push({
    name: name,
    price: price,
    date: date,
    cycle: selectedCycle,
    category: "Other"
  });

  saveSubscriptions();
  renderSubscriptions();

  form.reset();
  selectCycle("Monthly");

  message.textContent = "Subscription added successfully!";
});

renderSubscriptions();
//code by: dania elgamal 19002446//
