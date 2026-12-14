/* =========================================================
   NUNUZI — CATALOG BY CATEGORY, CART, PAYMENTS & LOCATION
   ========================================================= */

const CATEGORIES = [
  "Leather & Travel",
  "Timepieces & Audio",
  "Home & Living"
];

const PRODUCTS = [
  // LEATHER & TRAVEL (6 items)
  {
    id: 1,
    name: "Saddle Leather Weekender",
    category: "Leather & Travel",
    price: 680,
    rating: 4.9,
    badge: "Signature",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    excerpt: "Hand-burnished full-grain leather duffel with solid brushed brass hardware.",
    description:
      "Cut from vegetable-tanned hides in rich saddle espresso, this carry-on weekender features suede lining, reinforced handles, and a detachable shoulder strap.",
    specs: [
      "100% Vegetable-tanned full-grain leather",
      "Solid brushed brass zippers & protective studs",
      "Dimensions: 52cm × 28cm × 24cm"
    ]
  },
  {
    id: 8,
    name: "Heritage Silk Foulard Scarf",
    category: "Leather & Travel",
    price: 230,
    rating: 4.9,
    badge: "New Arrival",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    excerpt: "Hand-rolled silk twill printed in maroon, cream, and antique gold motifs.",
    description:
      "Finished with artisan hand-rolled hems for neck or handbag styling during travel.",
    specs: [
      "100% silk twill",
      "Hand-rolled and stitched edges",
      "Dimensions: 90cm × 90cm"
    ]
  },
  {
    id: 10,
    name: "Cognac Structured Tote Bag",
    category: "Leather & Travel",
    price: 590,
    rating: 4.8,
    badge: "Nunuzi Classic",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    excerpt: "Architectural everyday tote in rich cognac calfskin with suede interior.",
    description:
      "Designed to hold a laptop, travel folio, and daily essentials with crisp structural lines.",
    specs: [
      "Full-grain calfskin exterior & suede lining",
      "Interior zippered pocket & key leash",
      "Dimensions: 38cm × 29cm × 15cm"
    ]
  },
  {
    id: 11,
    name: "Espresso Leather Passport & Folio Case",
    category: "Leather & Travel",
    price: 195,
    rating: 4.7,
    badge: "Travel Essential",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
    excerpt: "Slim travel organizer crafted from dark espresso leather with gold-foil accents.",
    description:
      "Keeps passport, boarding passes, currency, and cards neatly organized during journeys.",
    specs: [
      "Hand-stitched saddle thread in dark espresso",
      "Dedicated passport, boarding slip & card slots",
      "Gold-stamped Nunuzi crest"
    ]
  },
  {
    id: 16,
    name: "Bridle Leather Garment Valet",
    category: "Leather & Travel",
    price: 740,
    rating: 4.8,
    badge: "New Arrival",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    excerpt: "Structured travel garment carrier in rich bridle hide with brass hanger hook.",
    description:
      "Keeps tailored jackets and shirts uncreased on trips while folding cleanly into a compact carry-on.",
    specs: [
      "Full-grain bridle hide with cotton lining",
      "Reinforced hanging hook & garment straps",
      "Folded dimensions: 56cm × 50cm × 9cm"
    ]
  },
  {
    id: 19,
    name: "Obsidian Dopp & Grooming Roll",
    category: "Leather & Travel",
    price: 260,
    rating: 4.8,
    badge: "Nunuzi Favorite",
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=85",
    excerpt: "Water-resistant lined travel pouch in dark espresso leather with brass clasp.",
    description:
      "Built for weekend flights and extended stays with easy-wipe interior pockets.",
    specs: [
      "Supple leather exterior & wipe-clean lining",
      "Dual internal mesh & zip compartments",
      "Dimensions: 25cm × 13cm × 12cm"
    ]
  },

  // TIMEPIECES & AUDIO (6 items)
  {
    id: 2,
    name: "Meridian Chronograph Watch",
    category: "Timepieces & Audio",
    price: 890,
    rating: 5.0,
    badge: "Limited Edition",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    excerpt: "Obsidian dial mechanical chronograph framed in brushed gold and leather strap.",
    description:
      "Engineered with an automatic movement visible through a sapphire caseback and hand-stitched leather strap.",
    specs: [
      "Automatic mechanical movement",
      "Scratch-resistant domed sapphire crystal",
      "Water resistance up to 10 ATM / 100m"
    ]
  },
  {
    id: 6,
    name: "Noir Acoustic Over-Ear Headphones",
    category: "Timepieces & Audio",
    price: 540,
    rating: 4.9,
    badge: "Editor's Choice",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    excerpt: "Anodized obsidian earcups lined with supple memory cushions.",
    description:
      "Tuned for studio-grade acoustic warmth with adaptive noise cancellation and tactile controls.",
    specs: [
      "40mm custom dynamic drivers",
      "Adaptive hybrid active noise cancellation",
      "Plush headband & ear cushions"
    ]
  },
  {
    id: 12,
    name: "Nocturne Brass Pocket & Desk Clock",
    category: "Timepieces & Audio",
    price: 465,
    rating: 4.9,
    badge: "Collector Pick",
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=85",
    excerpt: "Silent-sweep timepiece set in brushed brass with a deep obsidian dial.",
    description:
      "Balances a solid machined bezel on a heavy base for libraries, nightstands, or desks.",
    specs: [
      "Silent sweep movement",
      "Solid brushed brass case & glass face",
      "Diameter: 11cm"
    ]
  },
  {
    id: 13,
    name: "Monolith Tube Studio Speaker",
    category: "Timepieces & Audio",
    price: 620,
    rating: 4.8,
    badge: "New Release",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=85",
    excerpt: "Warm room-filling acoustic speaker wrapped in acoustic fabric and matte alloy.",
    description:
      "Delivers rich midrange clarity and deep, controlled bass with wireless and wired inputs.",
    specs: [
      "360-degree acoustic dispersion",
      "Wireless streaming & line-in support",
      "Matte black alloy & woven grille"
    ]
  },
  {
    id: 17,
    name: "Vespera Skeleton Dress Watch",
    category: "Timepieces & Audio",
    price: 1120,
    rating: 5.0,
    badge: "Limited Edition",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85",
    excerpt: "Open-worked mechanical dress watch with gold-toned bridges and leather strap.",
    description:
      "Showcases gears and mainspring movement beneath clear crystal for formal evenings.",
    specs: [
      "Manual-wind skeletonized caliber",
      "Slim case profile with clear crystal",
      "Hand-stitched leather strap"
    ]
  },
  {
    id: 20,
    name: "Aura Wireless Earbuds & Brass Case",
    category: "Timepieces & Audio",
    price: 295,
    rating: 4.8,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85",
    excerpt: "Compact true-wireless earbuds housed in a brushed brass and obsidian charging case.",
    description:
      "Crisp vocal clarity, touch playback controls, and all-day battery capacity on the go.",
    specs: [
      "Active noise reduction & transparency mode",
      "Up to 32 hours total playback with case",
      "USB-C fast charging"
    ]
  },

  // HOME & LIVING (6 items)
  {
    id: 3,
    name: "Cashmere & Silk Bouclé Throw",
    category: "Home & Living",
    price: 340,
    rating: 4.8,
    badge: "Nunuzi Favorite",
    image: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=900&q=85",
    excerpt: "Woven from unbleached cashmere and raw silk with hand-twisted fringe.",
    description:
      "Drapes effortlessly across a reading chair or bed foot, offering featherweight warmth.",
    specs: [
      "Cashmere & mulberry silk blend",
      "140cm × 200cm dimensions",
      "Hand-knotted fringe edging"
    ]
  },
  {
    id: 4,
    name: "Bordeaux Velvet Lounge Armchair",
    category: "Home & Living",
    price: 1250,
    rating: 4.9,
    badge: "Made to Order",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85",
    excerpt: "Deep maroon velvet upholstery set upon a kiln-dried walnut frame.",
    description:
      "Sculpted for lingering evening conversation, combining plush cushions with rich burgundy pile.",
    specs: [
      "Velvet upholstery in Deep Bordeaux",
      "Solid walnut base",
      "Width: 78cm × Depth: 82cm × Height: 76cm"
    ]
  },
  {
    id: 5,
    name: "Sovereign Brass & Walnut Desk Lamp",
    category: "Home & Living",
    price: 420,
    rating: 4.7,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    excerpt: "Architectural task lighting with an unlacquered brass shade and walnut plinth.",
    description:
      "Casts a warm pool of light across study desks and bedside tables.",
    specs: [
      "Solid brass & oiled walnut base",
      "Warm-dimming rotary switch",
      "Braided silk power cord"
    ]
  },
  {
    id: 7,
    name: "Venetian Espresso Maker",
    category: "Home & Living",
    price: 760,
    rating: 4.8,
    badge: "Artisanal",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=85",
    excerpt: "Precision lever-driven brass boiler machine with walnut portafilter handles.",
    description:
      "Designed for morning coffee rituals with rich crema and steam wand.",
    specs: [
      "1.8L brass boiler with pressure gauge",
      "Hand-turned walnut portafilter",
      "Steam wand for milk frothing"
    ]
  },
  {
    id: 14,
    name: "Fluted Travertine & Brass Candle Vessel",
    category: "Home & Living",
    price: 145,
    rating: 4.7,
    badge: "Small Batch",
    image: "https://images.unsplash.com/photo-1603006905393-c22aa4fa7809?auto=format&fit=crop&w=900&q=85",
    excerpt: "Hand-carved stone vessel with a warm wax blend of sandalwood and clove.",
    description:
      "Poured in small batches to fill dining and lounge spaces with warm spiced woods.",
    specs: [
      "Carved stone vessel & brass lid",
      "Approx. 65-hour burn time",
      "Notes: Sandalwood, Clove, Cedar"
    ]
  },
  {
    id: 18,
    name: "Maroon Stoneware Tea & Carafe Set",
    category: "Home & Living",
    price: 275,
    rating: 4.8,
    badge: "Nunuzi Favorite",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85",
    excerpt: "Glazed burgundy stoneware teapot and matching pouring cups with cork tray.",
    description:
      "Crafted to retain gentle heat for loose-leaf tea and afternoon gatherings.",
    specs: [
      "Stoneware with maroon glaze",
      "Includes 900ml teapot, 2 cups & cork tray",
      "Stoneware pieces dishwasher-safe"
    ]
  }
];

