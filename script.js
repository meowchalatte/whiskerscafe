/* =====================================================
   WHISKERS' CAFE — settings you can edit
   ===================================================== */
const ORDER_URL = "https://script.google.com/macros/s/AKfycbxqMcRoZYDko01ZWfokn5z3fCrHDnPSgBn5IN3pmBJ_BevnLhQ7fLsn0J208Ol1VvcVqw/exec";
const CONTACT_HANDLE = "@junieeday";

// Paste your Canva template link here. It powers the "Share your visit using our template!" button in the cat room.
const SHARE_TEMPLATE_URL = "https://canva.link/zwkjfb2p2qksi18";

// The barista shown in the cat room. Edit the name, title and intro.
const BARISTA = {
  name: "Nari",
  title: "Barista of the day",
  photo: "baristanari.jpg",
  intro: "Hi! I'm Nari, and I'll be looking after your order today. Feel free to look around, get comfortable, and say hello to the cats while you wait.",
  greeting: "Welcome to the cat room! Say hi while we prepare your order. I'll reply when I can ♡"
};
// These are the fallback values above. If a barista is on shift, their profile
// from the barista portal (name, photo, bio, greeting) replaces them.
const BARISTA_DEFAULTS = { ...BARISTA };

const TRACKS = [
  {
    title: "Bibingka",
    artist: "Ben & Ben",
    src: "music/Bibingka - BEN & BEN (Lyric Video).mp3"
  },
  {
    title: "Alas Dose",
    artist: "Cup of Joe",
    src: "music/ALAS DOSE - CUP OF JOE ( LYRIC VIDEO).mp3"
  },
  {
    title: "Santa Tell Me",
    artist: "Ariana Grande",
    src: "music/Ariana Grande – Santa Tell Me.mp3"
  },
  {
    title: "Santa Doesn't Know You Like I Do",
    artist: "Sabrina Carpenter",
    src: "music/Sabrina Carpenter - santa doesnt know you like i do (Lyrics).mp3"
  },
  {
    title: "Fallingforyou",
    artist: "The 1975",
    src: "music/fallingforyou __ the 1975 lyrics.mp3"
  },
  {
    title: "Na Para Bang",
    artist: "Mariah Deborah",
    src: "music/Mariah Deborah - Na Para Bang _ Lyrics.mp3"
  },
  {
    title: "Bags",
    artist: "Clairo",
    src: "music/Clairo - Bags (Lyrics).mp3"
  }
];

// Menu items shown on the landing page (by product id)
const FEATURED_IDS = [17, 21, 25, 31, 20];

const products = [
  {
    id: 1,
    name: "Classic Meowcha",
    category: "Matcha",
    price: 180,
    description: "Classic ceremonial-style matcha with fresh milk.",
    tag: "BESTSELLER",
    image: "matchalatte.jpg"
  },
  {
    id: 2,
    name: "Berry Good Matcha",
    category: "Matcha",
    price: 190,
    description: "Sweet strawberry layer meets bold matcha.",
    tag: "A LITTLE SWEET",
    image: "strawberrymatcha.jpg"
  },
  {
    id: 3,
    name: "Ubelievably Matcha",
    category: "Matcha",
    price: 190,
    description: "Purple-and-green kind of love.",
    tag: "FAN FAVORITE",
    image: "ubematcha.jpg"
  },
  {
    id: 4,
    name: "Pawffee Latte",
    category: "Coffee",
    price: 170,
    description: "Smooth espresso and creamy milk.",
    tag: "COZY PICK",
    image: "cafelatte.jpg"
  },
  {
    id: 5,
    name: "Caramel Catastrophe",
    category: "Coffee",
    price: 175,
    description: "Espresso, milk, vanilla, and caramel.",
    tag: "FAN FAVORITE",
    image: "carmac.png"
  },
  {
    id: 6,
    name: "Banana-rama",
    category: "Coffee",
    price: 180,
    description: "Coffee with a smooth banana-milk twist.",
    tag: "COZY PICK",
    image: "bananalatte.jpg"
  },
  {
    id: 7,
    name: "Strawbeary Fields",
    category: "Non-coffee",
    price: 170,
    description: "Strawberry milk with real fruit bits.",
    tag: "NON-COFFEE",
    image: "strawberrymilk.jpg"
  },
  {
    id: 8,
    name: "Hojicha the Limit",
    category: "Non-coffee",
    price: 180,
    description: "Roasted Japanese green tea blended with milk.",
    tag: "NON-COFFEE",
    image: "hojichalatte.jpg"
  },
  {
    id: 9,
    name: "Mango No. 5",
    category: "Refreshers",
    price: 170,
    description: "A refreshing mix of mango, lime, and sparkling soda.",
    tag: "SUMMER FAVORITE",
    image: "mangolime.jpg"
  },
  {
    id: 10,
    name: "Matcha Made in Heaven",
    category: "Desserts",
    price: 210,
    description: "A rich and velvety cheesecake infused with matcha.",
    tag: "BALANCED SWEETNESS",
    image: "matchacheesecake.jpg"
  },
  {
    id: 11,
    name: "The Chonky Brownie",
    category: "Desserts",
    price: 110,
    description: "A thick, fudgy chocolate brownie with a chewy center.",
    tag: "COZY PICK",
    image: "brownies.jpg"
  },
  {
    id: 12,
    name: "Nutty by Nature",
    category: "Desserts",
    price: 110,
    description: "Cookies filled with smooth pistachio cream.",
    tag: "FAN FAVORITE",
    image: "pistachiocookies.jpg"
  },
  {
    id: 13,
    name: "Brulee Me Away",
    category: "Desserts",
    price: 125,
    description: "Fluffy donuts filled with custard and topped with caramelized sugar shell.",
    tag: "SWEET TREAT",
    image: "cremedonuts.jpg"
  },
  {
    id: 14,
    name: "Purrito Chicken Bowl",
    category: "Meals",
    price: 195,
    description: "A hearty rice bowl topped with crispy chicken and a savory sauce.",
    tag: "COMFORT PICK",
    image: "chickenbowl.jpg"
  },
  {
    id: 15,
    name: "Pesto Paws",
    category: "Meals",
    price: 215,
    description: "Pasta tossed in fragrant pesto sauce for a simple, savory bite.",
    tag: "PASTA",
    image: "pestopasta.jpg"
  },
  {
    id: 16,
    name: "Crispy Business",
    category: "Meals",
    price: 215,
    description: "Japanese-style chicken marinated in savory seasonings and served with delicious dipping sauce.",
    tag: "SAVORY",
    image: "karaage.jpg"
  },
  {
    id: 17,
    name: "Matcha Gabi",
    category: "Season Specials",
    price: 210,
    description: "Matcha with Creme Brulee on top.",
    tag: "MATCHA",
    image: "matchagabi.jpg"
  },
  {
    id: 18,
    name: "Chocolata Snow",
    category: "Season Specials",
    price: 190,
    description: "Matcha latte with a chocolate base, finished with a snowman on top.",
    tag: "MATCHA",
    image: "chocolatasnow.jpg"
  },
  {
    id: 19,
    name: "Warm Mallows",
    category: "Season Specials",
    price: 185,
    description: "Hot matcha latte with marshmallows.",
    tag: "MATCHA",
    image: "warmmallows.jpg"
  },
  {
    id: 20,
    name: "Merry Gato",
    category: "Season Specials",
    price: 180,
    description: "Vanilla ice cream meets a warm pour of chocolate.",
    tag: "NON-COFFEE",
    image: "merrygato.jpg"
  },
  {
    id: 21,
    name: "Puto Brewmbong",
    category: "Season Specials",
    price: 190,
    description: "Creamy latte inspired by Puto Bumbong.",
    tag: "COFFEE",
    image: "putobrewmbong.jpg"
  },
  {
    id: 22,
    name: "Gingerbread Crush",
    category: "Season Specials",
    price: 185,
    description: "Rich espresso and milk infused with gingerbread spices.",
    tag: "COFFEE",
    image: "gingerbreadcrush.jpg"
  },
  {
    id: 23,
    name: "Whiskey Christmas",
    category: "Season Specials",
    price: 220,
    description: "Blend of masala chai-infused rye whiskey and rich East India Solera sherry.",
    tag: "ALCOHOL",
    image: "whiskeychristmas.jpg"
  },
  {
    id: 24,
    name: "Snowman's Martini",
    category: "Season Specials",
    price: 220,
    description: "A martini made with vodka, crème de cacao, and milk, blending into a dessert-like cocktail.",
    tag: "ALCOHOL",
    image: "snowmansmartini.jpg"
  },
  {
    id: 25,
    name: "Granada Spritz",
    category: "Season Specials",
    price: 220,
    description: "A melon and lime cocktail topped with sparkling wine, finished with mint and pomegranate.",
    tag: "ALCOHOL",
    image: "granadaspritz.jpg"
  },
   {
    id: 26,
    name: "Deer Santa",
    category: "Season Specials",
    price: 200,
    description: "A buttery croissant dipped in chocolate and decorated as a reindeer and Santa.",
    tag: "TREATS",
    image: "deersanta.jpg"
  },
  {
    id: 27,
    name: "North Pole Club",
    category: "Season Specials",
    price: 190,
    description: "An assortment of chocolate and butter cookies, decorated for the Christmas season.",
    tag: "TREATS",
    image: "northpoleclub.jpg"
  },
  {
    id: 28,
    name: "Apple of My Pie",
    category: "Season Specials",
    price: 230,
    description: "A classic apple pie with cinnamon-spiced apples and wrapped with golden crust.",
    tag: "TREATS",
    image: "appleofmypie.jpg"
  },
  {
    id: 29,
    name: "Hi-Ho Eclairs",
    category: "Season Specials",
    price: 190,
    description: "Choux pastry filled with cream and topped with festive decorations.",
    tag: "TREATS",
    image: "hi-hoeclairs.jpg"
  },
  {
    id: 30,
    name: "Little Treet",
    category: "Season Specials",
    price: 165,
    description: "Cheesecake in a cup and topped with a Christmas Tree.",
    tag: "TREATS",
    image: "littletreet.jpg"
  },
  {
    id: 31,
    name: "Naughty Santa",
    category: "Season Specials",
    price: 280,
    description: "A Christmas trompe-l’œil dessert that looks like a holiday ornament, but reveals a sweet surprise.",
    tag: "TREATS",
    image: "naughtysanta.jpg"
  },
];

