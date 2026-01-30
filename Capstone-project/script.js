let farmers = JSON.parse(localStorage.getItem("freshlink_farmers")) || [
  { name: "Amina", contact: "0701234567", location: "Kawempe", verified: true },
];

let produce = JSON.parse(localStorage.getItem("freshlink_produce")) || [
  {
    name: "Maize",
    type: "Grain",
    tonnageKg: 500,
    priceUgx: 1200,
    farmer: "Amina",
  },
];

// Function to save to local storage
function saveData() {
  localStorage.setItem("freshlink_farmers", JSON.stringify(farmers));
  localStorage.setItem("freshlink_produce", JSON.stringify(produce));
}

// ---------------- FARMERS ----------------

// Render farmers
function renderFarmers() {
  const farmerList = document.getElementById("farmer-list");
  if (!farmerList) return;
  farmerList.innerHTML = "";
  farmers.forEach((f, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${f.name}</h3>
      <p>📍 ${f.location}</p>
      <p>📞 ${f.contact}</p>
      <p style="color: green; font-weight: bold;">✅ Verified</p>
      <button onclick="editFarmer(${i})" class="btn">Edit</button>
      <button onclick="deleteFarmer(${i})" class="btn">Remove</button>
    `;
    farmerList.appendChild(card);
  });
}

// Add farmer
const farmerForm = document.getElementById("farmer-form");
if (farmerForm) {
  farmerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("farmer-name").value;
    const contact = document.getElementById("farmer-contact").value;
    const location = document.getElementById("farmer-location").value;

    if (!name || !contact || !location) {
      alert("Please fill in all fields.");
      return;
    }

    farmers.push({ name, contact, location, verified: true });
    saveData();
    renderFarmers();
    farmerForm.reset();
    alert("Farmer registered successfully!");
  });
}

// Edit farmer
function editFarmer(index) {
  const f = farmers[index];
  document.getElementById("farmer-name").value = f.name;
  document.getElementById("farmer-contact").value = f.contact;
  document.getElementById("farmer-location").value = f.location;

  farmers.splice(index, 1); // remove old entry
  saveData();
  renderFarmers();
}

// Delete farmer
function deleteFarmer(index) {
  farmers.splice(index, 1);
  saveData();
  renderFarmers();
}

// ---------------- PRODUCE ----------------

// Render produce (with optional filtering)
function renderProduce(list = produce) {
  const produceList = document.getElementById("produce-list");
  if (!produceList) return;
  produceList.innerHTML = "";
  list.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p><strong>Type:</strong> ${p.type}</p>
      <p><strong>Stock:</strong> ${p.tonnageKg} kg</p>
      <p><strong>Price:</strong> UGX ${p.priceUgx}/kg</p>
      <p><em>Farmer: ${p.farmer}</em></p>
      <button onclick="editProduce(${i})" class="btn">Edit</button>
      <button onclick="deleteProduce(${i})" class="btn">Remove</button>
    `;
    produceList.appendChild(card);
  });
}

// Add produce
const produceForm = document.getElementById("produce-form");
if (produceForm) {
  produceForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("produce-name").value;
    const type = document.getElementById("produce-type").value;
    const tonnageKg = document.getElementById("produce-tonnage").value;
    const priceUgx = document.getElementById("produce-price").value;
    const farmer = document.getElementById("produce-farmer").value;

    if (!name || !type || tonnageKg <= 0 || priceUgx <= 0 || !farmer) {
      alert("Please fill in all fields with valid values.");
      return;
    }

    produce.push({ name, type, tonnageKg, priceUgx, farmer });
    saveData();
    renderProduce();
    produceForm.reset();
    alert("Listing added successfully!");
  });
}

// Edit produce
function editProduce(index) {
  const p = produce[index];
  document.getElementById("produce-name").value = p.name;
  document.getElementById("produce-type").value = p.type;
  document.getElementById("produce-tonnage").value = p.tonnageKg;
  document.getElementById("produce-price").value = p.priceUgx;
  document.getElementById("produce-farmer").value = p.farmer;

  produce.splice(index, 1); // remove old entry
  saveData();
  renderProduce();
}

// Delete produce
function deleteProduce(index) {
  produce.splice(index, 1);
  saveData();
  renderProduce();
}

// Search produce
const searchInput = document.getElementById("search-produce");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = produce.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.type.toLowerCase().includes(query) ||
        p.farmer.toLowerCase().includes(query),
    );
    renderProduce(filtered);
  });
}

// ---------------- INIT ----------------
window.onload = () => {
  renderFarmers();
  renderProduce();
};
