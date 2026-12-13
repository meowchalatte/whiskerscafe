/* =====================================================
   WHISKERS' CAFE — settings you can edit
   ===================================================== */
const ORDER_URL = "https://script.google.com/macros/s/AKfycbxqMcRoZYDko01ZWfokn5z3fCrHDnPSgBn5IN3pmBJ_BevnLhQ7fLsn0J208Ol1VvcVqw/exec";
const CONTACT_HANDLE = "@junieeday";

// Paste your Canva template link here. It powers the "Share your visit using our template!" button in the cat room.
const SHARE_TEMPLATE_URL = "";

// The barista shown in the cat room. Edit the name, title and intro.
// Photo: put an image in the repo (e.g. "barista.jpg") and set photo:"barista.jpg". Leave "" for a coffee-cup placeholder.
const BARISTA = {
  name: "Nari",
  title: "Barista of the day",
  photo: "baristanari.jpg",
  intro: "Hi, welcome to our haven! I'll be whisking up your order today. Make yourself comfortable, say hi to the cats, and I'll bring your drinks over the moment they're ready."
};

const TRACKS = [
  {title:"Fallingforyou", artist:"The 1975", src:"music/fallingforyou __ the 1975 lyrics.mp3"},
  {title:"Na Para Bang", artist:"Mariah Deborah", src:"music/Mariah Deborah - Na Para Bang _ Lyrics.mp3"},
  {title:"Bags", artist:"Clairo", src:"music/Clairo - Bags (Lyrics).mp3"}
];

// Menu items shown on the landing page (by product id)
const FEATURED_IDS = [1, 2, 3, 8];

const products = [
  {id:1,name: "Classic Meowcha",category: "Matcha", price: 180, description: "Classic ceremonial-style matcha with fresh milk.",tag:"BESTSELLER",image:"matchalatte.jpg"},
  {id:2,name: "Berry Good Matcha", category: "Matcha", price: 190, description: "Sweet strawberry layer meets bold matcha.", tag: "A LITTLE SWEET", image: "strawberrymatcha.jpg"},
  {id:3,name: "Ubelievably Matcha", category: "Matcha", price: 190, description: "Purple-and-green kind of love.", tag: "FAN FAVORITE", image: "ubematcha.jpg"},
  {id:4,name: "Pawffee Latte", category: "Coffee", price: 170, description: "Smooth espresso and creamy milk.", tag: "COZY PICK", image: "cafelatte.jpg"},
  {id:5,name: "Caramel Catastrophe",category:"Coffee", price: 175, description: "Espresso, milk, vanilla, and caramel.", tag: "FAN FAVORITE", image: "carmac.png"},
  {id:6,name: "Banana-rama", category: "Coffee", price: 180, description: "Coffee with a smooth banana-milk twist.", tag: "COZY PICK", image: "bananalatte.jpg"},
  {id:7,name: "Strawbeary Fields", category: "Non-coffee", price: 170, description: "Strawberry milk with real fruit bits.", tag: "NON-COFFEE",image:"strawberrymilk.jpg"},
  {id:8,name: "Hojicha the Limit", category: "Non-coffee", price: 180, description:"Roasted Japanese green tea blended with milk.",tag:"NON-COFFEE",image:"hojichalatte.jpg"},
  {id:9,name: "Mango No. 5", category: "Refreshers", price: 170, description:"A refreshing mix of mango, lime, and sparkling soda.",tag:"SUMMER FAVORITE",image:"mangolime.jpg"},
  {id:10,name: "Matcha Made in Heaven", category: "Desserts", price: 210, description: "A rich and velvety cheesecake infused with matcha.", tag:"BALANCED SWEETNESS", image: "matchacheesecake.jpg"},
  {id:11,name: "The Chonky Brownie", category: "Desserts", price: 110, description: "A thick, fudgy chocolate brownie with a chewy center.", tag:"COZY PICK", image: "brownies.jpg"},
  {id:12,name: "Nutty by Nature", category: "Desserts", price: 110, description: "Cookies filled with smooth pistachio cream.", tag:"FAN FAVORITE", image: "pistachiocookies.jpg"},
  {id:13,name: "Brulee Me Away", category: "Desserts", price: 125, description: "Fluffy donuts filled with custard and topped with caramelized sugar shell.", tag:"SWEET TREAT", image: "cremedonuts.jpg"},
  {id:14,name: "Purrito Chicken Bowl", category: "Meals", price: 195, description:"A refreshing mix of mango, lime, and sparkling soda.",tag:"COMFORT PICK",image:"chickenbowl.jpg"},
  {id:15,name: "Pesto Paws", category: "Meals", price: 215, description:"A refreshing mix of mango, lime, and sparkling soda.",tag:"PASTA",image:"pestopasta.jpg"},
  {id:16,name: "Crispy Business", category: "Meals", price: 215, description:"Japanese-style chicken marinated in savory seasonings and served with delicious dipping sauce.",tag:"SAVORY",image:"karaage.jpg"},
];

// "Meet the cats of the cafe" — edit names, roles and bios (4 cats).
// Photo: put your image in the repo (e.g. "marmalade.jpg") and set photo:"marmalade.jpg".
// Leave photo:"" to show a cute placeholder.
const cats = [
  {name:"Marmalade", role:"HEAD GREETER", bio:"The orange tabby that welcomes every guest at the door.", photo:"marmalade.jpg"},
  {name:"Mochi", role:"CHIEF CUDDLE OFFICER", bio:"The soft and round ragdoll that asks for pets every 2 minutes.", photo:"mochi.jpg"},
  {name:"Miso", role:"LAP INSPECTOR", bio:"The russian blue cat that will find your lap within five minutes of you sitting down.", photo:"miso.jpg"},
  {name:"Oreo", role:"SNACK SUPERVISOR", bio:"Pretends not to care about treats. Cares a lot about treats. Typical tuxedos.", photo:"oreo.jpg"}
];