// "Meet the cats of the cafe"
const cats = [
  {
    name: "Marmalade",
    role: "HEAD GREETER",
    bio: "The orange tabby that welcomes every guest at the door.",
    photo: "marmalade.jpg"
  },
  {
    name: "Mochi",
    role: "CHIEF CUDDLE OFFICER",
    bio: "The soft and round ragdoll that asks for pets every 2 minutes.",
    photo: "mochii.jpg"
  },
  {
    name: "Miso",
    role: "LAP INSPECTOR",
    bio: "The russian blue cat that will find your lap within five minutes of you sitting down.",
    photo: "miso.jpg"
  },
  {
    name: "Oreo",
    role: "SNACK SUPERVISOR",
    bio: "Pretends not to care about treats. Cares a lot about treats. Typical tuxedos.",
    photo: "oreo.jpg"
  }
];

// Cat care rules shown next to the cats.
const catRules = [
  "Wash or sanitize your hands before and after petting the cats.",
  "Let the cats come to you. Never chase, grab, or pick them up.",
  "Pet gently on the head and back. Skip the belly, tail, and paws unless they invite you.",
  "Keep your voice soft and your movements slow. No flash photos, please.",
  "Never wake a sleeping cat.",
  "Please don't feed the cats. Ask the staff for treats to give.",
  "Keep your food, drinks, and bags out of the cats' reach.",
  "If a cat walks away, let them go. They need their space too."
];

// "Ask Whiskers" FAQ — edit the questions/answers. "keywords" help match typed questions.
const FAQ_FALLBACK = "Meow! I'm just a little automated helper, so I couldn't find an answer to that one. Please message " + CONTACT_HANDLE + " directly and they'll help you out ♡";

const faqs = [
  {
    q: "What's on the menu?",
    a: "We have matcha, coffee, non-coffee drinks, refreshers, desserts, and meals. You can find the full menu and prices under Order Now.",
    keywords: [
      "menu", "drink", "drinks", "food", "treat", "treats", "price", "prices",
      "how much", "cost", "magkano", "presyo", "matcha", "coffee", "dessert",
      "desserts", "meal", "meals"
    ]
  },
  {
    q: "How do I place an order?",
    a: "Just open Order Now, choose what you'd like, and head to checkout. Fill in your details and place your order. You'll receive a receipt with a four-character order code afterward.",
    keywords: [
      "how to order", "place an order", "place order", "order", "paano", "buy",
      "checkout", "how do i"
    ]
  },
  {
    q: "What do I do after I order?",
    a: "Once your receipt appears, save a screenshot and send it to " + CONTACT_HANDLE + " for confirmation. Don't forget to include your order code.",
    keywords: [
      "order code", "code", "receipt", "ticket", "reference", "order number",
      "screenshot", "after i order", "what now", "next step", "confirm", "send"
    ]
  },
  {
    q: "Can I change my order?",
    a: "You can still make changes before placing your order. Just go back to the menu and adjust your items. If you've already submitted it, message " + CONTACT_HANDLE + " so they can help you.",
    keywords: [
      "change", "edit", "cancel", "mistake", "wrong", "remove", "modify",
      "update my order"
    ]
  },
  {
    q: "Can I order for someone else?",
    a: "Yes! There's a Recipient field at checkout where you can enter the name of the person you're ordering for. You can leave it blank if the order is for you.",
    keywords: [
      "recipient", "someone", "gift", "friend", "for my", "treat someone",
      "surprise"
    ]
  },
  {
    q: "Dine-in or takeout?",
    a: "You can choose between Dine-in and Takeout at checkout. Dine-in guests can also enter the Cat Room after ordering, where you can meet the cats and chat with other guests while you wait.",
    keywords: [
      "dine", "dine-in", "takeout", "take out", "take-out", "pickup", "pick up",
      "to go", "special instructions", "cat room", "cat experience", "experience"
    ]
  },
  {
    q: "Are there really cats at the cafe?",
    a: "Of course! We have four resident cats: Marmalade, Mochi, Miso, and Oreo. You can meet them in the Meet the Cats section. Just remember to check the cat care rules before visiting.",
    keywords: [
      "cat", "cats", "kitty", "kitties", "pusa", "meet", "floof", "rules", "rule",
      "care", "pet the cats", "touch", "feed"
    ]
  },
  {
    q: "How do I leave a review?",
    a: "Head to the Reviews section, choose your star rating, and leave a comment. Your review will appear once it's approved.",
    keywords: [
      "review", "reviews", "rate", "rating", "feedback", "comment", "comments",
      "stars"
    ]
  },
  {
    q: "Is Whiskers' Cafe a real cafe?",
    a: "Whiskers' Cafe is a fictional cafe made for roleplay. The orders, menu, and cafe experience are all part of the project, so no actual food or drinks are sold or delivered.",
    keywords: [
      "real", "roleplay", "role play", "fake", "legit", "actually", "exist", "rp",
      "pretend"
    ]
  },
  {
    q: "What happens to my information?",
    a: "The details you provide when ordering or chatting are stored in our cafe's Google Sheets records, managed by " + CONTACT_HANDLE + ". They're used to manage orders and keep the cafe running. You can contact the owner if you'd like to request the removal of your records. You can also read the full privacy notice at the bottom of this page.",
    keywords: [
      "privacy", "data", "information", "safe", "personal", "details", "secure",
      "delete", "stored"
    ]
  },
  {
    q: "How do I contact the cafe?",
    a: "You can send a message directly to " + CONTACT_HANDLE + " if you have a question or need help with something.",
    keywords: [
      "contact", "message", "reach", "talk to", "owner", "help", "support",
      "instagram", "email", "dm"
    ]
  }
];