const FREE_SHIPPING_THRESHOLD = 250;
const STANDARD_SHIPPING_COST = 20;
const TAX_RATE = 0.08;
const STORAGE_KEY = "nunuzi_cart_v1";

// Application State
let state = {
  category: "All",
  search: "",
  sort: "featured",
  cart: loadCart(),
  activeModalProductId: null,
  coords: null,
  maxPrice: Infinity
};

// DOM References
const catalogContainer = document.getElementById("catalog");
const emptyState = document.getElementById("emptyState");
const catalogHeading = document.getElementById("catalogHeading");
const resultsCount = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sortSelect = document.getElementById("sortSelect");

const cartBadge = document.getElementById("cartBadge");
const drawerItemCount = document.getElementById("drawerItemCount");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartShipping = document.getElementById("cartShipping");
const cartTax = document.getElementById("cartTax");
const cartTotal = document.getElementById("cartTotal");
const cartFooter = document.getElementById("cartFooter");
const emptyCartCheckoutBar = document.getElementById("emptyCartCheckoutBar");
const shippingProgressText = document.getElementById("shippingProgressText");
const shippingProgressFill = document.getElementById("shippingProgressFill");

const quickViewModal = document.getElementById("quickViewModal");
const cartDrawerBackdrop = document.getElementById("cartDrawerBackdrop");
const checkoutModal = document.getElementById("checkoutModal");
const toastEl = document.getElementById("toast");