// Cat care rules shown next to the cats. Add, remove or reword them.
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
  {q:"What's on the menu?",
   a:"We serve matcha, coffee, non-coffee drinks, refreshers, desserts, and meals, from the Classic Meowcha to Crispy Business (our chicken karaage). Tap \"Order now\" on the website to see the full menu with prices.",
   keywords:["menu","drink","drinks","food","treat","treats","price","prices","how much","cost","magkano","presyo","matcha","coffee","dessert","desserts","meal","meals"]},
  {q:"How do I place an order?",
   a:"It's three little steps:\n1) Tap \"Order now\" and pick your drinks.\n2) Go to checkout and fill in your details.\n3) Place your order and get your receipt with a 4-character order code.\nYou can go back at any step before you place the order.",
   keywords:["how to order","place an order","place order","order","paano","buy","checkout","how do i"]},
  {q:"What do I do after I order?",
   a:"Take a screenshot of your receipt and send it to " + CONTACT_HANDLE + " to confirm your order. Your receipt has your 4-character order code, so keep it handy.",
   keywords:["order code","code","receipt","ticket","reference","order number","screenshot","after i order","what now","next step","confirm","send"]},
  {q:"Can I change my order?",
   a:"Yes, before you place it! At checkout, tap \"← Back\" to return to the menu and add, remove, or change quantities. Once you've placed the order and see your receipt, it can't be edited here, so please message " + CONTACT_HANDLE + " if something needs fixing.",
   keywords:["change","edit","cancel","mistake","wrong","remove","modify","update my order"]},
  {q:"Can I order for someone else?",
   a:"Of course! Fill in the optional Recipient field at checkout with the name of the person the order is for.",
   keywords:["recipient","someone","gift","friend","for my","treat someone","surprise"]},
  {q:"Dine-in or takeout?",
   a:"You can choose Dine-in or Takeout at checkout. Dine-in guests also get the cat experience: after you order, tap \"Enter the cat room\" on your receipt to meet the barista, chat with other guests, and enjoy the fluffy experience while your order is prepared 🐾",
   keywords:["dine","dine-in","takeout","take out","take-out","pickup","pick up","to go","special instructions","cat room","cat experience","experience"]},
  {q:"Are there really cats at the cafe?",
   a:"Yes! Scroll to \"Meet the cats of the cafe\" to meet our four resident floofs, and to read the cat care rules for visiting them.",
   keywords:["cat","cats","kitty","kitties","pusa","meet","floof","rules","rule","care","pet the cats","touch","feed"]},
  {q:"How do I leave a review?",
   a:"Scroll to the Reviews section on the landing page, pick your stars, write a comment, and post it. New reviews may be checked first, so yours might take a little while to appear.",
   keywords:["review","reviews","rate","rating","feedback","comment","comments","stars"]},
  {q:"Is Whiskers' Cafe a real cafe?",
   a:"Whiskers' Cafe is for roleplay purposes only. It's an imagined cafe, so nothing is actually made, sold, or delivered.",
   keywords:["real","roleplay","role play","fake","legit","actually","exist","rp","pretend"]},
  {q:"What happens to my information?",
   a:"Your name, username, recipient, order type, notes, and items are sent to a private order sheet managed by " + CONTACT_HANDLE + " to process your roleplay order. Nothing is sold or shared. You can ask to have your record deleted anytime. The full data privacy disclosure is at the very bottom of the page.",
   keywords:["privacy","data","information","safe","personal","details","secure","delete","stored"]},
  {q:"How do I contact the cafe?",
   a:"Message " + CONTACT_HANDLE + " directly. They'd love to hear from you ♡",
   keywords:["contact","message","reach","talk to","owner","help","support","instagram","email","dm"]}
];

/* =====================================================
   Helpers
   ===================================================== */
const $ = id => document.getElementById(id);
const money = n => "₱" + Number(n).toFixed(2);
const esc = v => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const findProduct = id => products.find(p => p.id === id);

/* =====================================================
   Cart
   ===================================================== */
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("whiskersCart") || "[]").filter(i => findProduct(i.id) && i.qty > 0);
} catch (e) { cart = []; }

const persist = () => { try { localStorage.setItem("whiskersCart", JSON.stringify(cart)); } catch (e) {} };
const qtyOf = id => (cart.find(i => i.id === id) || {qty:0}).qty;
const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
const cartTotal = () => cart.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);

function setQty(id, qty) {
  qty = Math.max(0, Math.min(50, qty));
  const item = cart.find(i => i.id === id);
  if (item && qty === 0) cart = cart.filter(i => i.id !== id);
  else if (item) item.qty = qty;
  else if (qty > 0) cart.push({id, qty});
  cartChanged();
}

function cartChanged() {
  persist();
  const count = cartCount();
  $("cartCount").textContent = count;
  $("cartCount").hidden = count === 0;
  $("barCount").textContent = count + (count === 1 ? " item" : " items");
  $("barTotal").textContent = money(cartTotal());
  $("toCheckout").disabled = count === 0;
  $("checkoutTotal").textContent = money(cartTotal());
  refreshControls();
  renderSummary();
  syncStepper();
}

/* =====================================================
   Landing page: featured items + cats
   ===================================================== */
$("featuredGrid").innerHTML = FEATURED_IDS.map(findProduct).filter(Boolean).map(p => `
  <article class="product-card clickable" data-open-order>
    <div class="product-image"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"><span class="product-tag">${esc(p.tag)}</span></div>
    <div class="product-info"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
      <div class="product-bottom"><span class="price">${money(p.price)}</span><span class="view-link">Order ↗</span></div>
    </div>
  </article>`).join("");

$("catGrid").innerHTML = cats.map((c, i) => `
  <article class="cat-card">
    <div class="cat-photo tone-${i % 3}">
      <span class="cat-emoji" aria-hidden="true">🐱</span>
      ${c.photo ? `<img src="${esc(c.photo)}" alt="${esc(c.name)}, one of the cafe cats" loading="lazy" onerror="this.remove()">` : ""}
    </div>
    <p class="cat-role">${esc(c.role)}</p>
    <h3>${esc(c.name)}</h3>
    <p class="cat-bio">${esc(c.bio)}</p>
  </article>`).join("");