/* =====================================================
   Tunable numbers
   ===================================================== */
const MAX_QTY_PER_ITEM = 50;
const REVIEWS_PER_PAGE = 6;
const REVIEWS_LOAD_MARGIN = "300px";    // start loading reviews a bit before they scroll into view
const CAT_CHAT_REFRESH_MS = 4000;
const LOUNGE_REFRESH_MS = 5000;
const LOUNGE_MAX_MESSAGES = 50;
const BOT_REPLY_DELAY_MS = 350;
const MIN_FAQ_MATCH_SCORE = 3;
const TONE_COUNT = 3;                   // matches .tone-0, .tone-1, .tone-2 in the CSS
const NOTE_INTERVAL_MS = 700;
const MAX_FLYING_NOTES = 10;
const NOTE_SYMBOLS = ["♪", "♫", "♬", "♩"];
const NOTE_COLORS = ["#87977a", "#a7796d", "#465844", "#b9a1c4"];

const RECEIPT_COLORS = {
  sage: "#465844",
  ink: "#354536",
  muted: "#788074",
  rose: "#a7796d",
  dashes: "#c9cfbf",
  paper: "#fffdf7",
  border: "#87977a"
};

/* =====================================================
   Helpers
   ===================================================== */
const byId = id => document.getElementById(id);
const formatMoney = amount => "₱" + Number(amount).toFixed(2);
const findProduct = id => products.find(product => product.id === id);

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => HTML_ESCAPES[char]);

const isNearBottom = (box, distance) => box.scrollHeight - box.scrollTop - box.clientHeight < distance;

const formatDateTime = date => date.toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" });

function formatTime(value) {
  const date = new Date(value);
  if (isNaN(date)) return "";
  return date.toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" });
}

/* =====================================================
   State
   ===================================================== */
let cart = [];
let currentCategory = "All";
let currentStep = 1;
let lastOrder = null;

try {
  cart = JSON.parse(localStorage.getItem("whiskersCart") || "[]")
    .filter(item => findProduct(item.id) && item.qty > 0);
} catch (error) {
  cart = [];
}

/* =====================================================
   Cart
   ===================================================== */
function saveCart() {
  try {
    localStorage.setItem("whiskersCart", JSON.stringify(cart));
  } catch (error) {
    // Storage can be blocked (private mode); the cart just won't survive a refresh.
  }
}

const quantityOf = id => {
  const item = cart.find(entry => entry.id === id);
  return item ? item.qty : 0;
};
const cartItemCount = () => cart.reduce((sum, item) => sum + item.qty, 0);
const cartTotal = () => cart.reduce((sum, item) => sum + findProduct(item.id).price * item.qty, 0);

function setQuantity(id, qty) {
  qty = Math.max(0, Math.min(MAX_QTY_PER_ITEM, qty));
  const item = cart.find(entry => entry.id === id);

  if (item && qty === 0) {
    cart = cart.filter(entry => entry.id !== id);
  } else if (item) {
    item.qty = qty;
  } else if (qty > 0) {
    cart.push({ id, qty });
  }
  updateCartUI();
}

function updateCartUI() {
  saveCart();
  const count = cartItemCount();

  byId("cartCount").textContent = count;
  byId("cartCount").hidden = count === 0;
  byId("barCount").textContent = count + (count === 1 ? " item" : " items");
  byId("barTotal").textContent = formatMoney(cartTotal());
  byId("toCheckout").disabled = count === 0;
  byId("checkoutTotal").textContent = formatMoney(cartTotal());

  refreshProductControls();
  renderCheckoutSummary();
  syncStepper();
}

/* =====================================================
   Landing page: featured items, cats, cat rules
   ===================================================== */
byId("featuredGrid").innerHTML = FEATURED_IDS
  .map(findProduct)
  .filter(Boolean)
  .map(product => `
    <article class="product-card clickable" data-open-order>
      <div class="product-image">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="product-tag">${escapeHtml(product.tag)}</span>
      </div>
      <div class="product-info">
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="product-bottom">
          <span class="price">${formatMoney(product.price)}</span>
          <span class="view-link">Order ↗</span>
        </div>
      </div>
    </article>`)
  .join("");

byId("catGrid").innerHTML = cats
  .map((cat, index) => `
    <article class="cat-card">
      <div class="cat-photo tone-${index % TONE_COUNT}">
        <span class="cat-emoji" aria-hidden="true">🐱</span>
        ${cat.photo ? `<img src="${escapeHtml(cat.photo)}" alt="${escapeHtml(cat.name)}, one of the cafe cats" loading="lazy" onerror="this.remove()">` : ""}
      </div>
      <p class="cat-role">${escapeHtml(cat.role)}</p>
      <h3>${escapeHtml(cat.name)}</h3>
      <p class="cat-bio">${escapeHtml(cat.bio)}</p>
    </article>`)
  .join("");

byId("catRules").innerHTML = catRules.map(rule => `<li>${escapeHtml(rule)}</li>`).join("");

/* =====================================================
   Order app: step 1 (menu)
   ===================================================== */
function productControlsHtml(product) {
  const qty = quantityOf(product.id);
  const name = escapeHtml(product.name);

  if (qty === 0) {
    return `<button class="add-button" data-add="${product.id}" aria-label="Add ${name} to your order">+</button>`;
  }
  return `
    <div class="mini-qty">
      <button data-dec="${product.id}" aria-label="Remove one ${name}">−</button>
      <span>${qty}</span>
      <button data-inc="${product.id}" aria-label="Add one more ${name}">+</button>
    </div>`;
}

function renderProducts() {
  const shown = currentCategory === "All"
    ? products
    : products.filter(product => product.category === currentCategory);

  byId("productGrid").innerHTML = shown.map(product => `
    <article class="product-card" data-pid="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="product-tag">${escapeHtml(product.tag)}</span>
      </div>
      <div class="product-info">
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="product-bottom">
          <span class="price">${formatMoney(product.price)}</span>
          <span class="product-controls">${productControlsHtml(product)}</span>
        </div>
      </div>
    </article>`).join("") || '<p class="no-products">No items in this category yet.</p>';
}

function refreshProductControls() {
  document.querySelectorAll("#productGrid .product-card").forEach(card => {
    const product = findProduct(Number(card.dataset.pid));
    card.querySelector(".product-controls").innerHTML = productControlsHtml(product);
  });
}

const categoryButtons = document.querySelectorAll("#categoryTabs button");
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(other => other.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderProducts();
  });
});

/* =====================================================
   Order app: step 2 (checkout)
   ===================================================== */