let toastTimer = null;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStore);
} else {
  initStore();
}

function initStore() {
  bindEvents();
  renderCatalog();
  renderCart();
  updatePaymentUI();
}

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage limits
  }
}

function formatMoney(amount) {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((product) => {
    const matchesCategory =
      state.category === "All" || product.category === state.category;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.excerpt.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "rating-desc") {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProductCard(item) {
  return `
    <article class="product-card" data-category="${item.category}">
      <div class="product-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="product-badge">${item.badge}</span>` : ""}
        <button class="quick-view-trigger" data-quick-view="${item.id}" type="button">
          Quick View
        </button>
      </div>
      <div class="product-body">
        <div class="product-top-row">
          <span class="product-category">${item.category}</span>
          <span class="product-rating">
            <span class="star-gold">&#9733;</span> ${item.rating.toFixed(1)}
          </span>
        </div>
        <h3 class="product-title">${item.name}</h3>
        <p class="product-excerpt">${item.excerpt}</p>
        <div class="product-footer">
          <span class="product-price">${formatMoney(item.price)}</span>
          <button class="add-btn" data-add-id="${item.id}" type="button">
            <span class="add-symbol">+</span> Add to Bag
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  if (!catalogContainer) return;

  const query = state.search.trim().toLowerCase();
  let visibleCount = 0;

  const categoryBlocks = catalogContainer.querySelectorAll(".category-block");

  categoryBlocks.forEach((block) => {
    const cards = Array.from(block.querySelectorAll(".product-card"));
    const categoryName = block.getAttribute("aria-label") || "";

    const categoryMatches =
      state.category === "All" || categoryName === state.category;

    let blockCount = 0;

    cards.forEach((card) => {
      const id = Number(card.querySelector("[data-add-id]")?.dataset.addId);
      const product = PRODUCTS.find((item) => item.id === id);

      if (!product) {
        card.classList.add("hidden");
        return;
      }

      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.excerpt.toLowerCase().includes(query);

      const matchesPrice = product.price <= state.maxPrice;
      const visible = categoryMatches && matchesSearch && matchesPrice;

      card.classList.toggle("hidden", !visible);

      if (visible) {
        blockCount++;
        visibleCount++;
      }
    });

    block.classList.toggle("hidden", blockCount === 0);

    const countLabel = block.querySelector(".category-block-count");

    if (countLabel) {
      countLabel.textContent =
        `${blockCount} ${blockCount === 1 ? "item" : "items"}`;
    }

    // Sort cards without replacing their original HTML.
    const grid = block.querySelector(".product-grid");

    if (grid) {
      const sorted = cards.sort((a, b) => {
        const aProduct = PRODUCTS.find(
          (item) =>
            item.id === Number(a.querySelector("[data-add-id]")?.dataset.addId)
        );

        const bProduct = PRODUCTS.find(
          (item) =>
            item.id === Number(b.querySelector("[data-add-id]")?.dataset.addId)
        );

        if (!aProduct || !bProduct) return 0;

        if (state.sort === "price-asc") {
          return aProduct.price - bProduct.price;
        }

        if (state.sort === "price-desc") {
          return bProduct.price - aProduct.price;
        }

        if (state.sort === "rating-desc") {
          return bProduct.rating - aProduct.rating;
        }

        return PRODUCTS.indexOf(aProduct) - PRODUCTS.indexOf(bProduct);
      });

      sorted.forEach((card) => grid.appendChild(card));
    }
  });

  if (resultsCount) {
    resultsCount.textContent =
      `${visibleCount} ${visibleCount === 1 ? "piece" : "pieces"}`;
  }

  if (emptyState) {
    emptyState.classList.toggle("hidden", visibleCount !== 0);
  }

  const heading = catalogContainer.querySelector(
    ".catalog-heading, #catalogHeading"
  );

  if (heading) {
    heading.textContent =
      state.category === "All"
        ? "All Objects by Category"
        : state.category;
  }
}

function setCategory(category) {
  state.category = category;

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle(
      "active",
      tab.dataset.category === category
    );
  });

  const categoryFilter = document.getElementById("categoryFilter");

  if (categoryFilter) {
    categoryFilter.value =
      category === "All" ? "all" : category;
  }

  renderCatalog();
}

