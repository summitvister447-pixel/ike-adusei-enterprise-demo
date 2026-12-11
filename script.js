/* =====================================
   IKE ADUSEI ENTERPRISE
   PRODUCT CATALOGUE
===================================== */

const products = [
  {
    name: "3-in-1 Built-in Gas Burner",
    price: 900,
    category: "Kitchen Appliances",
    icon: "🔥"
  },
  {
    name: "Solar Rechargeable Fan",
    price: 750,
    category: "Home Appliances",
    icon: "🌀"
  },
  {
    name: "Hoffman Pressure Cooker",
    price: 450,
    category: "Kitchen Appliances",
    icon: "🍲"
  },
  {
    name: "Office Chair",
    price: 1500,
    category: "Furniture",
    icon: "🪑"
  },
  {
    name: "Game Table",
    price: 1500,
    category: "Furniture",
    icon: "🎮"
  },
  {
    name: "Storage Rack",
    price: 800,
    category: "Storage",
    icon: "🗄️"
  },
  {
    name: "15L Hoffman Air Fryer",
    price: 1200,
    category: "Kitchen Appliances",
    icon: "🍟"
  },
  {
    name: "1 Electric + 3 Gas Burner",
    price: 1800,
    category: "Kitchen Appliances",
    icon: "🔥"
  },
  {
    name: "8-in-1 Blender",
    price: 450,
    category: "Kitchen Appliances",
    icon: "🥤"
  },
  {
    name: "Fufu Swallow Maker",
    price: 700,
    category: "Kitchen Appliances",
    icon: "🍲"
  },
  {
    name: "Kitchen Rack",
    price: 550,
    category: "Storage",
    icon: "🗄️"
  },
  {
    name: "Industrial Mist Fan",
    price: 2500,
    category: "Home Appliances",
    icon: "🌀"
  },
  {
    name: "One-Stand Electric Cooker",
    price: 350,
    category: "Kitchen Appliances",
    icon: "🍳"
  },
  {
    name: "5-Step Storage Wardrobe",
    price: 900,
    category: "Storage",
    icon: "🚪"
  },
  {
    name: "2 Electric + 2 Gas Burner",
    price: 1800,
    category: "Kitchen Appliances",
    icon: "🔥"
  },
  {
    name: "IKE Washing Machine",
    price: 2900,
    category: "Home Appliances",
    icon: "🧺"
  },
  {
    name: "4-in-1 Built-in Gas Burner",
    price: 1500,
    category: "Kitchen Appliances",
    icon: "🔥"
  },
  {
    name: "Rice Cooker",
    price: 300,
    category: "Kitchen Appliances",
    icon: "🍚"
  },
  {
    name: "5-in-1 Built-in Gas Burner",
    price: 1800,
    category: "Kitchen Appliances",
    icon: "🔥"
  },
  {
    name: "10-in-1 Hoffman Blender",
    price: 650,
    category: "Kitchen Appliances",
    icon: "🥤"
  },
  {
    name: "Silver Crest 8L Air Fryer",
    price: 550,
    category: "Kitchen Appliances",
    icon: "🍟"
  },
  {
    name: "Electric Kettle",
    price: 150,
    category: "Kitchen Appliances",
    icon: "☕"
  },
  {
    name: "4-in-1 Standing Burner",
    price: 700,
    category: "Kitchen Appliances",
    icon: "🔥"
  },
  {
    name: "Non-Stick Cookware Set",
    price: 1100,
    category: "Kitchen Appliances",
    icon: "🍳"
  }
];

// WhatsApp number will be added after business confirmation.
const WHATSAPP_NUMBER = "233548978691";

function getProductImage(product) {
  const name = product.name.toLowerCase();

  if (name.includes("blender")) return imageMap.blender;
  if (name.includes("air fryer")) return imageMap.fryer;
  if (name.includes("industrial mist fan")) return imageMap.mistFan;
  if (name.includes("fan")) return imageMap.fan;
  if (name.includes("office chair")) return imageMap.chair;
  if (name.includes("game table")) return imageMap.gameTable;
  if (name.includes("kitchen rack") || name.includes("storage rack")) return imageMap.rack;
  if (name.includes("wardrobe")) return imageMap.storage;
  if (name.includes("washing machine")) return imageMap.washing;
  if (name.includes("kettle")) return imageMap.kettle;
  if (name.includes("gas burner") || name.includes("standing burner")) return imageMap.burner;
  if (name.includes("cookware") || name.includes("pressure cooker") ||
      name.includes("rice cooker") || name.includes("swallow maker")) return imageMap.cookware;

  return imageMap.cooker;
}