function renderCheckoutSummary() {
  const box = byId("summaryItems");

  if (!cart.length) {
    box.innerHTML = '<div class="empty-cart">Your order is empty. Tap "Add more drinks" to pick something lovely. ♡</div>';
    byId("placeOrder").disabled = true;
    return;
  }

  byId("placeOrder").disabled = false;
  box.innerHTML = cart.map(item => {
    const product = findProduct(item.id);
    return `
      <div class="cart-row">
        <div>
          <h4>${escapeHtml(product.name)}</h4>
          <small>${formatMoney(product.price)} each</small>
          <div class="quantity-controls">
            <button type="button" data-dec="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-inc="${product.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <span class="cart-line-price">${formatMoney(product.price * item.qty)}</span>
      </div>`;
  }).join("");
}

byId("checkoutForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!cart.length) return;

  const form = event.currentTarget;
  const errorBox = byId("orderError");
  errorBox.hidden = true;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const order = {
    name: String(data.get("customer") || "").trim(),
    username: String(data.get("username") || "").trim(),
    recipient: String(data.get("recipient") || "").trim(),
    orderType: data.get("orderType"),
    notes: String(data.get("notes") || "").trim(),
    items: cart.map(item => ({ name: findProduct(item.id).name, quantity: item.qty }))
  };

  if (!order.name || !order.username) {
    errorBox.textContent = "Please fill in your name and username.";
    errorBox.hidden = false;
    return;
  }

  const placeOrderButton = byId("placeOrder");
  placeOrderButton.disabled = true;
  placeOrderButton.textContent = "Sending your order...";

  try {
    const result = await sendToSheet(order);

    lastOrder = {
      code: result.orderId,
      total: result.total,
      date: new Date(),
      name: order.name,
      username: order.username,
      recipient: order.recipient,
      orderType: order.orderType,
      notes: order.notes,
      items: cart.map(item => {
        const product = findProduct(item.id);
        return { name: product.name, qty: item.qty, unit: product.price };
      })
    };

    cart = [];
    updateCartUI();
    form.reset();
    updateTypeHint();
    renderReceipt();
    showStep(3);
  } catch (error) {
    errorBox.textContent = "Sorry, we couldn't send your order: " + error.message + " Please try again.";
    errorBox.hidden = false;
  } finally {
    placeOrderButton.textContent = "Place order";
    placeOrderButton.disabled = cart.length === 0;
  }
});

function updateTypeHint() {
  const selected = document.querySelector('#checkoutForm input[name="orderType"]:checked');
  const isDineIn = selected.value === "Dine-in";
  const hint = byId("typeHint");

  hint.textContent = isDineIn
    ? "🐾 Dine-in guests get the cat experience! After you order, your receipt page will have a button to enter the cat room."
    : "Tip: choose Dine-in to enjoy the cat experience, too!";
  hint.classList.toggle("on", isDineIn);
}

document.querySelectorAll('#checkoutForm input[name="orderType"]').forEach(radio => {
  radio.addEventListener("change", updateTypeHint);
});
updateTypeHint();

/* =====================================================
   Order app: step 3 (receipt)
   ===================================================== */
function renderReceipt() {
  const order = lastOrder;
  if (!order) return;

  const details = [
    ["Date", formatDateTime(order.date)],
    ["Name", order.name],
    ["Username", order.username]
  ];
  if (order.recipient) details.push(["Recipient", order.recipient]);
  details.push(["Order type", order.orderType]);
  if (order.notes) details.push(["Notes", order.notes]);

  byId("receipt").innerHTML = `
    <div class="receipt-head">
      <span class="brand-mark">w<span>✿</span></span>
      <h3>Whiskers' Cafe</h3>
      <p>ORDER RECEIPT</p>
    </div>
    <div class="receipt-code"><small>ORDER CODE</small><strong>${escapeHtml(order.code)}</strong></div>
    <dl class="receipt-meta">
      ${details.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
    </dl>
    <ul class="receipt-items">
      ${order.items.map(item => `<li><span>${item.qty} × ${escapeHtml(item.name)}</span><b>${formatMoney(item.unit * item.qty)}</b></li>`).join("")}
    </ul>
    <div class="receipt-total"><span>Total</span><strong>${formatMoney(order.total)}</strong></div>
    <p class="receipt-foot">Thank you for ordering! ♡<br>For roleplay purposes only.</p>`;

  // Only dine-in guests get the cat room button
  byId("catRoomBox").hidden = order.orderType !== "Dine-in";
}

/* Split a line of text so it fits inside maxWidth on the canvas */
function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = "";

  text.split(/\s+/).forEach(word => {
    const attempt = line ? line + " " + word : word;
    if (ctx.measureText(attempt).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = attempt;
    }
  });

  if (line) lines.push(line);
  return lines;
}

/* "ORDER RECEIPT" -> "O R D E R   R E C E I P T" (canvas has no letter-spacing everywhere) */
const spreadLetters = text => text.split(" ").map(word => word.split("").join(" ")).join("   ");

/* Draws the receipt and returns its total height, so it can be measured first and drawn second */
function drawReceipt(ctx, width, order) {
  const { sage, ink, muted, rose, dashes } = RECEIPT_COLORS;
  const sidePadding = 34;
  const centerX = width / 2;
  const sansBold10 = '700 10px "DM Sans", sans-serif';

  function drawDashedLine(y) {
    ctx.save();
    ctx.strokeStyle = dashes;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(sidePadding, y);
    ctx.lineTo(width - sidePadding, y);
    ctx.stroke();
    ctx.restore();
  }

  function drawRow(label, value, y, labelColor, valueColor) {
    ctx.textAlign = "left";
    ctx.fillStyle = labelColor;
    ctx.fillText(label, sidePadding, y);
    ctx.textAlign = "right";
    ctx.fillStyle = valueColor;
    ctx.fillText(value, width - sidePadding, y);
  }

  let y = 54;

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = sage;
  ctx.font = '700 28px "Playfair Display", Georgia, serif';
  ctx.fillText("Whiskers' Cafe", centerX, y);

  y += 24;
  ctx.fillStyle = muted;
  ctx.font = sansBold10;
  ctx.fillText(spreadLetters("ORDER RECEIPT"), centerX, y);

  // Order code, drawn one character at a time so the gaps stay even
  y += 36;
  ctx.font = sansBold10;
  ctx.fillText("ORDER CODE", centerX, y);

  y += 46;
  ctx.fillStyle = sage;
  ctx.font = '700 44px "DM Sans", sans-serif';
  const letterGap = 12;
  const letters = order.code.split("");
  const letterWidths = letters.map(letter => ctx.measureText(letter).width);
  const codeWidth = letterWidths.reduce((a, b) => a + b, 0) + letterGap * (letters.length - 1);
  let x = centerX - codeWidth / 2;
  ctx.textAlign = "left";
  letters.forEach((letter, index) => {
    ctx.fillText(letter, x, y);
    x += letterWidths[index] + letterGap;
  });

  y += 28;
  drawDashedLine(y);
  y += 28;

  // Order details
  ctx.font = '400 13px "DM Sans", sans-serif';
  const details = [
    ["Date", formatDateTime(order.date)],
    ["Name", order.name],
    ["Username", order.username]
  ];
  if (order.recipient) details.push(["Recipient", order.recipient]);
  details.push(["Order type", order.orderType]);

  details.forEach(([label, value]) => {
    drawRow(label, value, y, muted, ink);
    y += 24;
  });

  if (order.notes) {
    ctx.textAlign = "left";
    ctx.fillStyle = muted;
    ctx.fillText("Notes", sidePadding, y);
    y += 20;
    ctx.fillStyle = ink;
    wrapText(ctx, order.notes, width - sidePadding * 2).forEach(line => {
      ctx.fillText(line, sidePadding, y);
      y += 18;
    });
    y += 4;
  }

  y += 2;
  drawDashedLine(y);
  y += 28;

  // Items
  order.items.forEach(item => {
    drawRow(item.qty + " × " + item.name, formatMoney(item.unit * item.qty), y, ink, ink);
    y += 26;
  });

  y += 2;
  drawDashedLine(y);
  y += 32;

  // Total
  ctx.font = '700 16px "DM Sans", sans-serif';
  drawRow("Total", formatMoney(order.total), y, sage, sage);

  // Footer
  y += 50;
  ctx.textAlign = "center";
  ctx.fillStyle = rose;
  ctx.font = 'italic 600 15px "Playfair Display", Georgia, serif';
  ctx.fillText("Thank you for ordering! ♡", centerX, y);

  y += 24;
  ctx.fillStyle = muted;
  ctx.font = sansBold10;
  ctx.fillText("FOR ROLEPLAY PURPOSES ONLY.", centerX, y);

  return y + 36;
}