$("catRules").innerHTML = catRules.map(r => `<li>${esc(r)}</li>`).join("");

/* =====================================================
   Order app — Step 1: menu
   ===================================================== */
let currentCategory = "All";

function controlsHTML(p) {
  const q = qtyOf(p.id);
  return q === 0
    ? `<button class="add-button" data-add="${p.id}" aria-label="Add ${esc(p.name)} to your order">+</button>`
    : `<div class="mini-qty"><button data-dec="${p.id}" aria-label="Remove one ${esc(p.name)}">−</button><span>${q}</span><button data-inc="${p.id}" aria-label="Add one more ${esc(p.name)}">+</button></div>`;
}

function renderProducts() {
  const shown = currentCategory === "All" ? products : products.filter(p => p.category === currentCategory);
  $("productGrid").innerHTML = shown.map(p => `
    <article class="product-card" data-pid="${p.id}">
      <div class="product-image"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"><span class="product-tag">${esc(p.tag)}</span></div>
      <div class="product-info"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><span class="product-controls">${controlsHTML(p)}</span></div>
      </div>
    </article>`).join("") || '<p class="no-products">No items in this category yet.</p>';
}

function refreshControls() {
  document.querySelectorAll("#productGrid .product-card").forEach(card => {
    const p = findProduct(Number(card.dataset.pid));
    card.querySelector(".product-controls").innerHTML = controlsHTML(p);
  });
}

document.querySelectorAll("#categoryTabs button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("#categoryTabs button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentCategory = btn.dataset.category;
  renderProducts();
}));

/* =====================================================
   Order app — Step 2: checkout
   ===================================================== */
function renderSummary() {
  const box = $("summaryItems");
  if (!cart.length) {
    box.innerHTML = '<div class="empty-cart">Your order is empty. Tap "Add more drinks" to pick something lovely. ♡</div>';
    $("placeOrder").disabled = true;
    return;
  }
  $("placeOrder").disabled = false;
  box.innerHTML = cart.map(i => {
    const p = findProduct(i.id);
    return `<div class="cart-row"><div><h4>${esc(p.name)}</h4><small>${money(p.price)} each</small>
      <div class="quantity-controls"><button type="button" data-dec="${p.id}" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button type="button" data-inc="${p.id}" aria-label="Increase quantity">+</button></div></div>
      <span class="cart-line-price">${money(p.price * i.qty)}</span></div>`;
  }).join("");
}

$("checkoutForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (!cart.length) return;
  const formEl = e.currentTarget;
  const errorBox = $("orderError");
  errorBox.hidden = true;
  if (!formEl.reportValidity()) return;

  const f = new FormData(formEl);
  const payload = {
    name: String(f.get("customer") || "").trim(),
    username: String(f.get("username") || "").trim(),
    recipient: String(f.get("recipient") || "").trim(),
    orderType: f.get("orderType"),
    notes: String(f.get("notes") || "").trim(),
    items: cart.map(i => ({name: findProduct(i.id).name, quantity: i.qty}))
  };
  if (!payload.name || !payload.username) {
    errorBox.textContent = "Please fill in your name and username.";
    errorBox.hidden = false;
    return;
  }

  const btn = $("placeOrder");
  btn.disabled = true; btn.textContent = "Sending your order...";
  try {
    // text/plain avoids a CORS preflight, which Apps Script cannot answer
    const res = await fetch(ORDER_URL, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body: JSON.stringify(payload)});
    const result = await res.json();
    if (!result.success) throw new Error(result.message || "Something went wrong.");

    lastOrder = {
      code: result.orderId, total: result.total, date: new Date(),
      name: payload.name, username: payload.username, recipient: payload.recipient,
      orderType: payload.orderType, notes: payload.notes,
      items: cart.map(i => ({name: findProduct(i.id).name, qty: i.qty, unit: findProduct(i.id).price}))
    };
    cart = []; cartChanged();
    formEl.reset(); updateTypeHint();
    renderReceipt();
    showStep(3);
  } catch (err) {
    errorBox.textContent = "Sorry, we couldn't send your order: " + err.message + " Please try again.";
    errorBox.hidden = false;
  } finally {
    btn.textContent = "Place order";
    btn.disabled = cart.length === 0;
  }
});

function updateTypeHint() {
  const dine = document.querySelector('#checkoutForm input[name="orderType"]:checked').value === "Dine-in";
  $("typeHint").textContent = dine
    ? "🐾 Dine-in guests get the cat experience! After you order, your receipt page will have a button to enter the cat room."
    : "Tip: choose Dine-in to enjoy the cat experience, too!";
  $("typeHint").classList.toggle("on", dine);
}
document.querySelectorAll('#checkoutForm input[name="orderType"]').forEach(r => r.addEventListener("change", updateTypeHint));
updateTypeHint();

/* =====================================================
   Order app — Step 3: receipt
   ===================================================== */
let lastOrder = null;
const fmtDate = d => d.toLocaleString("en-PH", {dateStyle:"medium", timeStyle:"short"});

function renderReceipt() {
  const o = lastOrder; if (!o) return;
  const rows = [["Date", fmtDate(o.date)], ["Name", o.name], ["Username", o.username]];
  if (o.recipient) rows.push(["Recipient", o.recipient]);
  rows.push(["Order type", o.orderType]);
  if (o.notes) rows.push(["Notes", o.notes]);
  $("receipt").innerHTML = `
    <div class="receipt-head"><span class="brand-mark">w<span>✿</span></span><h3>Whiskers' Cafe</h3><p>ORDER RECEIPT</p></div>
    <div class="receipt-code"><small>ORDER CODE</small><strong>${esc(o.code)}</strong></div>
    <dl class="receipt-meta">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
    <ul class="receipt-items">${o.items.map(i => `<li><span>${i.qty} × ${esc(i.name)}</span><b>${money(i.unit * i.qty)}</b></li>`).join("")}</ul>
    <div class="receipt-total"><span>Total</span><strong>${money(o.total)}</strong></div>
    <p class="receipt-foot">Thank you for ordering! ♡<br>For roleplay purposes only.</p>`;

  // Dine-in guests get the cat room button
  $("catRoomBox").hidden = o.orderType !== "Dine-in";
}

