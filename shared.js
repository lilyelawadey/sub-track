const totalBill = 200;

const defaultMembers = [
  { name: "Lily", paid: true },
  { name: "Dania", paid: false },
  { name: "Maryam", paid: false }
];

let members = JSON.parse(
  localStorage.getItem("subtrackSharedMembers")
) || defaultMembers;

const colors = [
  "#ff2855",
  "#bf4660",
  "#ef75c1",
  "#e8a3d0",
  "#c5a4ed"
];

const memberList = document.getElementById("memberList");
const memberCount = document.getElementById("memberCount");
const addButton = document.getElementById("addMember");
const form = document.getElementById("memberForm");
const nameInput = document.getElementById("memberName");
const cancelButton = document.getElementById("cancelMember");
const message = document.getElementById("sharedMessage");

function saveMembers() {
  localStorage.setItem(
    "subtrackSharedMembers",
    JSON.stringify(members)
  );
}

function renderMembers() {
  memberList.innerHTML = "";

  memberCount.textContent =
    members.length + " members · next payment 30 Nov";

  if (members.length === 0) {
    memberList.textContent = "No members added yet.";
    return;
  }

  const costPerMember = totalBill / members.length;

  members.forEach((member, index) => {
    const row = document.createElement("div");
    row.className = "shared-member";

    const avatar = document.createElement("span");
    avatar.className = "shared-avatar";
    avatar.textContent = member.name.charAt(0).toUpperCase();
    avatar.style.background = colors[index % colors.length];

    const details = document.createElement("div");
    details.className = "shared-details";

    const name = document.createElement("strong");
    name.textContent = member.name;

    const status = document.createElement("button");
    status.className = "shared-status";
    status.textContent = member.paid ? "Paid" : "Pending";
    status.title = "Click to change payment status";

    status.addEventListener("click", function () {
      member.paid = !member.paid;

      saveMembers();
      renderMembers();

      message.textContent =
        member.name + "'s payment status updated.";
    });

    details.append(name, status);

    const amount = document.createElement("span");
    amount.className = "shared-amount";
    amount.textContent = "EGP " + costPerMember.toFixed(2);

    const remove = document.createElement("button");
    remove.className = "shared-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove " + member.name);

    remove.addEventListener("click", function () {
      const confirmed = confirm(
        "Remove " + member.name + " from this plan?"
      );

      if (confirmed) {
        members.splice(index, 1);

        saveMembers();
        renderMembers();

        message.textContent = member.name + " removed.";
      }
    });

    row.append(avatar, details, amount, remove);
    memberList.appendChild(row);
  });
}

addButton.addEventListener("click", function () {
  form.hidden = false;
  addButton.hidden = true;
  message.textContent = "";
  nameInput.focus();
});

cancelButton.addEventListener("click", function () {
  form.hidden = true;
  addButton.hidden = false;
  form.reset();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();

  if (!name) {
    message.textContent = "Please enter a member name.";
    return;
  }

  const exists = members.some(
    member => member.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    message.textContent = "This member already exists.";
    return;
  }

  members.push({
    name: name,
    paid: false
  });

  saveMembers();
  renderMembers();

  form.reset();
  form.hidden = true;
  addButton.hidden = false;

  message.textContent = name + " added successfully!";
});

renderMembers();
//code by; ahmed mostafa 19001415//
