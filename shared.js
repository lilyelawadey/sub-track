// Shared plans | Ahmed Mostafa | 19001415

const billInPiastres = 20000; // EGP 200
const storageKey = "subtrack.sharedNetflixMembers";

const initialMembers = [
  { name: "Lily", status: "Paid" },
  { name: "Dania", status: "Pending" },
  { name: "Maryam", status: "Pending" }
];

const colors = ["#ff315b", "#bc4966", "#ef79bb", "#d9a5ed"];

const memberList = document.getElementById("member-list");
const memberCount = document.getElementById("member-count");
const addButton = document.getElementById("add-member");
const form = document.getElementById("member-form");
const nameInput = document.getElementById("member-name");
const cancelButton = document.getElementById("cancel-member");

function loadAddedNames() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (Array.isArray(saved)) {
      return saved.filter(name => typeof name === "string" && name.trim());
    }
  } catch {
    // The page can still work for this visit if storage is unavailable.
  }

  return [];
}

const addedNames = loadAddedNames();

function renderMembers() {
  const members = [...initialMembers];

  for (const name of addedNames) {
    members.push({ name: name, status: "Pending" });
  }

  memberList.replaceChildren();
  memberCount.textContent = (members.length - 1) + " members";

  // Split in whole piastres so rounded shares add up to the full bill.
  const equalShare = Math.floor(billInPiastres / members.length);
  const extraPiastres = billInPiastres % members.length;

  members.forEach(function (member, index) {
    let share = 50;

    if (addedNames.length > 0) {
      const piastres = equalShare + (index < extraPiastres ? 1 : 0);
      share = piastres / 100;
    }

    const row = document.createElement("li");
    row.className = "shared-member";

    const initial = document.createElement("span");
    initial.className = "member-initial";
    initial.textContent = member.name.charAt(0).toUpperCase();
    initial.style.backgroundColor = colors[index % colors.length];
    initial.setAttribute("aria-hidden", "true");

    const info = document.createElement("div");
    info.className = "member-info";

    const name = document.createElement("strong");
    name.textContent = member.name;

    const status = document.createElement("small");
    status.textContent = member.status;

    const amount = document.createElement("span");
    amount.className = "member-share";
    amount.textContent = "EGP " + share.toLocaleString("en-GB", {
      maximumFractionDigits: 2
    });

    info.append(name, status);
    row.append(initial, info, amount);
    memberList.appendChild(row);
  });
}

function closeForm() {
  form.reset();
  nameInput.setCustomValidity("");
  form.hidden = true;
  addButton.hidden = false;
  addButton.focus();
}

addButton.addEventListener("click", function () {
  addButton.hidden = true;
  form.hidden = false;
  nameInput.focus();
});

cancelButton.addEventListener("click", closeForm);

nameInput.addEventListener("input", function () {
  nameInput.setCustomValidity("");
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const newName = nameInput.value.trim();
  const existingNames = initialMembers.map(member => member.name);
  existingNames.push(...addedNames);

  if (!newName) {
    nameInput.setCustomValidity("Enter a member name.");
  } else if (existingNames.some(name =>
    name.toLowerCase() === newName.toLowerCase()
  )) {
    nameInput.setCustomValidity("This member is already on the plan.");
  }

  if (!nameInput.reportValidity()) {
    return;
  }

  addedNames.push(newName);

  try {
    localStorage.setItem(storageKey, JSON.stringify(addedNames));
  } catch {
    // Keep the new member visible even if the browser cannot save it.
  }

  renderMembers();
  closeForm();
});

renderMembers();