async function saveReceiptImage() {
  const order = lastOrder;
  if (!order) return;

  try {
    await Promise.all([
      document.fonts.load('700 28px "Playfair Display"'),
      document.fonts.load('700 44px "DM Sans"'),
      document.fonts.load('400 13px "DM Sans"')
    ]);
  } catch (error) {
    // If the fonts can't load we still draw the receipt with the fallback fonts.
  }

  const width = 440;
  const scale = 2;    // draw at 2x so the saved image stays sharp

  // First pass on a throwaway canvas, just to find out how tall the receipt is
  const height = drawReceipt(document.createElement("canvas").getContext("2d"), width, order);

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  ctx.fillStyle = RECEIPT_COLORS.paper;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = RECEIPT_COLORS.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, width - 16, height - 16);
  drawReceipt(ctx, width, order);

  canvas.toBlob(blob => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "whiskers-receipt-" + order.code + ".png";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }, "image/png");
}

/* =====================================================
   Order app: moving between steps
   ===================================================== */
function syncStepper() {
  document.querySelectorAll("#stepper li").forEach(item => {
    const stepNumber = Number(item.dataset.step);
    const checkoutLocked = stepNumber === 2 && cartItemCount() === 0;

    item.classList.toggle("active", stepNumber === currentStep);
    item.classList.toggle("done", stepNumber < currentStep);
    item.querySelector("button").disabled = currentStep === 3 || stepNumber === 3 || checkoutLocked;
  });
}

function showStep(stepNumber) {
  currentStep = stepNumber;
  [1, 2, 3].forEach(number => {
    byId("step" + number).hidden = number !== stepNumber;
  });
  syncStepper();
  byId("orderBar").hidden = stepNumber !== 1;
  byId("orderApp").scrollTop = 0;
}

function openOrder(stepNumber) {
  const app = byId("orderApp");
  app.classList.add("open");
  app.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll", "order-open");
  byId("mainNav").classList.remove("open");

  if (currentStep === 3 && !stepNumber) stepNumber = 1;
  renderProducts();
  showStep(stepNumber || (currentStep === 2 && cartItemCount() ? 2 : 1));
}

function closeOrder() {
  closeCatRoom();
  const app = byId("orderApp");
  app.classList.remove("open");
  app.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll", "order-open");
}

function goToStep(stepNumber) {
  if (currentStep === 3) return;
  if (stepNumber === 2 && cartItemCount() === 0) return;
  showStep(stepNumber);
}

byId("toCheckout").addEventListener("click", () => goToStep(2));
byId("closeOrder").addEventListener("click", closeOrder);
byId("saveReceipt").addEventListener("click", saveReceiptImage);
byId("newOrder").addEventListener("click", () => {
  lastOrder = null;
  byId("orderError").hidden = true;
  renderProducts();
  showStep(1);
});

/* One click handler for all the little buttons marked with data-* attributes */
const ACTION_SELECTOR = [
  "[data-add]", "[data-inc]", "[data-dec]", "[data-open-order]", "[data-open-cat-room]",
  "[data-goto]", "[data-close-order]", "[data-faq]"
].join(",");

document.addEventListener("click", event => {
  const target = event.target.closest(ACTION_SELECTOR);
  if (!target) return;
  const data = target.dataset;

  if (data.add !== undefined) {
    setQuantity(Number(data.add), 1);
  } else if (data.inc !== undefined) {
    const id = Number(data.inc);
    setQuantity(id, quantityOf(id) + 1);
  } else if (data.dec !== undefined) {
    const id = Number(data.dec);
    setQuantity(id, quantityOf(id) - 1);
  } else if (data.goto !== undefined) {
    goToStep(Number(data.goto));
  } else if (data.closeOrder !== undefined) {
    closeOrder();
  } else if (data.faq !== undefined) {
    answerFaq(Number(data.faq));
  } else if (data.openCatRoom !== undefined) {
    openCatRoom();
  } else if (data.openOrder !== undefined) {
    openOrder();
  }
});

/* =====================================================
   Talking to the Google Sheet
   ===================================================== */

/* A random id saved in the browser. It is only used to limit spam, and says nothing about who you are. */
function makeClientId() {
  return Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
}

let clientId = "";
try {
  clientId = localStorage.getItem("whiskersClient") || "";
} catch (error) {
  // Storage blocked, so we'll use a fresh id each visit.
}
if (!clientId) {
  clientId = makeClientId();
  try {
    localStorage.setItem("whiskersClient", clientId);
  } catch (error) {
    // Same as above.
  }
}

async function sendToSheet(payload) {
  // text/plain avoids a CORS preflight, which Apps Script cannot answer
  const response = await fetch(ORDER_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  const result = await response.json();
  if (!result.success) throw new Error(result.message || "Something went wrong.");
  return result;
}

async function getFromSheet(params) {
  const response = await fetch(ORDER_URL + "?" + params + "&_=" + Date.now());
  const result = await response.json();
  if (!result.success) throw new Error(result.message || "Something went wrong.");
  return result;
}

/* =====================================================
   Reviews
   ===================================================== */
let reviews = [];
let reviewsShown = REVIEWS_PER_PAGE;

const starsText = count => "★".repeat(count) + "☆".repeat(5 - count);

function renderReviews(summary) {
  const list = byId("reviewList");

  if (!reviews.length) {
    list.innerHTML = '<p class="review-empty">No reviews yet. Be the first to leave one ♡</p>';
    byId("reviewSummary").hidden = true;
    byId("moreReviews").hidden = true;
    return;
  }

  const average = summary && summary.average
    ? summary.average
    : reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const count = summary && summary.count ? summary.count : reviews.length;

  byId("reviewSummary").hidden = false;
  byId("reviewSummary").innerHTML = `
    <strong>${average.toFixed(1)}</strong>
    <div>
      <span class="stars" aria-label="${average.toFixed(1)} out of 5 stars">${starsText(Math.round(average))}</span>
      <small>${count} review${count === 1 ? "" : "s"}</small>
    </div>`;

  list.innerHTML = reviews.slice(0, reviewsShown).map(review => {
    const date = new Date(review.date);
    const when = isNaN(date) ? "" : date.toLocaleDateString("en-PH", { dateStyle: "medium" });
    return `
      <article class="review-card">
        <span class="stars" aria-label="${review.rating} out of 5 stars">${starsText(review.rating)}</span>
        <p>${escapeHtml(review.comment)}</p>
        <footer><b>${escapeHtml(review.name)}</b>${when ? `<small>${when}</small>` : ""}</footer>
      </article>`;
  }).join("");

  byId("moreReviews").hidden = reviews.length <= reviewsShown;
}

async function loadReviews() {
  try {
    const data = await getFromSheet("action=reviews");
    reviews = data.reviews || [];
    renderReviews(data);
  } catch (error) {
    byId("reviewList").innerHTML = '<p class="review-empty">We couldn\'t load the reviews right now. Please try again later.</p>';
  }
}

byId("moreReviews").addEventListener("click", () => {
  reviewsShown += REVIEWS_PER_PAGE;
  renderReviews();
});

// Only fetch the reviews once the section is close to being on screen
if ("IntersectionObserver" in window) {
  const reviewsObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      reviewsObserver.disconnect();
      loadReviews();
    }
  }, { rootMargin: REVIEWS_LOAD_MARGIN });
  reviewsObserver.observe(byId("reviews"));
} else {
  loadReviews();
}

