const sampleItems = [
    {
        id: 1,
        status: "Lost",
        itemName: "Casio Scientific Calculator",
        location: "Main Library, 2nd Floor",
        date: "2026-12-20",
        contact: "rahul@college.edu",
        description: "Black fx-991EX calculator with a small scratch on the back."
    },
    {
        id: 2,
        status: "Found",
        itemName: "Blue Denim Jacket",
        location: "College Canteen",
        date: "2026-12-22",
        contact: "9876543210",
        description: "Found on a table near the entrance. Handed over to security desk."
    }
];
let items = JSON.parse(localStorage.getItem("campusItems")) || sampleItems;

const itemForm = document.getElementById("itemForm");
const itemsList = document.getElementById("itemsList");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

function renderItems() {
    const searchTerm = searchInput.value.toLowerCase();
    const statusFilter = filterStatus.value;

    itemsList.innerHTML = "";

    const filteredItems = items.filter(item => {
        const matchesStatus = statusFilter === "All" || item.status === statusFilter;
        const matchesSearch =
            item.itemName.toLowerCase().includes(searchTerm) ||
            item.location.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);

        return matchesStatus && matchesSearch;
    });

    if (filteredItems.length === 0) {
        itemsList.innerHTML = `<p style="grid-column: 1 / -1; color: #6b7280;">No matching items found.</p>`;
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        const badgeClass = item.status === "Lost" ? "badge-lost" : "badge-found";

        card.innerHTML = `
            <div>
                <span class="badge ${badgeClass}">${item.status.toUpperCase()}</span>
                <h3>${item.itemName}</h3>
                <p><strong>Location:</strong> ${item.location}</p>
                <p><strong>Date:</strong> ${item.date}</p>
                <p><strong>Details:</strong> ${item.description}</p>
                <p><strong>Contact:</strong> ${item.contact}</p>
            </div>
            <button class="btn-delete" onclick="deleteItem(${item.id})">Mark as Resolved / Delete</button>
        `;

        itemsList.appendChild(card);
    });
}

itemForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const newItem = {
        id: Date.now(),
        status: document.getElementById("status").value,
        itemName: document.getElementById("itemName").value.trim(),
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("date").value,
        contact: document.getElementById("contact").value.trim(),
        description: document.getElementById("description").value.trim()
    };

    items.unshift(newItem); 
    saveItems();
    renderItems();
    itemForm.reset();
});

function deleteItem(id) {
    items = items.filter(item => item.id !== id);
    saveItems();
    renderItems();
}

searchInput.addEventListener("input", renderItems);
filterStatus.addEventListener("change", renderItems);

renderItems();