const imageMap = {
  cooker: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700&q=85",
  burner: "https://images.unsplash.com/photo-1722942722319-5e2edafa6e3b?w=700&q=85",
  blender: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=700&q=85",
  fryer: "https://gh.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/56/4077003/1.jpg",
  fan: "https://gh.jumia.is/cms/external/pet/WA318HA452T9PNAFAMZ/6b39216376a3fd8de6cb2e92b8ec923c.jpg",
  mistFan: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700&q=85",
  chair: "https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAxL3Jhd3BpeGVsX29mZmljZV81MV9waG90b2dyYXBoeV9vZl9hX2VyZ29ub21pY19vZmZpY2VfY2hhaXJfZnJvbl9kNmZkMWQyOS05MjYxLTQ4ODctYWNhNC0yZWRiYzIzYjkxNWJfMS5qcGc.jpg",
  gameTable: "https://m.media-amazon.com/images/I/61Yl-Vd7p0L.jpg",
  rack: "https://urbanrain.com.au/cdn/shop/collections/Smart_Kitchen_Storage.webp?v=1758721265",
  storage: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=700&q=85",
  washing: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=700&q=85",
  kettle: "https://images.unsplash.com/photo-1559761340-1e6a341f0b51?w=700&q=85",
  cookware: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=700&q=85"
};

const productDescriptions = {
  "3-in-1 Built-in Gas Burner": "A built-in gas cooker designed to help you prepare different meals in your kitchen.",
  "Solar Rechargeable Fan": "A rechargeable fan that can use stored solar energy to help keep your room cool.",
  "Hoffman Pressure Cooker": "A cooking pot designed to help prepare food faster using pressure.",
  "Office Chair": "A chair designed to provide a comfortable place to sit while working or studying.",
  "Game Table": "A table that provides a dedicated surface for games and other activities.",
  "Storage Rack": "A useful rack for arranging and keeping household items neatly organised.",
  "15L Hoffman Air Fryer": "A kitchen appliance that cooks food using circulating hot air instead of traditional deep frying.",
  "1 Electric + 3 Gas Burner": "A cooker that combines electric and gas cooking options for everyday meal preparation.",
  "8-in-1 Blender": "A versatile kitchen appliance designed to help with blending and other food preparation tasks.",
  "Fufu Swallow Maker": "A kitchen appliance designed to help prepare fufu and other swallow meals.",
  "Kitchen Rack": "A practical rack for keeping kitchen items organised and within easy reach.",
  "Industrial Mist Fan": "A fan designed to circulate air and produce a cooling mist in suitable spaces.",
  "One-Stand Electric Cooker": "An electric cooker designed for preparing meals using electricity.",
  "5-Step Storage Wardrobe": "A storage unit with multiple sections to help organise clothes and household items.",
  "2 Electric + 2 Gas Burner": "A cooker that offers both electric and gas cooking options.",
  "IKE Washing Machine": "A household appliance designed to make washing clothes easier.",
  "4-in-1 Built-in Gas Burner": "A built-in gas cooker designed for preparing everyday meals.",
  "Rice Cooker": "An electric kitchen appliance designed to cook rice conveniently.",
  "5-in-1 Built-in Gas Burner": "A built-in gas cooker designed to support different cooking needs.",
  "10-in-1 Hoffman Blender": "A kitchen appliance designed to help with blending and different food preparation tasks.",
  "Silver Crest 8L Air Fryer": "An air fryer that cooks food using circulating hot air, reducing the need for traditional deep frying.",
  "Electric Kettle": "An electric appliance used to boil water for tea, coffee and other everyday needs.",
  "4-in-1 Standing Burner": "A standing gas cooker designed to help with everyday cooking.",
  "Non-Stick Cookware Set": "A collection of cooking pots and pans with non-stick surfaces to make cooking and cleaning easier."
};

const productGrid = document.getElementById("productGrid");