// =========================================================
// CART ACTIONS
// =========================================================

function addToCart(productId, amount = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) return;

  const existing = state.cart.find((entry) => entry.id === productId);

  if (existing) {
    existing.qty += amount;
  } else {
    state.cart.push({
      id: product.id,
      qty: amount
    });
  }

  saveCart();
  renderCart();
  showToast(`Added "${product.name}" to your bag`);
}

function updateCartQty(productId, delta) {
  const index = state.cart.findIndex(
    (entry) => entry.id === productId
  );

  if (index === -1) return;

  state.cart[index].qty += delta;

  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(
    (entry) => entry.id !== productId
  );

  saveCart();
  renderCart();
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);

    return product
      ? sum + product.price * entry.qty
      : sum;
  }, 0);

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_COST;

  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  return {
    subtotal,
    shipping,
    tax,
    total
  };
}

function renderCart() {
  const totalCount = state.cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  if (cartBadge) {
    cartBadge.textContent = totalCount;
  }

  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.textContent = totalCount;
  }

  if (drawerItemCount) {
    drawerItemCount.textContent =
      `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
  }

  const {
    subtotal,
    shipping,
    tax,
    total
  } = calculateTotals();

  if (shippingProgressText && shippingProgressFill) {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      shippingProgressText.innerHTML =
        "<strong>Complimentary White-Glove Shipping</strong> unlocked.";

      shippingProgressFill.style.width = "100%";
    } else {
      const remaining =
        FREE_SHIPPING_THRESHOLD - subtotal;

      const percentage = Math.min(
        100,
        (subtotal / FREE_SHIPPING_THRESHOLD) * 100
      );

      shippingProgressText.innerHTML =
        `Add <strong>${formatMoney(remaining)}</strong> more for free shipping.`;

      shippingProgressFill.style.width =
        `${percentage}%`;
    }
  }

  if (!cartItemsContainer) return;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty-msg">
        <p>Your Nunuzi bag is empty. Click <strong>+ Add to Bag</strong> on any item to begin.</p>
      </div>
    `;

    if (cartFooter) {
      cartFooter.classList.add("hidden");
    }

    if (emptyCartCheckoutBar) {
      emptyCartCheckoutBar.classList.remove("hidden");
    }

    return;
  }

  if (emptyCartCheckoutBar) {
    emptyCartCheckoutBar.classList.add("hidden");
  }

  if (cartFooter) {
    cartFooter.classList.remove("hidden");
  }

  cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find(
        (p) => p.id === entry.id
      );

      if (!product) return "";

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" />

          <div class="cart-item-info">
            <h4 class="cart-item-title">${product.name}</h4>

            <p class="cart-item-price">
              ${formatMoney(product.price * entry.qty)}
            </p>

            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button
                  data-qty-minus="${product.id}"
                  type="button"
                  aria-label="Decrease quantity"
                >&minus;</button>

                <span>${entry.qty}</span>

                <button
                  data-qty-plus="${product.id}"
                  type="button"
                  aria-label="Increase quantity"
                >+</button>
              </div>

              <button
                class="remove-item-btn"
                data-remove-id="${product.id}"
                type="button"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (cartSubtotal) {
    cartSubtotal.textContent = formatMoney(subtotal);
  }

  if (cartShipping) {
    cartShipping.textContent =
      shipping === 0 ? "Free" : formatMoney(shipping);
  }

  if (cartTax) {
    cartTax.textContent = formatMoney(tax);
  }

  if (cartTotal) {
    cartTotal.textContent = formatMoney(total);
  }
}

