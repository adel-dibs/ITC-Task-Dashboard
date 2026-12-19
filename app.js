import { products } from "./data.js";


const freeShippingThreshold = 50;
let shippingFee = "12";

const hub = products.find((item) => item.id === 103);
const totalPrice = hub.price + Number(shippingFee);

let priceTier;
if (hub.price >= 100) {
  priceTier = "Premium Tier";
} else if (hub.price >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}

const stockStatus = hub.inStock && hub.stock > 0 ? "Available" : "Out of Stock";
const shippingStatus =
  totalPrice >= freeShippingThreshold ? "Free Shipping" : "Standard Delivery";

console.log(
  `${hub.title.toUpperCase()}: $${totalPrice} total Status: ${stockStatus} (${shippingStatus})`
);
console.log("Price tier:", priceTier);


function calcTotalInventoryValue(items) {
  if (!Array.isArray(items) || items.length === 0) return 0;

  let grandTotal = 0;
  for (const item of items) {
    grandTotal += item.price * item.stock;
  }
  return Math.round(grandTotal);
}

const isAffordable = (cost) => cost <= 50;

for (let day = 1; day <= 3; day++) {
  console.log(`Day ${day} of Flash Sale`);
}

let cartItems = 0;
while (cartItems < 3) {
  cartItems++;
  console.log(`Added item ${cartItems} to cart`);
}

console.log("Inventory value:", calcTotalInventoryValue(products));
console.log("Empty inventory value:", calcTotalInventoryValue([]));
console.log("Affordable (35):", isAffordable(35));


const productLabels = products.map((item) => `${item.title} ($${item.price})`);
console.log("Labels:", productLabels);

const availableInventory = products.filter(
  (item) => item.inStock === true && item.stock > 0
);
const clearanceDeals = products.filter(
  (item) => item.category === "Peripherals" && item.price <= 50
);
console.log("Available IDs:", availableInventory.map((i) => i.id));
console.log("Clearance IDs:", clearanceDeals.map((i) => i.id));

const monitorArm = products.find((item) => item.id === 104);
console.log("Item 104 title:", monitorArm?.title);

const missingItem = products.find((item) => item.id === 999);
console.log("Missing rating:", missingItem?.specs?.rating ?? "Not Rated");

const { title: firstTitle, price: firstPrice } = products[0];
const [topPrice, runnerUpPrice, ...otherPrices] = [120, 45, 35, 85, 150];
const updatedArm = { ...monitorArm, price: 79, stock: 12 };

console.log("Destructured:", firstTitle, firstPrice, topPrice, runnerUpPrice, otherPrices);
console.log("Updated arm:", updatedArm, "| Original price:", products[3].price);


const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCountEl = document.querySelector("#matching-count");
const avgPriceEl = document.querySelector("#avg-price-display");
const inStockCountEl = document.querySelector("#in-stock-count");
const resultsEl = document.querySelector("#catalog-results");

function getCatalogStats(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return { totalCount: 0, avgPrice: null, inStockTotal: 0 };
  }

  const totalCount = list.length;
  const sum = list.reduce((acc, item) => acc + item.price, 0);
  const avgPrice = Math.round(sum / totalCount);
  const inStockTotal = list.filter(
    (item) => item.inStock === true && item.stock > 0
  ).length;

  return { totalCount, avgPrice, inStockTotal };
}

function renderDashboard() {
  const budget = Number(maxPriceInput.value);
  const matches = Number.isNaN(budget)
    ? []
    : products.filter((item) => item.price <= budget);

  const stats = getCatalogStats(matches);
  matchingCountEl.textContent = String(stats.totalCount);
  avgPriceEl.textContent = stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  inStockCountEl.textContent = String(stats.inStockTotal);

  resultsEl.textContent = "";

  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "result-row";
    empty.textContent = "No matching products.";
    resultsEl.appendChild(empty);
    return;
  }

  for (const item of matches) {
    const row = document.createElement("div");
    row.className = "result-row";

    const title = document.createElement("span");
    title.textContent = item.title;

    const price = document.createElement("span");
    price.className = "result-price";
    price.textContent = `$${item.price}`;

    row.append(title, price);
    resultsEl.appendChild(row);
  }
}

filterBtn.addEventListener("click", renderDashboard);
renderDashboard();