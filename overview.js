// SubTrack | Lily Elawadey | 19002991

// A saved plan looks like this:
// { name: "Spotify", price: 1200, cycle: "yearly", active: true }

function readSubscriptions() {
  try {
    const saved = localStorage.getItem("subtrack.subscriptions");

    if (saved === null) {
      return null;
    }

    const plans = JSON.parse(saved);

    if (!Array.isArray(plans)) {
      return null;
    }

    return plans.filter(function (plan) {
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

function monthlyCost(plan) {
  if (plan.cycle === "yearly") {
    return plan.price / 12;
  }

  return plan.price;
}

function formatEGP(amount) {
  return "EGP " + amount.toLocaleString("en-GB", {
    maximumFractionDigits: 2
  });
}

const subscriptions = readSubscriptions();
let monthlyTotal = 0;

// Until the team saves subscriptions, show the example from Figma.
if (subscriptions !== null) {
  for (const plan of subscriptions) {
    monthlyTotal += monthlyCost(plan);
  }

  document.getElementById("total").textContent = formatEGP(monthlyTotal);

  const count = subscriptions.length;
  const noun = count === 1 ? "subscription" : "subscriptions";
  const onAnalyticsPage = document.querySelector(".screen.analytics");

  if (onAnalyticsPage) {
    document.getElementById("count").textContent =
      count + " " + noun + " · highest cost first";
  } else {
    document.getElementById("count").textContent =
      count + " active " + noun;
  }
}