// =========================================================
// QUICK VIEW MODAL
// =========================================================

function openQuickView(productId) {
  const product = PRODUCTS.find(
    (p) => p.id === productId
  );

  if (!product || !quickViewModal) return;

  state.activeModalProductId = product.id;

  document.getElementById("modalImg").src =
    product.image;

  document.getElementById("modalImg").alt =
    product.name;

  document.getElementById("modalCategory").textContent =
    product.category;

  document.getElementById("modalTitle").textContent =
    product.name;

  document.getElementById("modalPrice").textContent =
    formatMoney(product.price);

  document.getElementById("modalRating").innerHTML =
    `<span class="star-gold">&#9733;</span> ${product.rating.toFixed(1)} / 5.0`;

  document.getElementById("modalDesc").textContent =
    product.description;

  document.getElementById("modalSpecs").innerHTML =
    product.specs
      .map((spec) => `<li>${spec}</li>`)
      .join("");

  quickViewModal.classList.remove("hidden");
}

function closeQuickView() {
  if (quickViewModal) {
    quickViewModal.classList.add("hidden");
  }

  state.activeModalProductId = null;
}

// =========================================================
// CART DRAWER
// =========================================================

function openCartDrawer() {
  if (cartDrawerBackdrop) {
    cartDrawerBackdrop.classList.remove("hidden");
  }
}

function closeCartDrawer() {
  if (cartDrawerBackdrop) {
    cartDrawerBackdrop.classList.add("hidden");
  }
}

// =========================================================
// CHECKOUT
// =========================================================

