// Monthly spending | Nader Emad | 19002431

const storageKey = "subtrack.subscriptions";
const planList = document.getElementById("plan-list");
const totalLabel = document.getElementById("spending-total");
const countLabel = document.getElementById("spending-count");

// Keep the four original Figma rows for the first visit.
const previewRows = Array.from(planList.children, row => row.cloneNode(true));

// Reuse the icons already drawn in the HTML.
function serviceKey(name) {
  return name.toLowerCase().replaceAll(" ", "");
}

const serviceIcons = new Map();

for (const row of previewRows) {
  const name = row.querySelector("strong").textContent;
  serviceIcons.set(serviceKey(name), row.querySelector(".plan-icon"));
}

function formatEGP(amount) {
  return "EGP " + amount.toLocaleString("en-GB", {
    maximumFractionDigits: 2
  });
}

function readActivePlans() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (!Array.isArray(saved)) {
      return null;
    }

    return saved.filter(function (plan) {
      return plan &&
        typeof plan.name === "string" &&
        plan.name.trim() !== "" &&
        Number.isFinite(plan.price) &&
        plan.price >= 0 &&
        (plan.cycle === "monthly" || plan.cycle === "yearly") &&
        plan.active !== false;
    });
  } catch {
    return null;
  }
}

function createRow(plan, monthlyPrice) {
  const row = document.createElement("li");

  const knownIcon = serviceIcons.get(serviceKey(plan.name));
  let icon;

  if (knownIcon) {
    icon = knownIcon.cloneNode(true);
  } else {
    icon = document.createElement("span");
    icon.className = "plan-icon";
    icon.textContent = plan.name.trim().charAt(0).toUpperCase();
    icon.setAttribute("aria-hidden", "true");
  }

  const info = document.createElement("div");
  info.className = "plan-info";

  const name = document.createElement("strong");
  name.textContent = plan.name;

  const description = document.createElement("small");
  description.textContent = plan.cycle === "yearly"
    ? formatEGP(plan.price) + " per year ÷ 12"
    : "Monthly plan";

  const price = document.createElement("span");
  price.className = "plan-price";
  price.textContent = formatEGP(monthlyPrice);

  info.append(name, description);
  row.append(icon, info, price);
  return row;
}

function showSpending() {
  const plans = readActivePlans();

  if (plans === null) {
    planList.replaceChildren(...previewRows);
    totalLabel.textContent = "EGP 350";
    countLabel.textContent = "on 3 active subscriptions";
    return;
  }

  planList.replaceChildren();
  let total = 0;

  for (const plan of plans) {
    let monthlyPrice = plan.price;

    if (plan.cycle === "yearly") {
      monthlyPrice = plan.price / 12;
    }

    total += monthlyPrice;
    planList.appendChild(createRow(plan, monthlyPrice));
  }

  totalLabel.textContent = formatEGP(total);

  const noun = plans.length === 1 ? "subscription" : "subscriptions";
  countLabel.textContent = "on " + plans.length + " active " + noun;

  if (plans.length === 0) {
    const message = document.createElement("li");
    message.textContent = "No active subscriptions.";
    planList.appendChild(message);
  }
}

// Refresh when opening the page or returning with the browser's Back button.
window.addEventListener("pageshow", showSpending);

// Refresh if a teammate's page changes the saved plans in another tab.
window.addEventListener("storage", function (event) {
  if (event.key === storageKey || event.key === null) {
    showSpending();
  }
});