byId("reviewForm").addEventListener("submit", async event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const errorBox = byId("reviewError");
  const doneNote = byId("reviewDone");
  errorBox.hidden = true;
  doneNote.hidden = true;

  const rating = Number(data.get("rating"));
  const comment = String(data.get("comment") || "").trim();

  if (!rating) {
    errorBox.textContent = "Please choose a star rating.";
    errorBox.hidden = false;
    return;
  }
  if (comment.length < 3) {
    errorBox.textContent = "Please write a short comment.";
    errorBox.hidden = false;
    return;
  }

  const submitButton = byId("reviewSubmit");
  submitButton.disabled = true;
  submitButton.textContent = "Posting...";

  try {
    const result = await sendToSheet({
      action: "review",
      name: String(data.get("reviewName") || "").trim(),
      rating,
      comment,
      website: String(data.get("website") || ""),
      clientId
    });

    form.reset();
    doneNote.textContent = result.approved
      ? "Thank you! Your review is now up ♡"
      : "Thank you! Your review was received and will show up here once it's been checked ♡";
    doneNote.hidden = false;
    if (result.approved) loadReviews();
  } catch (error) {
    errorBox.textContent = "Sorry, we couldn't post your review: " + error.message;
    errorBox.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Post my review";
  }
});

/* =====================================================
   Cat room (dine-in guests): barista, chat, share
   ===================================================== */
const catRoomEl = byId("catRoom");
let catChatTimer = null;
let catChatLoading = false;
let catChatSignature = "";
let catChatFirstPaint = true;
let lastCatMessages = [];

const setCatRoomStatus = text => {
  byId("catRoomStatus").textContent = text;
};

function renderCatRoomStatic() {
  const barista = BARISTA;

  byId("baristaCard").innerHTML = `
    <div class="barista-avatar">
      ${barista.photo ? `<img src="${escapeHtml(barista.photo)}" alt="${escapeHtml(barista.name)}" onerror="this.remove()">` : ""}
      <span aria-hidden="true">☕</span>
    </div>
    <div>
      <p class="eyebrow">MEET YOUR BARISTA</p>
      <h3>${escapeHtml(barista.name)}</h3>
      <p class="barista-title">${escapeHtml(barista.title)}</p>
      <p class="barista-intro">${escapeHtml(barista.intro)}</p>
    </div>`;

  byId("catRoomCats").innerHTML = cats.map((cat, index) => `
    <div class="cat-room-cat">
      <div class="cat-room-cat-photo tone-${index % TONE_COUNT}">
        <span aria-hidden="true">🐱</span>
        ${cat.photo ? `<img src="${escapeHtml(cat.photo)}" alt="${escapeHtml(cat.name)}" onerror="this.remove()">` : ""}
      </div>
      <b>${escapeHtml(cat.name)}</b>
      <small>${escapeHtml(cat.role)}</small>
    </div>`).join("");

  byId("catRoomRules").innerHTML = catRules.map(rule => `<li>${escapeHtml(rule)}</li>`).join("");

  byId("shareAction").innerHTML = SHARE_TEMPLATE_URL
    ? `<a class="button button-dark" href="${escapeHtml(SHARE_TEMPLATE_URL)}" target="_blank" rel="noopener">Open the template ↗</a>`
    : `<button class="button button-dark" type="button" disabled>Template coming soon</button>`;
}

function catRoomMessageClass(message, myNickname) {
  if (message.role === "barista") return "barista";
  if (myNickname && message.name === myNickname) return "mine";
  return "guest";
}

function renderCatChat(messages) {
  const log = byId("catRoomLog");
  lastCatMessages = messages;
  const signature = JSON.stringify([BARISTA.name, BARISTA.greeting, messages]);
  if (signature === catChatSignature && !catChatFirstPaint) return;
  catChatSignature = signature;

  const stickToBottom = catChatFirstPaint || isNearBottom(log, 50);
  const myNickname = byId("catRoomNickname").value.trim();

  const welcome = `
    <div class="cat-room-message barista">
      <b>${escapeHtml(BARISTA.name)} ☕</b>
      <span>${escapeHtml(BARISTA.greeting)}</span>
    </div>`;

  log.innerHTML = welcome + messages.map(message => `
    <div class="cat-room-message ${catRoomMessageClass(message, myNickname)}">
      <b>${escapeHtml(message.name)}${message.role === "barista" ? " ☕" : ""}</b>
      <span>${escapeHtml(message.message)}</span>
      <time>${formatTime(message.time)}</time>
    </div>`).join("");

  if (stickToBottom) log.scrollTop = log.scrollHeight;
  catChatFirstPaint = false;
}

async function loadCatChat() {
  if (!lastOrder || catChatLoading) return;
  catChatLoading = true;

  try {
    const data = await getFromSheet("action=chat&code=" + encodeURIComponent(lastOrder.code));
    renderCatChat(data.messages || []);
    setCatRoomStatus("");
  } catch (error) {
    setCatRoomStatus(error.message);
  } finally {
    catChatLoading = false;
  }
}

function startCatChat() {
  stopCatChat();
  catChatSignature = "";
  catChatFirstPaint = true;
  renderCatChat([]);
  loadCatChat();

  catChatTimer = setInterval(() => {
    if (document.visibilityState === "visible") loadCatChat();
  }, CAT_CHAT_REFRESH_MS);
}

function stopCatChat() {
  clearInterval(catChatTimer);
  catChatTimer = null;
}

/* Barista of the day: pulled live from the barista portal profile */
function safeImageUrl(url) {
  try {
    const parsed = new URL(url, location.href);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
  } catch (error) {
    return "";
  }
}

async function loadBarista() {
  try {
    const data = await getFromSheet("action=barista");
    const profile = data.barista;
    if (!profile) throw new Error("No barista on shift");

    Object.assign(BARISTA, {
      name: profile.displayName || BARISTA_DEFAULTS.name,
      photo: safeImageUrl(profile.photoUrl) || BARISTA_DEFAULTS.photo,
      intro: profile.bio || BARISTA_DEFAULTS.intro,
      greeting: profile.greeting || BARISTA_DEFAULTS.greeting
    });
  } catch (error) {
    // Keep whatever is already showing (the defaults at the top of this file).
    return;
  }

  renderCatRoomStatic();
  renderCatChat(lastCatMessages);
}

function openCatRoom() {
  if (!lastOrder) return;

  byId("catRoomOrder").textContent = "Your order " + lastOrder.code + " is being prepared ☕";
  byId("catRoomNickname").value = (lastOrder.name.split(/\s+/)[0] || "Guest").slice(0, 20);
  renderCatRoomStatic();
  loadBarista();
  toggleChat(false);

  catRoomEl.classList.add("open");
  catRoomEl.setAttribute("aria-hidden", "false");
  document.body.classList.remove("order-open");
  document.body.classList.add("cat-room-open");
  catRoomEl.scrollTop = 0;
  startCatChat();
}

function closeCatRoom() {
  if (!catRoomEl.classList.contains("open")) return;

  catRoomEl.classList.remove("open");
  catRoomEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cat-room-open");
  if (byId("orderApp").classList.contains("open")) document.body.classList.add("order-open");
  stopCatChat();
}