function openCheckoutModal() {
  if (!checkoutModal) return;

  if (state.cart.length === 0) {
    showToast("Your cart is empty. Add an item before checkout.");
    return;
  }

  const { total } = calculateTotals();

  const totalEl = document.getElementById(
    "checkoutFinalTotal"
  );

  if (totalEl) {
    totalEl.textContent = formatMoney(total);
  }

  // Display every selected product, its quantity and its price.
  const summary = document.getElementById(
    "checkoutItemsSummary"
  );

  if (summary) {
    summary.innerHTML = state.cart
      .map((entry) => {
        const product = PRODUCTS.find(
          (item) => item.id === entry.id
        );

        if (!product) return "";

        return `
          <div class="summary-row">
            <span>${product.name} × ${entry.qty}</span>
            <strong>${formatMoney(product.price * entry.qty)}</strong>
          </div>
        `;
      })
      .join("");
  }

  const formView = document.getElementById(
    "checkoutFormView"
  );

  const successView = document.getElementById(
    "checkoutSuccessView"
  );

  if (formView) {
    formView.classList.remove("hidden");
  }

  if (successView) {
    successView.classList.add("hidden");
  }

  closeCartDrawer();
  checkoutModal.classList.remove("hidden");
}

function closeCheckoutModal() {
  if (checkoutModal) {
    checkoutModal.classList.add("hidden");
  }
}

function getSelectedPaymentMethod() {
  const checked = document.querySelector(
    'input[name="paymentMethod"]:checked'
  );

  return checked ? checked.value : "Apple Pay";
}

function updatePaymentUI() {
  const method = getSelectedPaymentMethod();

  const momoFields = document.getElementById(
    "mobileMoneyFields"
  );

  const momoInput = document.getElementById(
    "momoNumber"
  );

  const appleNote = document.getElementById(
    "applePayNote"
  );

  const codNote = document.getElementById(
    "codNote"
  );

  if (momoFields) {
    momoFields.classList.toggle(
      "hidden",
      method !== "Mobile Money"
    );
  }

  if (momoInput) {
    momoInput.required = method === "Mobile Money";
  }

  if (appleNote) {
    appleNote.classList.toggle(
      "hidden",
      method !== "Apple Pay"
    );
  }

  if (codNote) {
    codNote.classList.toggle(
      "hidden",
      method !== "Cash on Delivery"
    );
  }
}

// =========================================================
// CUSTOMER LOCATION
// =========================================================

function requestUserLocation() {
  const statusEl = document.getElementById(
    "locationStatusText"
  );

  const addressInput = document.getElementById(
    "clientAddress"
  );

  if (!navigator.geolocation) {
    if (statusEl) {
      statusEl.textContent =
        "Geolocation is not supported in this browser. Please type your address.";
    }

    return;
  }

  if (statusEl) {
    statusEl.textContent =
      "Requesting your location...";
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat =
        position.coords.latitude.toFixed(5);

      const lng =
        position.coords.longitude.toFixed(5);

      state.coords = {
        lat,
        lng
      };

      if (addressInput && !addressInput.value.trim()) {
        addressInput.value =
          `GPS Location (${lat}, ${lng})`;
      }

      if (statusEl) {
        statusEl.textContent =
          `Location enabled: ${lat}, ${lng}`;
      }

      showToast("Location access granted for delivery");
    },

    (error) => {
      if (statusEl) {
        statusEl.textContent =
          error.code === 1
            ? "Location permission denied. Enter your delivery address manually."
            : "Could not read location. Enter your delivery address manually.";
      }
    },

    {
      enableHighAccuracy: true,
      timeout: 10000
    }
  );
}

// =========================================================
// EVENT LISTENERS
// =========================================================