function wrapText(ctx, text, maxW) {
  const lines = []; let line = "";
  text.split(/\s+/).forEach(word => {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word; } else line = test;
  });
  if (line) lines.push(line);
  return lines;
}

function drawReceipt(ctx, W, o) {
  const pad = 34, sage = "#465844", ink = "#354536", muted = "#788074", rose = "#a7796d";
  const dash = y => { ctx.save(); ctx.strokeStyle = "#c9cfbf"; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke(); ctx.restore(); };
  let y = 54;
  ctx.textAlign = "center"; ctx.fillStyle = sage;
  ctx.font = '700 28px "Playfair Display", Georgia, serif'; ctx.fillText("Whiskers' Cafe", W / 2, y);
  y += 24; ctx.fillStyle = muted; ctx.font = '700 10px "DM Sans", sans-serif';
  ctx.fillText("O R D E R   R E C E I P T", W / 2, y);
  y += 36; ctx.font = '700 10px "DM Sans", sans-serif'; ctx.fillText("ORDER CODE", W / 2, y);
  y += 46; ctx.fillStyle = sage; ctx.font = '700 44px "DM Sans", sans-serif';
  const gap = 12, chars = o.code.split(""), widths = chars.map(c => ctx.measureText(c).width);
  let x = W / 2 - (widths.reduce((a, b) => a + b, 0) + gap * (chars.length - 1)) / 2;
  ctx.textAlign = "left"; chars.forEach((c, i) => { ctx.fillText(c, x, y); x += widths[i] + gap; });
  y += 28; dash(y); y += 28;

  ctx.font = '400 13px "DM Sans", sans-serif';
  const meta = [["Date", fmtDate(o.date)], ["Name", o.name], ["Username", o.username]];
  if (o.recipient) meta.push(["Recipient", o.recipient]);
  meta.push(["Order type", o.orderType]);
  meta.forEach(r => {
    ctx.textAlign = "left"; ctx.fillStyle = muted; ctx.fillText(r[0], pad, y);
    ctx.textAlign = "right"; ctx.fillStyle = ink; ctx.fillText(r[1], W - pad, y); y += 24;
  });
  if (o.notes) {
    ctx.textAlign = "left"; ctx.fillStyle = muted; ctx.fillText("Notes", pad, y); y += 20;
    ctx.fillStyle = ink; wrapText(ctx, o.notes, W - pad * 2).forEach(l => { ctx.fillText(l, pad, y); y += 18; });
    y += 4;
  }
  y += 2; dash(y); y += 28;

  o.items.forEach(i => {
    ctx.textAlign = "left"; ctx.fillStyle = ink; ctx.fillText(i.qty + " × " + i.name, pad, y);
    ctx.textAlign = "right"; ctx.fillText(money(i.unit * i.qty), W - pad, y); y += 26;
  });
  y += 2; dash(y); y += 32;
  ctx.textAlign = "left"; ctx.fillStyle = sage; ctx.font = '700 16px "DM Sans", sans-serif'; ctx.fillText("Total", pad, y);
  ctx.textAlign = "right"; ctx.fillText(money(o.total), W - pad, y);
  y += 50; ctx.textAlign = "center"; ctx.fillStyle = rose; ctx.font = 'italic 600 15px "Playfair Display", Georgia, serif';
  ctx.fillText("Thank you for ordering! ♡", W / 2, y);
  y += 24; ctx.fillStyle = muted; ctx.font = '700 10px "DM Sans", sans-serif'; ctx.fillText("FOR ROLEPLAY PURPOSES ONLY.", W / 2, y);
  return y + 36;
}

async function saveReceiptImage() {
  const o = lastOrder; if (!o) return;
  try { await Promise.all([document.fonts.load('700 28px "Playfair Display"'), document.fonts.load('700 44px "DM Sans"'), document.fonts.load('400 13px "DM Sans"')]); } catch (e) {}
  const W = 440, S = 2;
  const probe = document.createElement("canvas").getContext("2d");
  const H = drawReceipt(probe, W, o);
  const canvas = document.createElement("canvas");
  canvas.width = W * S; canvas.height = H * S;
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);
  ctx.fillStyle = "#fffdf7"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#87977a"; ctx.lineWidth = 2; ctx.strokeRect(8, 8, W - 16, H - 16);
  drawReceipt(ctx, W, o);
  canvas.toBlob(blob => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "whiskers-receipt-" + o.code + ".png";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }, "image/png");
}

/* =====================================================
   Order app — navigation between steps
   ===================================================== */
let step = 1;

function syncStepper() {
  document.querySelectorAll("#stepper li").forEach(li => {
    const s = Number(li.dataset.step);
    li.classList.toggle("active", s === step);
    li.classList.toggle("done", s < step);
    li.querySelector("button").disabled = step === 3 || s === 3 || (s === 2 && cartCount() === 0);
  });
}

function showStep(n) {
  step = n;
  [1, 2, 3].forEach(i => { $("step" + i).hidden = i !== n; });
  syncStepper();
  $("orderBar").hidden = n !== 1;
  $("orderApp").scrollTop = 0;
}

function openOrder(n) {
  const app = $("orderApp");
  app.classList.add("open"); app.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll", "order-open");
  $("mainNav").classList.remove("open");
  if (step === 3 && !n) n = 1;
  renderProducts();
  showStep(n || (step === 2 && cartCount() ? 2 : 1));
}
function closeOrder() {
  closeCatRoom();
  const app = $("orderApp");
  app.classList.remove("open"); app.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll", "order-open");
}
function goStep(n) {
  if (step === 3) return;
  if (n === 2 && cartCount() === 0) return;
  showStep(n);
}

