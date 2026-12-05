
const form = document.getElementById("subscriptionForm");
const list = document.getElementById("subscriptionList");
const message = document.getElementById("subscriptionMessage");

let subscriptions = JSON.parse(
  localStorage.getItem("subtrackSubscriptions")
) || [];

function saveSubscriptions() {
  localStorage.setItem(
    "subtrackSubscriptions",
    JSON.stringify(subscriptions)
  );
}

function renderSubscriptions() {
  list.innerHTML = "";

  if (subscriptions.length === 0) {
    list.textContent = "No new subscriptions added yet.";
    return;
  }

  subscriptions.forEach((subscription, index) => {
    const card = document.createElement("div");
    card.className = "saved-subscription";

    const details = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = subscription.name;

    const price = document.createElement("p");
    price.textContent =
      "EGP " + subscription.price.toFixed(2) +
      " · " + subscription.cycle;

    const category = document.createElement("p");
    category.textContent = subscription.category;

    const date = document.createElement("p");
    date.textContent = "Next renewal: " + subscription.date;

    details.append(name, price, category, date);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-subscription";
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

  const subscription = {
    name: document.getElementById("subscriptionName").value.trim(),
    price: Number(document.getElementById("subscriptionPrice").value),
    category: document.getElementById("subscriptionCategory").value,
    cycle: document.getElementById("billingCycle").value,
    date: document.getElementById("renewalDate").value
  };

  if (!subscription.name || subscription.price <= 0) {
    message.textContent = "Please enter valid subscription details.";
    return;
  }

  const exists = subscriptions.some(
    item => item.name.toLowerCase() === subscription.name.toLowerCase()
  );

  if (exists) {
    message.textContent = "This subscription already exists.";
    return;
  }

  subscriptions.push(subscription);

  saveSubscriptions();
  renderSubscriptions();

  form.reset();

  message.textContent = "Subscription added successfully!";
});

renderSubscriptions();