function bindEvents() {

  // Navigation category buttons
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      setCategory(tab.dataset.category);
    });
  });

  // Category cards and footer category links
  document.querySelectorAll("[data-jump-category]").forEach((element) => {
    element.addEventListener("click", () => {
      setCategory(element.dataset.jumpCategory);

      const catalogEl = document.getElementById("catalog");

      if (catalogEl) {
        catalogEl.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Logo resets the catalog
  const brandReset = document.getElementById("brandReset");

  if (brandReset) {
    brandReset.addEventListener("click", () => {
      state.search = "";

      if (searchInput) {
        searchInput.value = "";
      }

      if (clearSearchBtn) {
        clearSearchBtn.classList.add("hidden");
      }

      setCategory("All");
    });
  }

  // Featured product quick view
  const heroQuickViewBtn = document.getElementById(
    "heroQuickViewBtn"
  );

  if (heroQuickViewBtn) {
    heroQuickViewBtn.addEventListener("click", () => {
      openQuickView(1);
    });
  }

  // Search products
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;

      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle(
          "hidden",
          state.search.length === 0
        );
      }

      renderCatalog();
    });
  }

  // Clear search
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      state.search = "";

      if (searchInput) {
        searchInput.value = "";
      }

      clearSearchBtn.classList.add("hidden");

      renderCatalog();
    });
  }

  // Reset all filters
  const resetFiltersBtn = document.getElementById(
    "resetFiltersBtn"
  );

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      state.search = "";
      state.maxPrice = Infinity;
      state.sort = "featured";

      if (searchInput) {
        searchInput.value = "";
      }

      if (clearSearchBtn) {
        clearSearchBtn.classList.add("hidden");
      }

      if (sortSelect) {
        sortSelect.value = "featured";
      }

      const maxPriceFilter = document.getElementById(
        "maxPriceFilter"
      );

      if (maxPriceFilter) {
        maxPriceFilter.value = "Infinity";
      }

      setCategory("All");
    });
  }

  // Sort products
  if (sortSelect) {
    sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderCatalog();
    });
  }

  // Category dropdown
  const categoryFilter = document.getElementById(
    "categoryFilter"
  );

  if (categoryFilter) {
    categoryFilter.addEventListener("change", (event) => {
      setCategory(
        event.target.value === "all"
          ? "All"
          : event.target.value
      );
    });
  }

  // Maximum price dropdown
  const maxPriceFilter = document.getElementById(
    "maxPriceFilter"
  );

  if (maxPriceFilter) {
    maxPriceFilter.addEventListener("change", (event) => {
      state.maxPrice =
        event.target.value === "Infinity"
          ? Infinity
          : Number(event.target.value);

      renderCatalog();
    });
  }

  // Add to cart and quick view buttons
  if (catalogContainer) {
    catalogContainer.addEventListener("click", (event) => {

      const addBtn = event.target.closest("[data-add-id]");

      if (addBtn) {
        addToCart(Number(addBtn.dataset.addId));
        return;
      }

      const quickViewBtn = event.target.closest(
        "[data-quick-view]"
      );

      if (quickViewBtn) {
        openQuickView(
          Number(quickViewBtn.dataset.quickView)
        );
      }
    });
  }

  // Close quick view
  const closeQuickViewBtn = document.getElementById(
    "closeQuickViewBtn"
  );

  if (closeQuickViewBtn) {
    closeQuickViewBtn.addEventListener(
      "click",
      closeQuickView
    );
  }

  if (quickViewModal) {
    quickViewModal.addEventListener("click", (event) => {
      if (event.target === quickViewModal) {
        closeQuickView();
      }
    });
  }

  // Add item from quick view
  const modalAddToCartBtn = document.getElementById(
    "modalAddToCartBtn"
  );

  if (modalAddToCartBtn) {
    modalAddToCartBtn.addEventListener("click", () => {
      if (state.activeModalProductId) {
        addToCart(state.activeModalProductId);
        closeQuickView();
      }
    });
  }

  // Open cart
  const openCartBtn = document.getElementById(
    "openCartBtn"
  );

  if (openCartBtn) {
    openCartBtn.addEventListener(
      "click",
      openCartDrawer
    );
  }

  // Close cart
  const closeCartBtn = document.getElementById(
    "closeCartBtn"
  );

  if (closeCartBtn) {
    closeCartBtn.addEventListener(
      "click",
      closeCartDrawer
    );
  }

  if (cartDrawerBackdrop) {
    cartDrawerBackdrop.addEventListener("click", (event) => {
      if (event.target === cartDrawerBackdrop) {
        closeCartDrawer();
      }
    });
  }

  // Increase, decrease or remove cart items
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (event) => {

      const minusBtn = event.target.closest(
        "[data-qty-minus]"
      );

      if (minusBtn) {
        updateCartQty(
          Number(minusBtn.dataset.qtyMinus),
          -1
        );

        return;
      }

      const plusBtn = event.target.closest(
        "[data-qty-plus]"
      );

      if (plusBtn) {
        updateCartQty(
          Number(plusBtn.dataset.qtyPlus),
          1
        );

        return;
      }

      const removeBtn = event.target.closest(
        "[data-remove-id]"
      );

      if (removeBtn) {
        removeFromCart(
          Number(removeBtn.dataset.removeId)
        );
      }
    });
  }

  // Checkout buttons
  [
    "headerCheckoutBtn",
    "toolbarCheckoutBtn",
    "openCheckoutBtn"
  ].forEach((id) => {
    const button = document.getElementById(id);

    if (button) {
      button.addEventListener(
        "click",
        openCheckoutModal
      );
    }
  });

  // Empty cart checkout button
  const emptyCheckoutBtn = document.getElementById(
    "emptyCheckoutBtn"
  );

  if (emptyCheckoutBtn) {
    emptyCheckoutBtn.addEventListener("click", () => {
      showToast(
        "Your cart is empty. Add an item before checkout."
      );
    });
  }

  // Payment option changes
  document.querySelectorAll(
    'input[name="paymentMethod"]'
  ).forEach((radio) => {
    radio.addEventListener(
      "change",
      updatePaymentUI
    );
  });

  // Request GPS location
  const useLocationBtn = document.getElementById(
    "useLocationBtn"
  );

  if (useLocationBtn) {
    useLocationBtn.addEventListener(
      "click",
      requestUserLocation
    );
  }

  // Close checkout
  const closeCheckoutBtn = document.getElementById(
    "closeCheckoutBtn"
  );

  if (closeCheckoutBtn) {
    closeCheckoutBtn.addEventListener(
      "click",
      closeCheckoutModal
    );
  }

  if (checkoutModal) {
    checkoutModal.addEventListener("click", (event) => {
      if (event.target === checkoutModal) {
        closeCheckoutModal();
      }
    });
  }

  // Submit checkout form
  const checkoutForm = document.getElementById(
    "checkoutForm"
  );

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (state.cart.length === 0) {
        showToast(
          "Your cart is empty. Add an item before placing an order."
        );

        return;
      }

      const clientName =
        document.getElementById("clientName")?.value.trim() ||
        "Customer";

      const address =
        document.getElementById("clientAddress")?.value.trim() ||
        "Delivery Address";

      const paymentMethod = getSelectedPaymentMethod();

      const momoNum =
        document.getElementById("momoNumber")?.value.trim();

      const orderNum =
        `NZ-${Math.floor(100000 + Math.random() * 900000)}`;

      const paymentDetail =
        paymentMethod === "Mobile Money" && momoNum
          ? `${paymentMethod} (${momoNum})`
          : paymentMethod;

      // Prepare the selected items for the confirmation
      const orderedItems = state.cart
        .map((entry) => {
          const product = PRODUCTS.find(
            (item) => item.id === entry.id
          );

          return product
            ? `${product.name} × ${entry.qty}`
            : "";
        })
        .filter(Boolean)
        .join(", ");

      const confirmText = document.getElementById(
        "orderConfirmationText"
      );

      if (confirmText) {
        confirmText.textContent =
          `Reference #${orderNum}. ` +
          `Order for ${clientName}: ${orderedItems}. ` +
          `Payment: ${paymentDetail}. ` +
          `Delivery: ${address}. ` +
          `Total: ${formatMoney(calculateTotals().total)}. ` +
          `This is an order confirmation only; no payment has been processed.`;
      }

      // Clear cart after order confirmation
      state.cart = [];

      saveCart();
      renderCart();

      const formView = document.getElementById(
        "checkoutFormView"
      );

      const successView = document.getElementById(
        "checkoutSuccessView"
      );

      if (formView) {
        formView.classList.add("hidden");
      }

      if (successView) {
        successView.classList.remove("hidden");
      }

      checkoutForm.reset();
      updatePaymentUI();
    });
  }

  // Continue shopping after confirmation
  const continueShoppingBtn = document.getElementById(
    "continueShoppingBtn"
  );

  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener(
      "click",
      closeCheckoutModal
    );
  }

  // Close open overlays with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeQuickView();
      closeCartDrawer();
      closeCheckoutModal();
    }
  });
}