$("toCheckout").addEventListener("click", () => goStep(2));
$("closeOrder").addEventListener("click", closeOrder);
$("saveReceipt").addEventListener("click", saveReceiptImage);
$("newOrder").addEventListener("click", () => { lastOrder = null; $("orderError").hidden = true; renderProducts(); showStep(1); });

/* One click handler for all the little buttons */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-open-order],[data-open-catroom],[data-goto],[data-close-order],[data-faq]");
  if (!t) return;
  if (t.dataset.add !== undefined) setQty(Number(t.dataset.add), 1);
  else if (t.dataset.inc !== undefined) { const id = Number(t.dataset.inc); setQty(id, qtyOf(id) + 1); }
  else if (t.dataset.dec !== undefined) { const id = Number(t.dataset.dec); setQty(id, qtyOf(id) - 1); }
  else if (t.dataset.goto !== undefined) goStep(Number(t.dataset.goto));
  else if (t.dataset.closeOrder !== undefined) closeOrder();
  else if (t.dataset.faq !== undefined) answerFaq(Number(t.dataset.faq));
  else if (t.dataset.openCatroom !== undefined) openCatRoom();
  else if (t.dataset.openOrder !== undefined) openOrder();
});

/* =====================================================
   Anonymous visitor id (only used to limit spam)
   ===================================================== */
let clientId = "";
try { clientId = localStorage.getItem("whiskersClient") || ""; } catch (e) {}
if (!clientId) {
  clientId = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
  try { localStorage.setItem("whiskersClient", clientId); } catch (e) {}
}
async function sendToSheet(payload) {
  // text/plain avoids a CORS preflight, which Apps Script cannot answer
  const res = await fetch(ORDER_URL, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body: JSON.stringify(payload)});
  const result = await res.json();
  if (!result.success) throw new Error(result.message || "Something went wrong.");
  return result;
}
async function getFromSheet(params) {
  const res = await fetch(ORDER_URL + "?" + params + "&_=" + Date.now());
  const result = await res.json();
  if (!result.success) throw new Error(result.message || "Something went wrong.");
  return result;
}

/* =====================================================
   Reviews
   ===================================================== */
let reviews = [], reviewsShown = 6, reviewsLoaded = false;
const starText = n => "★".repeat(n) + "☆".repeat(5 - n);

function renderReviews(meta) {
  const list = $("reviewList");
  if (!reviews.length) {
    list.innerHTML = '<p class="review-empty">No reviews yet. Be the first to leave one ♡</p>';
    $("reviewSummary").hidden = true; $("moreReviews").hidden = true;
    return;
  }
  const avg = meta && meta.average ? meta.average : (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length);
  const count = meta && meta.count ? meta.count : reviews.length;
  $("reviewSummary").hidden = false;
  $("reviewSummary").innerHTML = `<strong>${avg.toFixed(1)}</strong><div><span class="stars" aria-label="${avg.toFixed(1)} out of 5 stars">${starText(Math.round(avg))}</span><small>${count} review${count === 1 ? "" : "s"}</small></div>`;
  list.innerHTML = reviews.slice(0, reviewsShown).map(r => {
    const d = new Date(r.date);
    const when = isNaN(d) ? "" : d.toLocaleDateString("en-PH", {dateStyle:"medium"});
    return `<article class="review-card"><span class="stars" aria-label="${r.rating} out of 5 stars">${starText(r.rating)}</span><p>${esc(r.comment)}</p><footer><b>${esc(r.name)}</b>${when ? `<small>${when}</small>` : ""}</footer></article>`;
  }).join("");
  $("moreReviews").hidden = reviews.length <= reviewsShown;
}
async function loadReviews() {
  try {
    const data = await getFromSheet("action=reviews");
    reviews = data.reviews || [];
    reviewsLoaded = true;
    renderReviews(data);
  } catch (err) {
    $("reviewList").innerHTML = '<p class="review-empty">We couldn\'t load the reviews right now. Please try again later.</p>';
  }
}
$("moreReviews").addEventListener("click", () => { reviewsShown += 6; renderReviews(); });

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    if (entries.some(en => en.isIntersecting)) { io.disconnect(); loadReviews(); }
  }, {rootMargin: "300px"});
  io.observe($("reviews"));
} else loadReviews();

$("reviewForm").addEventListener("submit", async e => {
  e.preventDefault();
  const formEl = e.currentTarget, f = new FormData(formEl);
  const err = $("reviewError"), done = $("reviewDone");
  err.hidden = true; done.hidden = true;
  const rating = Number(f.get("rating")), comment = String(f.get("comment") || "").trim();
  if (!rating) { err.textContent = "Please choose a star rating."; err.hidden = false; return; }
  if (comment.length < 3) { err.textContent = "Please write a short comment."; err.hidden = false; return; }
  const btn = $("reviewSubmit");
  btn.disabled = true; btn.textContent = "Posting...";
  try {
    const result = await sendToSheet({action:"review", name:String(f.get("reviewName") || "").trim(), rating, comment, website:String(f.get("website") || ""), clientId});
    formEl.reset();
    done.textContent = result.approved
      ? "Thank you! Your review is now up ♡"
      : "Thank you! Your review was received and will show up here once it's been checked ♡";
    done.hidden = false;
    if (result.approved) loadReviews();
  } catch (ex) {
    err.textContent = "Sorry, we couldn't post your review: " + ex.message;
    err.hidden = false;
  } finally {
    btn.disabled = false; btn.textContent = "Post my review";
  }
});

/* =====================================================
   Cat room (dine-in guests): barista, chat, share
   ===================================================== */
const catRoomEl = $("catRoom");
let chatPoll = null, chatBusy = false, chatSig = "", chatFirstPaint = true;
const fmtTime = t => { const d = new Date(t); return isNaN(d) ? "" : d.toLocaleTimeString("en-PH", {hour:"numeric", minute:"2-digit"}); };
const setCrStatus = t => { $("crStatus").textContent = t; };

