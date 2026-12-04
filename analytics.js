// Spending analytics | Lily Elawadey | 19002991

// These widths reproduce the bars drawn in the Figma screenshot.
const figmaBars = [
  { name: "Netflix", width: 41.5, detail: "EGP 270 per month" },
  { name: "Spotify", width: 54.2, detail: "EGP 1,200 per year" },
  { name: "iCloud", width: 54.2, detail: "EGP 179 per month" },
  { name: "disney +", width: 46.8, detail: "EGP 1,700 per year" }
];

const serviceColors = new Map([
  ["netflix", "#ff383e"],
  ["spotify", "#34c659"],
  ["icloud", "#00bfcb"],
  ["disney+", "#00c4af"]
]);

function buildChartData(plans) {
  if (plans === null) {
    return figmaBars;
  }

  const bars = [];

  for (const plan of plans) {
    const cost = monthlyCost(plan);
    let percentage = 0;

    if (monthlyTotal > 0) {
      percentage = (cost / monthlyTotal) * 100;
    }

    bars.push({
      name: plan.name,
      cost: cost,
      width: percentage,
      detail: formatEGP(cost) + " per month · " +
        percentage.toFixed(1) + "% of total"
    });
  }

  bars.sort(function (first, second) {
    return second.cost - first.cost;
  });

  return bars;
}

function addBar(bar) {
  const row = document.createElement("li");
  const details = document.createElement("details");
  const label = document.createElement("summary");
  const track = document.createElement("span");
  const fill = document.createElement("span");
  const description = document.createElement("p");

  label.textContent = bar.name;

  track.className = "track";
  track.setAttribute("aria-hidden", "true");

  fill.className = "fill";
  fill.style.width = bar.width + "%";

  const serviceName = bar.name.toLowerCase().replaceAll(" ", "");
  fill.style.backgroundColor = serviceColors.get(serviceName) || "#8054bf";

  description.className = "share-detail";
  description.textContent = bar.detail;

  track.appendChild(fill);
  label.appendChild(track);
  details.append(label, description);
  row.appendChild(details);
  document.getElementById("shares").appendChild(row);
}

const bars = buildChartData(subscriptions);

if (bars.length === 0) {
  const message = document.createElement("li");
  message.textContent = "No active subscriptions.";
  document.getElementById("shares").appendChild(message);
} else {
  for (const bar of bars) {
    addBar(bar);
  }
}
fetch("https://open.er-api.com/v6/latest/USD")
    .then(response => response.json())
    .then(data => {
        let rate = data.rates.EGP;
        let total = 350;
        let converted = total / rate;

        document.getElementById("convertedAmount").textContent =
            "USD " + converted.toFixed(2);

        document.getElementById("exchangeRate").textContent =
            "1 USD = " + rate.toFixed(2) + " EGP";
    })
    .catch(error => {
        document.getElementById("convertedAmount").textContent =
            "Exchange rate unavailable";
    });