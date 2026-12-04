// Payment calendar | Ahmed Tamer | 19004412

const year = 2026;
const month = 10; // JavaScript counts January as 0, so November is 10.

const payments = [
  {
    day: 3,
    name: "iCloud",
    description: "Monthly renewal",
    amount: 179,
    icon: "☁",
    iconClass: "icloud-icon"
  },
  {
    day: 27,
    name: "Spotify",
    description: "Annual renewal",
    amount: 1200,
    icon: "S",
    iconClass: "spotify-icon"
  },
  {
    day: 30,
    name: "Netflix",
    description: "Monthly renewal",
    amount: 270,
    icon: "N",
    iconClass: "netflix-icon"
  }
];

const calendarGrid = document.getElementById("calendar-grid");
const selectedDate = document.getElementById("selected-date");
const paymentList = document.getElementById("payment-list");

function showDay(day) {
  const date = new Date(year, month, day);

  selectedDate.textContent = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  // Move the dark-blue selection to the date the user clicked.
  for (const button of calendarGrid.querySelectorAll(".day")) {
    const isSelected = Number(button.dataset.day) === day;
    button.setAttribute("aria-pressed", String(isSelected));
  }

  // Remove the previous day's details before showing the new ones.
  paymentList.replaceChildren();
  const duePayments = payments.filter(payment => payment.day === day);

  if (duePayments.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-day";
    message.textContent = "No payments scheduled.";
    paymentList.appendChild(message);
    return;
  }

  for (const payment of duePayments) {
    const row = document.createElement("div");
    row.className = "service-row";

    const icon = document.createElement("span");
    icon.className = "service-icon " + payment.iconClass;
    icon.textContent = payment.icon;
    icon.setAttribute("aria-hidden", "true");

    const details = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = payment.name;

    const description = document.createElement("small");
    description.textContent = payment.description;

    const amount = document.createElement("span");
    amount.className = "amount";
    amount.textContent = "EGP " + payment.amount.toLocaleString("en-GB");

    details.append(name, description);
    row.append(icon, details, amount);
    paymentList.appendChild(row);
  }
}

function buildCalendar() {
  const firstDate = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Our first column is Monday. November 1, 2026 belongs under Sunday.
  const firstColumn = (firstDate.getDay() + 6) % 7 + 1;

  for (let day = 1; day <= daysInMonth; day++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day";
    button.textContent = day;
    button.dataset.day = day;

    const hasPayment = payments.some(payment => payment.day === day);
    let label = day + " November 2026";

    if (hasPayment) {
      button.classList.add("due");
      label += ", payment due";
    }

    button.setAttribute("aria-label", label);

    if (day === 1) {
      button.style.gridColumnStart = firstColumn;
    }

    button.addEventListener("click", () => showDay(day));
    calendarGrid.appendChild(button);
  }
}

buildCalendar();
showDay(30);