function renderCatRoomStatic() {
  const b = BARISTA;
  $("baristaCard").innerHTML = `
    <div class="barista-avatar">${b.photo ? `<img src="${esc(b.photo)}" alt="${esc(b.name)}" onerror="this.remove()">` : ""}<span aria-hidden="true">☕</span></div>
    <div><p class="eyebrow">MEET YOUR BARISTA</p><h3>${esc(b.name)}</h3><p class="barista-title">${esc(b.title)}</p><p class="barista-intro">${esc(b.intro)}</p></div>`;
  $("crCats").innerHTML = cats.map((c, i) => `
    <div class="cr-cat"><div class="cr-cat-photo tone-${i % 3}"><span aria-hidden="true">🐱</span>${c.photo ? `<img src="${esc(c.photo)}" alt="${esc(c.name)}" onerror="this.remove()">` : ""}</div><b>${esc(c.name)}</b><small>${esc(c.role)}</small></div>`).join("");
  $("crRules").innerHTML = catRules.map(r => `<li>${esc(r)}</li>`).join("");
  $("shareAction").innerHTML = SHARE_TEMPLATE_URL
    ? `<a class="button button-dark" href="${esc(SHARE_TEMPLATE_URL)}" target="_blank" rel="noopener">Open the template ↗</a>`
    : `<button class="button button-dark" type="button" disabled>Template coming soon</button>`;
}

function renderCatChat(list) {
  const log = $("crLog"), sig = JSON.stringify(list);
  if (sig === chatSig && !chatFirstPaint) return;
  chatSig = sig;
  const nearBottom = chatFirstPaint || log.scrollHeight - log.scrollTop - log.clientHeight < 50;
  const me = $("crNick").value.trim();
  const welcome = `<div class="cr-msg barista"><b>${esc(BARISTA.name)} ☕</b><span>Welcome to the cat room! Say hi while we prepare your order. I'll reply when I can ♡</span></div>`;
  log.innerHTML = welcome + list.map(m => `<div class="cr-msg ${m.role === "barista" ? "barista" : (me && m.name === me ? "mine" : "guest")}"><b>${esc(m.name)}${m.role === "barista" ? " ☕" : ""}</b><span>${esc(m.message)}</span><time>${fmtTime(m.time)}</time></div>`).join("");
  if (nearBottom) log.scrollTop = log.scrollHeight;
  chatFirstPaint = false;
}

async function loadCatChat() {
  if (!lastOrder || chatBusy) return;
  chatBusy = true;
  try {
    const data = await getFromSheet(
      "action=chat&code=" + encodeURIComponent(lastOrder.code)
    );
    renderCatChat(data.messages || []);
    setCrStatus("");
  } catch (err) {
    setCrStatus(err.message);
  } finally {
    chatBusy = false;
  }
}

function startCatChat() {
  stopCatChat();
  chatSig = "";
  chatFirstPaint = true;
  renderCatChat([]);
  loadCatChat();
  chatPoll = setInterval(() => {
    if (document.visibilityState === "visible") {
      loadCatChat();
    }
  }, 4000);
}
function stopCatChat() { clearInterval(chatPoll); chatPoll = null; }

function openCatRoom() {
  if (!lastOrder) return;
  const o = lastOrder;
  $("crOrder").textContent = "Your order " + o.code + " is being prepared ☕";
  $("crNick").value = (o.name.split(/\s+/)[0] || "Guest").slice(0, 20);
  renderCatRoomStatic();
  toggleChat(false);
  catRoomEl.classList.add("open"); catRoomEl.setAttribute("aria-hidden", "false");
  document.body.classList.remove("order-open");
  document.body.classList.add("catroom-open");
  catRoomEl.scrollTop = 0;
  startCatChat();
}
function closeCatRoom() {
  if (!catRoomEl.classList.contains("open")) return;
  catRoomEl.classList.remove("open"); catRoomEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("catroom-open");
  if ($("orderApp").classList.contains("open")) document.body.classList.add("order-open");
  stopCatChat();
}
$("crBack").addEventListener("click", closeCatRoom);
$("crHome").addEventListener("click", () => { closeCatRoom(); closeOrder(); });
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && catRoomEl.classList.contains("open")) loadCatChat();
});

$("crForm").addEventListener("submit", async e => {
  e.preventDefault();

  const input = $("crMsg");
  const msg = input.value.trim();

  if (!msg || !lastOrder) return;

  const nick = ($("crNick").value.trim() || "Guest").slice(0, 20);
  const btn = $("crSend");
  const log = $("crLog");

  btn.disabled = true;

  // Display immediately instead of waiting for Google Sheets.
  const nearBottom =
    log.scrollHeight - log.scrollTop - log.clientHeight < 80;

  const temp = document.createElement("div");
  temp.className = "cr-msg mine";

  const name = document.createElement("b");
  name.textContent = nick;

  const message = document.createElement("span");
  message.textContent = msg;

  const time = document.createElement("time");
  time.textContent = fmtTime(new Date());

  temp.append(name, message, time);
  log.appendChild(temp);

  if (nearBottom) log.scrollTop = log.scrollHeight;

  input.value = "";

  try {
    await sendToSheet({
      action: "chat",
      code: lastOrder.code,
      name: nick,
      message: msg,
      clientId
    });

    setCrStatus("");
    // Replace the temporary message with the saved server version.
    await loadCatChat();
  } catch (err) {
    temp.remove();
    input.value = msg;
    setCrStatus(err.message);
  } finally {
    btn.disabled = false;
    input.focus();
  }
});

/* =====================================================
   General Chat
   ===================================================== */

/* =====================================
   FLOATING GENERAL CHAT
===================================== */


/* =====================================================
   General Chat
   ===================================================== */

let generalPoll = null;
let generalBusy = false;
let generalSig = "";
let generalMessages = [];

const gcWindow = $("gcWindow");
const gcToggle = $("gcToggle");
const gcClose = $("gcClose");
const gcLog = $("gcLog");

