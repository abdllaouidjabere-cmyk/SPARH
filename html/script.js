/* ============================================
   SPARK | سبارك — JAVASCRIPT
   ============================================ */

// =============================================
// DATA — PRODUCTS
// =============================================
const PRODUCTS = [
  {
    id: 1,
    name: "اشتراك Canva EDU لمدة سنة",
    emoji: "🎨",
    badge: "اشتراك سنوي",
    description:
      "استمتع بكامل مميزات Canva التعليمية لمدة سنة كاملة. تصاميم احترافية، آلاف القوالب الجاهزة، أدوات الذكاء الاصطناعي، ومساحة تخزين سحابية ضخمة. مثالي للطلاب والمعلمين.",
    rating: 5,
    reviews: 84,
  },
  {
    id: 2,
    name: "لعبة FC25",
    emoji: "⚽",
    badge: "ألعاب",
    description:
      "احصل على نسختك من أحدث إصدار لكرة القدم EA FC 25. تجربة لعب مُحسّنة، أوضاع Ultimate Team المطوّرة، وجرافيكس خارق للعادة. متوفر للـ PS5 والـ Xbox.",
    rating: 4,
    reviews: 212,
  },
  {
    id: 3,
    name: "YouTube Premium سنة كاملة",
    emoji: "▶️",
    badge: "اشتراك سنوي",
    description:
      "شاهد يوتيوب بدون إعلانات لمدة 12 شهراً كاملة. تشغيل في الخلفية، تحميل الفيديوهات للمشاهدة offline، والوصول إلى YouTube Music Premium.",
    rating: 5,
    reviews: 178,
  },
  {
    id: 4,
    name: "Spotify Premium",
    emoji: "🎵",
    badge: "اشتراك موسيقى",
    description:
      "استمع لأكثر من 100 مليون أغنية وبودكاست بجودة عالية بدون إعلانات. تحميل الأغاني للاستماع offline وتجربة صوت Premium حقيقية.",
    rating: 5,
    reviews: 305,
  },
  {
    id: 5,
    name: "بطاقة هدايا Shahid لمدة 3 أشهر",
    emoji: "📺",
    badge: "بطاقة هدايا",
    description:
      "استمتع بأفضل المسلسلات والأفلام العربية والعالمية لمدة 3 أشهر كاملة على منصة شاهد. محتوى حصري، جودة 4K، وتجربة مشاهدة لا مثيل لها.",
    rating: 4,
    reviews: 96,
  },
  {
    id: 6,
    name: "Windows Activation Key",
    emoji: "🪟",
    badge: "مفتاح تفعيل",
    description:
      "مفتاح تفعيل أصلي لنظام Windows. تفعيل دائم، تحديثات مستمرة، وضمان 100% على صحة المفتاح. متوفر لجميع إصدارات ويندوز.",
    rating: 5,
    reviews: 421,
  },
  {
    id: 7,
    name: "Microsoft Office Key",
    emoji: "📊",
    badge: "مفتاح تفعيل",
    description:
      "مفتاح أصلي لحزمة Microsoft Office الكاملة تشمل Word، Excel، PowerPoint، Outlook والمزيد. تفعيل مدى الحياة على جهاز واحد.",
    rating: 5,
    reviews: 389,
  },
  {
    id: 8,
    name: "Canva Pro Account",
    emoji: "✨",
    badge: "حساب Pro",
    description:
      "حساب Canva Pro كامل المميزات مع وصول لأكثر من 100 مليون صورة وعنصر تصميم. خلفيات شفافة، Brand Kit، وأدوات AI تصميم متقدمة.",
    rating: 5,
    reviews: 267,
  },
];

// =============================================
// STATE
// =============================================
let cart = [];

// =============================================
// RENDER — PRODUCT CARDS
// =============================================
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = PRODUCTS.map((p) => `
    <div class="product-card" onclick="showProductDetail(${p.id})">
      <div class="card-img-wrap">
        <span class="card-img-emoji">${p.emoji}</span>
        <span class="card-img-label">Product Image Here</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.name}</h3>
        <button class="card-cta">عرض التفاصيل ←</button>
      </div>
    </div>
  `).join("");
}