byId("catRoomBack").addEventListener("click", closeCatRoom);
byId("catRoomHome").addEventListener("click", () => {
  closeCatRoom();
  closeOrder();
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && catRoomEl.classList.contains("open")) loadCatChat();
});

byId("catRoomForm").addEventListener("submit", async event => {
  event.preventDefault();

  const input = byId("catRoomMessage");
  const text = input.value.trim();
  if (!text || !lastOrder) return;

  const nickname = (byId("catRoomNickname").value.trim() || "Guest").slice(0, 20);
  const sendButton = byId("catRoomSend");
  const log = byId("catRoomLog");

  sendButton.disabled = true;

  // Show the message straight away instead of waiting for Google Sheets
  const stickToBottom = isNearBottom(log, 80);

  const pendingBubble = document.createElement("div");
  pendingBubble.className = "cat-room-message mine";

  const nameLabel = document.createElement("b");
  nameLabel.textContent = nickname;

  const messageText = document.createElement("span");
  messageText.textContent = text;

  const timeLabel = document.createElement("time");
  timeLabel.textContent = formatTime(new Date());

  pendingBubble.append(nameLabel, messageText, timeLabel);
  log.appendChild(pendingBubble);
  if (stickToBottom) log.scrollTop = log.scrollHeight;

  input.value = "";

  try {
    await sendToSheet({
      action: "chat",
      code: lastOrder.code,
      name: nickname,
      message: text,
      clientId
    });

    setCatRoomStatus("");
    // The reload replaces the temporary bubble with the saved version
    await loadCatChat();
  } catch (error) {
    pendingBubble.remove();
    input.value = text;
    setCatRoomStatus(error.message);
  } finally {
    sendButton.disabled = false;
    input.focus();
  }
});

/* =====================================================
   Cafe Lounge (floating general chat)
   ===================================================== */
const loungeWindow = byId("loungeWindow");
const loungeToggle = byId("loungeToggle");
const loungeLog = byId("loungeLog");

let loungeTimer = null;
let loungeLoading = false;
let loungeSignature = "";
let loungeMessages = [];

function openLounge() {
  loungeWindow.classList.add("open");
  loungeWindow.setAttribute("aria-hidden", "false");
  loungeToggle.setAttribute("aria-expanded", "true");
  loadLounge();
  byId("loungeMessage").focus();
}

function closeLounge() {
  loungeWindow.classList.remove("open");
  loungeWindow.setAttribute("aria-hidden", "true");
  loungeToggle.setAttribute("aria-expanded", "false");
}

loungeToggle.addEventListener("click", () => {
  if (loungeWindow.classList.contains("open")) {
    closeLounge();
  } else {
    openLounge();
  }
});
byId("loungeClose").addEventListener("click", closeLounge);

function renderLounge(messages) {
  const signature = JSON.stringify(messages);
  if (signature === loungeSignature) return;

  const stickToBottom = isNearBottom(loungeLog, 70);
  loungeSignature = signature;
  loungeMessages = messages;

  if (!messages.length) {
    loungeLog.innerHTML = '<p class="lounge-empty">It\'s quiet here... be the first to say hello! ♡</p>';
    return;
  }

  loungeLog.innerHTML = messages.map(message => `
    <div class="lounge-message">
      <b>${escapeHtml(message.name)}</b>
      <span>${escapeHtml(message.message)}</span>
      <time>${formatTime(message.time)}</time>
    </div>`).join("");

  if (stickToBottom) loungeLog.scrollTop = loungeLog.scrollHeight;
}

async function loadLounge() {
  if (loungeLoading) return;
  loungeLoading = true;

  try {
    const data = await getFromSheet("action=generalChat");
    renderLounge(data.messages || []);
    byId("loungeStatus").textContent = "";
  } catch (error) {
    byId("loungeStatus").textContent = "Couldn't refresh the chat. ♡";
  } finally {
    loungeLoading = false;
  }
}

/* Refresh only while the lounge is open and the tab is visible */
function startLoungeRefresh() {
  stopLoungeRefresh();
  loungeTimer = setInterval(() => {
    if (loungeWindow.classList.contains("open") && document.visibilityState === "visible") {
      loadLounge();
    }
  }, LOUNGE_REFRESH_MS);
}

function stopLoungeRefresh() {
  clearInterval(loungeTimer);
  loungeTimer = null;
}

byId("loungeForm").addEventListener("submit", async event => {
  event.preventDefault();

  const form = event.currentTarget;
  const name = byId("loungeName").value.trim() || "Guest";
  const messageInput = byId("loungeMessage");
  const message = messageInput.value.trim();
  const sendButton = byId("loungeSend");

  if (!message) return;
  sendButton.disabled = true;

  // Show the message right away; it gets replaced by the saved version after the reload
  const pendingMessage = { name, message, time: new Date().toISOString() };
  const previousMessages = [...loungeMessages];

  loungeSignature = "";
  renderLounge([...loungeMessages, pendingMessage].slice(-LOUNGE_MAX_MESSAGES));
  messageInput.value = "";

  try {
    await sendToSheet({
      action: "generalChat",
      name,
      message,
      clientId,
      website: String(form.querySelector('[name="website"]').value || "")
    });

    byId("loungeStatus").textContent = "";
    await loadLounge();
  } catch (error) {
    loungeSignature = "";
    renderLounge(previousMessages);
    messageInput.value = message;
    byId("loungeStatus").textContent = error.message;
  } finally {
    sendButton.disabled = false;
    messageInput.focus();
  }
});

startLoungeRefresh();

/* =====================================================
   Music disc
   ===================================================== */
const musicPanel = byId("musicPanel");
const disc = byId("disc");
const noteLayer = byId("noteLayer");
const audio = new Audio();
audio.preload = "none";
audio.volume = 0.5;

const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let trackIndex = 0;
let noteTimer = null;
let errorStreak = 0;
let seeking = false;
let userPaused = false;

try {
  userPaused = localStorage.getItem("whiskersMusic") === "off";
} catch (error) {
  // Storage blocked, so music starts as usual.
}

function saveMusicPreference(isOff) {
  try {
    if (isOff) {
      localStorage.setItem("whiskersMusic", "off");
    } else {
      localStorage.removeItem("whiskersMusic");
    }
  } catch (error) {
    // Not saved, which is fine.
  }
}

function renderTrackList() {
  if (!TRACKS.length) {
    byId("trackList").innerHTML = '<p class="no-tracks">No songs yet. Add MP3 files to a "music" folder and list them in script.js (see TRACKS).</p>';
    return;
  }

  byId("trackList").innerHTML = TRACKS.map((track, index) => `
    <button type="button" data-track="${index}" class="${index === trackIndex ? "current" : ""}">
      <span>${escapeHtml(track.title)}</span>
      <small>${escapeHtml(track.artist || "")}</small>
    </button>`).join("");
}

function setTrack(index) {
  if (!TRACKS.length) return;

  trackIndex = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[trackIndex];
  audio.src = track.src;
  byId("nowPlaying").textContent = track.title + (track.artist ? " · " + track.artist : "");
  byId("seek").value = 0;
  renderTrackList();
}

function playMusic(startedByUser) {
  if (!TRACKS.length) return;
  if (!audio.src) setTrack(trackIndex);

  if (startedByUser) {
    userPaused = false;
    saveMusicPreference(false);
  }

  const playPromise = audio.play();
  if (playPromise && playPromise.catch) {
    playPromise.catch(() => {});    // blocked by the browser; we retry on the first tap
  }
}