function openGeneralChat() {
  gcWindow.classList.add("open");
  gcWindow.setAttribute("aria-hidden", "false");
  gcToggle.setAttribute("aria-expanded", "true");
  loadGeneralChat();
  $("gcMessage").focus();
}

function closeGeneralChat() {
  gcWindow.classList.remove("open");
  gcWindow.setAttribute("aria-hidden", "true");
  gcToggle.setAttribute("aria-expanded", "false");
}

gcToggle.addEventListener("click", () => {
  if (gcWindow.classList.contains("open")) {
    closeGeneralChat();
  } else {
    openGeneralChat();
  }
});

gcClose.addEventListener("click", closeGeneralChat);


// Render messages
function renderGeneralChat(messages) {
  const sig = JSON.stringify(messages);

  if (sig === generalSig) return;

  const nearBottom =
    gcLog.scrollHeight - gcLog.scrollTop - gcLog.clientHeight < 70;

  generalSig = sig;
  generalMessages = messages;

  if (!messages.length) {
    gcLog.innerHTML =
      '<p class="gc-empty">It\'s quiet here... be the first to say hello! ♡</p>';
    return;
  }

  gcLog.innerHTML = messages.map(m => `
    <div class="gc-message">
      <b>${esc(m.name)}</b>
      <span>${esc(m.message)}</span>
      <time>${fmtTime(m.time)}</time>
    </div>
  `).join("");

  if (nearBottom) gcLog.scrollTop = gcLog.scrollHeight;
}

// Fetch messages
async function loadGeneralChat() {
  if (generalBusy) return;

  generalBusy = true;

  try {
    const data = await getFromSheet("action=generalChat");
    renderGeneralChat(data.messages || []);
    $("gcStatus").textContent = "";
  } catch (err) {
    $("gcStatus").textContent = "Couldn't refresh the chat. ♡";
  } finally {
    generalBusy = false;
  }
}

// Poll only while chat is open
function startGeneralChat() {
  stopGeneralChat();

  generalPoll = setInterval(() => {
    if (
      gcWindow.classList.contains("open") &&
      document.visibilityState === "visible"
    ) {
      loadGeneralChat();
    }
  }, 5000);
}

function stopGeneralChat() {
  clearInterval(generalPoll);
  generalPoll = null;
}

// Send message
$("gcForm").addEventListener("submit", async e => {
  e.preventDefault();

  const form = e.currentTarget;
  const name = $("gcName").value.trim() || "Guest";
  const message = $("gcMessage").value.trim();
  const btn = $("gcSend");

  if (!message) return;

  btn.disabled = true;

  const temp = {
    name,
    message,
    time: new Date().toISOString()
  };

  const previousMessages = [...generalMessages];

  generalSig = "";
  renderGeneralChat([...generalMessages, temp].slice(-50));

  $("gcMessage").value = "";

  try {
    await sendToSheet({
      action: "generalChat",
      name,
      message,
      clientId,
      website: String(
        form.querySelector('[name="website"]').value || ""
      )
    });

    $("gcStatus").textContent = "";
    await loadGeneralChat();

  } catch (err) {
    generalSig = "";
    renderGeneralChat(previousMessages);
    $("gcMessage").value = message;
    $("gcStatus").textContent = err.message;

  } finally {
    btn.disabled = false;
    $("gcMessage").focus();
  }
});

startGeneralChat();


/* =====================================================
   Music disc
   ===================================================== */
const musicPanel = $("musicPanel"), disc = $("disc"), noteLayer = $("noteLayer");
const audio = new Audio();
audio.preload = "none"; audio.volume = 0.5;
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let trackIndex = 0, noteTimer = null, errorStreak = 0, userPaused = false;
try { userPaused = localStorage.getItem("whiskersMusic") === "off"; } catch (e) {}
const saveMusicPref = off => { try { off ? localStorage.setItem("whiskersMusic", "off") : localStorage.removeItem("whiskersMusic"); } catch (e) {} };

function renderTrackList() {
  $("trackList").innerHTML = TRACKS.length
    ? TRACKS.map((t, i) => `<button type="button" data-track="${i}" class="${i === trackIndex ? "current" : ""}"><span>${esc(t.title)}</span><small>${esc(t.artist || "")}</small></button>`).join("")
    : '<p class="no-tracks">No songs yet. Add MP3 files to a "music" folder and list them in script.js (see TRACKS).</p>';
}
function setTrack(i) {
  if (!TRACKS.length) return;
  trackIndex = (i + TRACKS.length) % TRACKS.length;
  audio.src = TRACKS[trackIndex].src;
  $("nowPlaying").textContent = TRACKS[trackIndex].title + (TRACKS[trackIndex].artist ? " · " + TRACKS[trackIndex].artist : "");
  $("seek").value = 0;
  renderTrackList();
}
function playMusic(fromUser) {
  if (!TRACKS.length) return;
  if (!audio.src) setTrack(trackIndex);
  if (fromUser) { userPaused = false; saveMusicPref(false); }
  const p = audio.play();
  if (p && p.catch) p.catch(() => {});   // blocked by the browser; we retry on the first tap
}
function pauseMusic(fromUser) {
  audio.pause();
  if (fromUser) { userPaused = true; saveMusicPref(true); }
}
function changeTrack(delta, keepPlaying) {
  setTrack(trackIndex + delta);
  if (keepPlaying) playMusic(false);
}