// =============================================
// RENDER — PRODUCT DETAIL
// =============================================
function showProductDetail(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  const inCart = cart.some((item) => item.id === id);
  const stars = "⭐".repeat(p.rating) + "☆".repeat(5 - p.rating);

  document.getElementById("detailContainer").innerHTML = `
    <div class="detail-img-wrap">
      <span class="detail-img-emoji">${p.emoji}</span>
      <span class="detail-img-label">Product Image Here</span>
    </div>
    <div class="detail-info">
      <span class="detail-badge">✦ ${p.badge}</span>
      <h1 class="detail-title">${p.name}</h1>
      <p class="detail-desc">${p.description}</p>
      <div class="detail-rating">
        <span class="stars">${stars}</span>
        <span class="rating-text">${p.rating}.0 (${p.reviews} تقييم)</span>
      </div>
      <button
        class="add-cart-btn ${inCart ? "added" : ""}"
        id="addCartBtn-${id}"
        onclick="toggleCart_item(${id})"
      >
        ${inCart ? "✔ تمت الإضافة" : "🛒 إضافة إلى السلة"}
      </button>
    </div>
  `;

  showPage("detail");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =============================================
// PAGE NAVIGATION
// =============================================
function showPage(page) {
  const hero = document.getElementById("heroSection");
  const products = document.getElementById("products");
  const detail = document.getElementById("productDetailPage");

  if (page === "home") {
    hero.classList.remove("hidden");
    products.classList.remove("hidden");
    detail.classList.add("hidden");
  } else if (page === "detail") {
    hero.classList.add("hidden");
    products.classList.add("hidden");
    detail.classList.remove("hidden");
  }
}

// =============================================
// CART — TOGGLE ADD/REMOVE FROM DETAIL PAGE
// =============================================
function toggleCart_item(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  const existIndex = cart.findIndex((item) => item.id === id);
  const btn = document.getElementById(`addCartBtn-${id}`);

  if (existIndex >= 0) {
    cart.splice(existIndex, 1);
    if (btn) {
      btn.classList.remove("added");
      btn.textContent = "🛒 إضافة إلى السلة";
    }
  } else {
    cart.push({ id: p.id, name: p.name, emoji: p.emoji });
    if (btn) {
      btn.classList.add("added");
      btn.textContent = "✔ تمت الإضافة";
    }
  }

  updateCartCount();
  renderCartItems();
}

// =============================================
// CART — REMOVE (from sidebar)
// =============================================
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartCount();
  renderCartItems();

  // update detail page button if visible
  const btn = document.getElementById(`addCartBtn-${id}`);
  if (btn) {
    btn.classList.remove("added");
    btn.textContent = "🛒 إضافة إلى السلة";
  }
}

// =============================================
// CART — UI
// =============================================
function updateCartCount() {
  const el = document.getElementById("cartCount");
  el.textContent = cart.length;
  el.style.transform = "scale(1.3)";
  setTimeout(() => (el.style.transform = "scale(1)"), 200);
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">سلتك فارغة! 🛒</p>`;
    footer.innerHTML = "";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
      </div>
      <button class="cart-remove-btn" onclick="removeFromCart(${item.id})" title="حذف">🗑</button>
    </div>
  `
    )
    .join("");

  footer.innerHTML = `
    <button class="checkout-btn" onclick="openCheckout()">
      إتمام الطلب (${cart.length} منتج)
    </button>
  `;
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  const isOpen = !sidebar.classList.contains("hidden");

  if (isOpen) {
    sidebar.classList.add("hidden");
    overlay.classList.add("hidden");
  } else {
    sidebar.classList.remove("hidden");
    overlay.classList.remove("hidden");
    renderCartItems();
  }
}

// =============================================
// CHECKOUT
// =============================================
function openCheckout() {
  if (cart.length === 0) {
    alert("السلة فارغة، أضف منتجات أولاً!");
    return;
  }
  // close cart sidebar first
  document.getElementById("cartSidebar").classList.add("hidden");
  document.getElementById("cartOverlay").classList.add("hidden");
  // show modal
  document.getElementById("checkoutOverlay").classList.remove("hidden");
}

function closeCheckout() {
  document.getElementById("checkoutOverlay").classList.add("hidden");
}

function sendWhatsApp() {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();

  if (!name) {
    alert("يرجى إدخال اسمك الكريم.");
    document.getElementById("customerName").focus();
    return;
  }
  if (!phone) {
    alert("يرجى إدخال رقم الجوال.");
    document.getElementById("customerPhone").focus();
    return;
  }

  const productsList = cart.map((item, i) => `${i + 1}. ${item.name}`).join("\n");

  const message =
    `مرحبا، اسمي: ${name}\n` +
    `رقم هاتفي: ${phone}\n\n` +
    `أرغب في طلب المنتجات التالية:\n${productsList}`;

  const encoded = encodeURIComponent(message);
  const waNumber = "966544957118";
  const waURL = `https://wa.me/${waNumber}?text=${encoded}`;

  window.open(waURL, "_blank");
  closeCheckout();
}

// close checkout modal on overlay click
document.getElementById("checkoutOverlay").addEventListener("click", function (e) {
  if (e.target === this) closeCheckout();
});

// =============================================
// INIT
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
});