function pauseMusic(pausedByUser) {
  audio.pause();
  if (pausedByUser) {
    userPaused = true;
    saveMusicPreference(true);
  }
}

function changeTrack(step, keepPlaying) {
  setTrack(trackIndex + step);
  if (keepPlaying) playMusic(false);
}

/* Flying music notes while the disc spins */
function spawnNote() {
  if (noteLayer.childElementCount > MAX_FLYING_NOTES) return;

  const pick = list => list[Math.floor(Math.random() * list.length)];
  const note = document.createElement("span");
  note.className = "note";
  note.textContent = pick(NOTE_SYMBOLS);
  note.style.left = (6 + Math.random() * 44) + "px";
  note.style.setProperty("--dx", (Math.random() * 90 - 20) + "px");
  note.style.setProperty("--rot", (Math.random() * 50 - 25) + "deg");
  note.style.color = pick(NOTE_COLORS);
  note.style.animationDuration = (2.6 + Math.random() * 1.6) + "s";

  noteLayer.appendChild(note);
  note.addEventListener("animationend", () => note.remove());
}

function setPlayingUI(isPlaying) {
  disc.classList.toggle("playing", isPlaying);
  byId("playPause").classList.toggle("is-playing", isPlaying);
  byId("playPause").setAttribute("aria-label", isPlaying ? "Pause" : "Play");

  clearInterval(noteTimer);
  if (isPlaying && !reduceMotion) {
    spawnNote();
    noteTimer = setInterval(spawnNote, NOTE_INTERVAL_MS);
  }
}

audio.addEventListener("play", () => setPlayingUI(true));
audio.addEventListener("pause", () => setPlayingUI(false));
audio.addEventListener("playing", () => { errorStreak = 0; });
audio.addEventListener("ended", () => changeTrack(1, true));

audio.addEventListener("error", () => {
  setPlayingUI(false);

  // If every song fails in a row, stop skipping and tell the visitor
  errorStreak++;
  if (errorStreak >= TRACKS.length) {
    byId("nowPlaying").textContent = "Couldn't load the songs. Check the file names.";
    return;
  }
  changeTrack(1, !userPaused);
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration && !seeking) {
    byId("seek").value = (audio.currentTime / audio.duration) * 100;
  }
});

byId("seek").addEventListener("input", () => { seeking = true; });
byId("seek").addEventListener("change", event => {
  if (audio.duration) audio.currentTime = (event.target.value / 100) * audio.duration;
  seeking = false;
});

byId("volume").addEventListener("input", event => {
  audio.volume = Number(event.target.value);
});

byId("playPause").addEventListener("click", () => {
  if (audio.paused) {
    playMusic(true);
  } else {
    pauseMusic(true);
  }
});
byId("prevBtn").addEventListener("click", () => changeTrack(-1, !audio.paused));
byId("nextBtn").addEventListener("click", () => changeTrack(1, !audio.paused));

byId("trackList").addEventListener("click", event => {
  const trackButton = event.target.closest("[data-track]");
  if (!trackButton) return;
  setTrack(Number(trackButton.dataset.track));
  playMusic(true);
});

function toggleMusic(open) {
  const willOpen = open === undefined ? !musicPanel.classList.contains("open") : open;

  musicPanel.classList.toggle("open", willOpen);
  musicPanel.setAttribute("aria-hidden", String(!willOpen));
  byId("musicToggle").setAttribute("aria-expanded", String(willOpen));
  if (willOpen) toggleChat(false);
}

byId("musicToggle").addEventListener("click", () => toggleMusic());
byId("musicClose").addEventListener("click", () => toggleMusic(false));

/* Autoplay: browsers block sound until the visitor does something on the page.
   So we try right away, and if that's blocked, start on the first tap, click or key press. */
renderTrackList();

if (TRACKS.length) {
  setTrack(0);

  if (!userPaused) {
    playMusic(false);

    const interactionEvents = ["pointerdown", "click", "keydown", "touchend"];

    const startOnFirstInteraction = event => {
      const touchedMusicControls = event.target.closest && event.target.closest("#musicToggle,#musicPanel");
      if (touchedMusicControls || userPaused) return;
      if (audio.paused) playMusic(false);
    };

    interactionEvents.forEach(name => document.addEventListener(name, startOnFirstInteraction, { passive: true }));
    audio.addEventListener("playing", () => {
      interactionEvents.forEach(name => document.removeEventListener(name, startOnFirstInteraction));
    }, { once: true });
  }
}

/* =====================================================
   Ask Whiskers (FAQ chatbot)
   ===================================================== */
const chatPanel = byId("chatPanel");
const chatLog = byId("chatLog");
let chatStarted = false;

function addChatMessage(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = "chat-message " + sender;
  bubble.textContent = text;
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function botSay(text) {
  setTimeout(() => addChatMessage(text, "bot"), BOT_REPLY_DELAY_MS);
}

function answerFaq(index) {
  addChatMessage(faqs[index].q, "user");
  botSay(faqs[index].a);
}

const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* Scores each FAQ by the keywords found in the question (longer keywords count for more). */
function matchFaq(question) {
  const text = question.toLowerCase();
  let bestIndex = -1;
  let bestScore = 0;

  faqs.forEach((faq, index) => {
    let score = 0;
    faq.keywords.forEach(keyword => {
      const wholeWord = new RegExp("(^|[^a-z0-9])" + escapeRegex(keyword) + "($|[^a-z0-9])");
      if (wholeWord.test(text)) score += keyword.length;
    });
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  });

  return bestScore >= MIN_FAQ_MATCH_SCORE ? bestIndex : -1;
}

function toggleChat(open) {
  const willOpen = open === undefined ? !chatPanel.classList.contains("open") : open;

  chatPanel.classList.toggle("open", willOpen);
  chatPanel.setAttribute("aria-hidden", String(!willOpen));
  byId("chatToggle").setAttribute("aria-expanded", String(willOpen));

  if (willOpen) {
    toggleMusic(false);
    if (!chatStarted) {
      chatStarted = true;
      addChatMessage("Hi, I'm Whiskers! ฅ^•ﻌ•^ฅ I'm an automated helper. Pick a question below, or type your own.", "bot");
    }
  }
}

byId("faqChips").innerHTML = faqs
  .map((faq, index) => `<button type="button" data-faq="${index}">${escapeHtml(faq.q)}</button>`)
  .join("");

byId("chatToggle").addEventListener("click", () => toggleChat());
byId("chatClose").addEventListener("click", () => toggleChat(false));

byId("chatForm").addEventListener("submit", event => {
  event.preventDefault();

  const input = byId("chatInput");
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  addChatMessage(text, "user");

  const isGreeting = /^(hi|hello|hey|kumusta|hola)\b/i.test(text) && text.split(/\s+/).length <= 3;
  if (isGreeting) {
    botSay("Hi there! Pick a question below, or type what you'd like to know ♡");
    return;
  }

  const faqIndex = matchFaq(text);
  botSay(faqIndex >= 0 ? faqs[faqIndex].a : FAQ_FALLBACK);
});

/* =====================================================
   General page stuff
   ===================================================== */
byId("menuToggle").addEventListener("click", () => byId("mainNav").classList.toggle("open"));

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => byId("mainNav").classList.remove("open"));
});

// Escape closes whichever panel is on top
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  if (chatPanel.classList.contains("open")) {
    toggleChat(false);
  } else if (musicPanel.classList.contains("open")) {
    toggleMusic(false);
  } else if (catRoomEl.classList.contains("open")) {
    closeCatRoom();
  } else if (byId("orderApp").classList.contains("open")) {
    closeOrder();
  }
});

byId("year").textContent = new Date().getFullYear();
renderProducts();
updateCartUI();