/* flying music notes while the disc spins */
function spawnNote() {
  if (noteLayer.childElementCount > 10) return;
  const n = document.createElement("span");
  n.className = "note";
  n.textContent = ["♪", "♫", "♬", "♩"][Math.floor(Math.random() * 4)];
  n.style.left = (6 + Math.random() * 44) + "px";
  n.style.setProperty("--dx", (Math.random() * 90 - 20) + "px");
  n.style.setProperty("--rot", (Math.random() * 50 - 25) + "deg");
  n.style.color = ["#87977a", "#a7796d", "#465844", "#b9a1c4"][Math.floor(Math.random() * 4)];
  n.style.animationDuration = (2.6 + Math.random() * 1.6) + "s";
  noteLayer.appendChild(n);
  n.addEventListener("animationend", () => n.remove());
}
function setPlayingUI(on) {
  disc.classList.toggle("playing", on);
  $("playPause").classList.toggle("is-playing", on);
  $("playPause").setAttribute("aria-label", on ? "Pause" : "Play");
  clearInterval(noteTimer);
  if (on && !reduceMotion) { spawnNote(); noteTimer = setInterval(spawnNote, 700); }
}

audio.addEventListener("play", () => setPlayingUI(true));
audio.addEventListener("pause", () => setPlayingUI(false));
audio.addEventListener("playing", () => { errorStreak = 0; });
audio.addEventListener("ended", () => changeTrack(1, true));
audio.addEventListener("error", () => {
  setPlayingUI(false);
  if (++errorStreak >= TRACKS.length) { $("nowPlaying").textContent = "Couldn't load the songs. Check the file names."; return; }
  changeTrack(1, !userPaused);
});
audio.addEventListener("timeupdate", () => {
  if (audio.duration && !seeking) $("seek").value = (audio.currentTime / audio.duration) * 100;
});
let seeking = false;
$("seek").addEventListener("input", () => { seeking = true; });
$("seek").addEventListener("change", e => {
  if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration;
  seeking = false;
});
$("volume").addEventListener("input", e => { audio.volume = Number(e.target.value); });
$("playPause").addEventListener("click", () => { audio.paused ? playMusic(true) : pauseMusic(true); });
$("prevBtn").addEventListener("click", () => changeTrack(-1, !audio.paused));
$("nextBtn").addEventListener("click", () => changeTrack(1, !audio.paused));
$("trackList").addEventListener("click", e => {
  const b = e.target.closest("[data-track]"); if (!b) return;
  setTrack(Number(b.dataset.track)); playMusic(true);
});

function toggleMusic(open) {
  const willOpen = open === undefined ? !musicPanel.classList.contains("open") : open;
  musicPanel.classList.toggle("open", willOpen);
  musicPanel.setAttribute("aria-hidden", String(!willOpen));
  $("musicToggle").setAttribute("aria-expanded", String(willOpen));
  if (willOpen) toggleChat(false);
}
$("musicToggle").addEventListener("click", () => toggleMusic());
$("musicClose").addEventListener("click", () => toggleMusic(false));

/* Autoplay: browsers block sound until the visitor does something on the page,
   so we try right away, and if blocked, start on the first tap / click / key press. */
renderTrackList();
if (TRACKS.length) {
  setTrack(0);
  if (!userPaused) {
    playMusic(false);
    const kick = e => {
      if (e.target.closest && e.target.closest("#musicToggle,#musicPanel")) return;
      if (userPaused) return;
      if (audio.paused) playMusic(false);
    };
    const events = ["pointerdown", "click", "keydown", "touchend"];
    events.forEach(ev => document.addEventListener(ev, kick, {passive: true}));
    audio.addEventListener("playing", () => events.forEach(ev => document.removeEventListener(ev, kick)), {once: true});
  }
}

/* =====================================================
   Ask Whiskers (FAQ chatbot)
   ===================================================== */
const chatPanel = $("chatPanel"), chatLog = $("chatLog");
let chatStarted = false;

function addMsg(text, who) {
  const d = document.createElement("div");
  d.className = "msg " + who; d.textContent = text;
  chatLog.appendChild(d); chatLog.scrollTop = chatLog.scrollHeight;
}
function botSay(text) { setTimeout(() => addMsg(text, "bot"), 350); }
function answerFaq(i) { addMsg(faqs[i].q, "user"); botSay(faqs[i].a); }

function matchFaq(text) {
  const t = text.toLowerCase();
  let best = -1, bestScore = 0;
  faqs.forEach((f, i) => {
    let score = 0;
    f.keywords.forEach(k => {
      const re = new RegExp("(^|[^a-z0-9])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z0-9])");
      if (re.test(t)) score += k.length;
    });
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return bestScore >= 3 ? best : -1;
}

function toggleChat(open) {
  const willOpen = open === undefined ? !chatPanel.classList.contains("open") : open;
  chatPanel.classList.toggle("open", willOpen);
  chatPanel.setAttribute("aria-hidden", String(!willOpen));
  $("chatToggle").setAttribute("aria-expanded", String(willOpen));
  if (willOpen) {
    toggleMusic(false);
    if (!chatStarted) {
      chatStarted = true;
      addMsg("Hi, I'm Whiskers! ฅ^•ﻌ•^ฅ I'm an automated helper. Pick a question below, or type your own.", "bot");
    }
  }
}
$("faqChips").innerHTML = faqs.map((f, i) => `<button type="button" data-faq="${i}">${esc(f.q)}</button>`).join("");
$("chatToggle").addEventListener("click", () => toggleChat());
$("chatClose").addEventListener("click", () => toggleChat(false));
$("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("chatInput"), text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg(text, "user");
  if (/^(hi|hello|hey|kumusta|hola)\b/i.test(text) && text.split(/\s+/).length <= 3) { botSay("Hi there! Pick a question below, or type what you'd like to know ♡"); return; }
  const idx = matchFaq(text);
  botSay(idx >= 0 ? faqs[idx].a : FAQ_FALLBACK);
});

/* =====================================================
   General page stuff
   ===================================================== */
$("menuToggle").addEventListener("click", () => $("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => $("mainNav").classList.remove("open")));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (chatPanel.classList.contains("open")) toggleChat(false);
  else if (musicPanel.classList.contains("open")) toggleMusic(false);
  else if ($("catRoom").classList.contains("open")) closeCatRoom();
  else if ($("orderApp").classList.contains("open")) closeOrder();
});
$("year").textContent = new Date().getFullYear();
renderProducts();
cartChanged();