function renderProducts(category = "All Products") {
  if (!productGrid) return;

  const filteredProducts = category === "All Products"
    ? products
    : products.filter(product => product.category === category);

  const displayProducts = document.body.dataset.page === "home"
    ? filteredProducts.slice(0, 4)
    : filteredProducts;

  productGrid.innerHTML = displayProducts.map(product => {
    product.image = getProductImage(product);
    return `
    <article class="product-card">
      <div class="product-visual">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback')"
        >
        <small>IKE COLLECTION</small>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>

        <div class="product-bottom">
          <strong>GHS ${product.price.toLocaleString("en-GH")}</strong>
          <div class="product-actions">
            <button
              class="view-details-btn"
              type="button"
              data-product="${product.name}">
              View Details
            </button>
            <button
              class="enquire-btn add-to-cart-btn"
              type="button"
              data-product="${product.name}">
              Add to My Order
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
  }).join("");
}


const detailsModal = document.createElement("div");
detailsModal.className = "product-modal";
detailsModal.id = "productDetailsModal";
detailsModal.hidden = true;
detailsModal.innerHTML = `
  <div class="product-modal-backdrop" data-close-modal></div>
  <div class="product-modal-content" role="dialog" aria-modal="true" aria-labelledby="detailName">
    <button class="product-modal-close" type="button" aria-label="Close details">&times;</button>
    <img class="product-modal-image" id="detailImage" alt="">
    <div class="product-modal-info">
      <span class="product-category" id="detailCategory"></span>
      <h2 id="detailName"></h2>
      <strong class="product-modal-price" id="detailPrice"></strong>
      <p id="detailDescription"></p>
      <button class="enquire-btn" id="detailAddButton" type="button">Add to My Order</button>
    </div>
  </div>
`;
document.body.appendChild(detailsModal);

function closeProductDetails() {
  detailsModal.hidden = true;
}

function showProductDetails(product) {
  document.getElementById("detailImage").src = getProductImage(product);
  document.getElementById("detailImage").alt = product.name;
  document.getElementById("detailCategory").textContent = product.category;
  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailPrice").textContent =
    "GHS " + product.price.toLocaleString("en-GH");
  document.getElementById("detailDescription").textContent =
    productDescriptions[product.name] || "Contact us to learn more about this product.";

  document.getElementById("detailAddButton").dataset.product = product.name;
  detailsModal.hidden = false;
}

detailsModal.addEventListener("click", event => {
  if (event.target.matches("[data-close-modal]") ||
      event.target.closest(".product-modal-close")) {
    closeProductDetails();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProductDetails();
});

document.getElementById("detailAddButton").addEventListener("click", event => {
  const product = products.find(item => item.name === event.currentTarget.dataset.product);
  if (!product) return;

  const existing = cart.find(item => item.name === product.name);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });

  saveCart();
  renderCart();
  event.currentTarget.textContent = "Added ✓";

  setTimeout(() => {
    event.currentTarget.textContent = "Add to My Order";
  }, 1200);
  closeProductDetails();
});

// Category filtering
document.querySelectorAll(".category-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    renderProducts(button.textContent.trim());
  });
});

// Shopping cart and checkout
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("ikeAduseiCart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch (error) {
  cart = [];
}

function saveCart() {
  localStorage.setItem("ikeAduseiCart", JSON.stringify(cart));
}

const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutToggle = document.getElementById("checkoutToggle");
const checkoutForm = document.getElementById("checkoutForm");

function formatMoney(amount) {
  return "GHS " + amount.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function renderCart() {
  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your order is currently empty.</p>';
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <small>${formatMoney(item.price)} each</small>
        </div>
        <div class="cart-controls">
          <button type="button" data-action="minus" data-index="${index}">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="plus" data-index="${index}">+</button>
          <button type="button" class="remove-item" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (cartSubtotal) cartSubtotal.textContent = formatMoney(total);
  if (checkoutToggle) checkoutToggle.disabled = cart.length === 0;

  if (cart.length === 0 && checkoutForm) {
    checkoutForm.hidden = true;
  }
}

productGrid?.addEventListener("click", event => {
  const viewButton = event.target.closest(".view-details-btn");

  if (viewButton) {
    const selectedProduct = products.find(item => item.name === viewButton.dataset.product);
    if (selectedProduct) showProductDetails(selectedProduct);
    return;
  }

  const button = event.target.closest(".add-to-cart-btn");
  if (!button) return;

  const product = products.find(item => item.name === button.dataset.product);
  if (!product) return;

  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  button.textContent = "Added ✓";
  setTimeout(() => button.textContent = "Add to My Order", 1200);
});

cartItems?.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const index = Number(button.dataset.index);
  const item = cart[index];
  if (!item) return;

  if (button.dataset.action === "plus") item.quantity += 1;
  if (button.dataset.action === "minus") item.quantity -= 1;
  if (button.dataset.action === "remove" || item.quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
});

checkoutToggle?.addEventListener("click", () => {
  checkoutForm.hidden = !checkoutForm.hidden;

  if (!checkoutForm.hidden) {
    checkoutForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

checkoutForm?.addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) return;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const location = document.getElementById("customerLocation").value.trim();
  const region = document.getElementById("customerRegion").value.trim();
  const instructions = document.getElementById("deliveryInstructions").value.trim();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const reference = "IKE-" + Date.now().toString().slice(-8);

  const orderLines = cart.map(item =>
    item.name + " x " + item.quantity + " = " +
    formatMoney(item.price * item.quantity)
  );

  const message = [
    "Hello Ike Adusei Enterprise. I would like to submit this order enquiry.",
    "",
    "Order reference: " + reference,
    "CUSTOMER DETAILS",
    "Name: " + name,
    "Phone: " + phone,
    "Delivery address: " + location,
    "Region/City: " + region,
    "Additional instructions: " + (instructions || "None"),
    "",
    "ORDER ITEMS",
    ...orderLines,
    "",
    "Subtotal: " + formatMoney(total),
    "",
    "Please confirm product availability and delivery charges. I understand this is an order enquiry, not a completed payment."
  ].join("\n");

  const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappUrl, "_blank");
});

renderCart();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle?.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// Initial catalogue
renderProducts();

console.log("IKE catalogue loaded:", products.length, "products");
