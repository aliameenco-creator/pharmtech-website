/* Peptides storefront design: shared header/footer, product data, small interactions.
   In WordPress these become theme template parts, WooCommerce products and block patterns. */
(function () {
  "use strict";

  // Brand: Pharmtech, logo 3 from the brand sheet (manual-data/pharmtech/additional-data/Pharmtech-brand.pdf).
  var BRAND = { name: "Pharmtech", logo: "assets/logo.svg", logoWhite: "assets/logo-white.svg" };
  window.BRAND = BRAND;

  // Test catalogue: the client's product list (2026-12-09). Prices are sample values for the demo.
  var PRODUCTS = [
    { no: 1, slug: "nad-plus-500mg", name: "NAD+", mg: "500 mg", price: 45, cat: "longevity", catLabel: "Metabolic research",
      desc: "Nicotinamide adenine dinucleotide, the coenzyme found in every living cell and central to cellular energy research.",
      contents: "NAD+ 500 mg" },
    { no: 2, slug: "bpc-157-10mg", name: "BPC-157", mg: "10 mg", price: 85, cat: "repair", catLabel: "Tissue research", badge: "Best seller",
      desc: "A 15-amino-acid peptide fragment first isolated from a protein in gastric juice, widely studied in tissue-repair research.",
      contents: "BPC-157 10 mg" },
    { no: 3, slug: "wolverine-20mg", blend: true, name: "Wolverine", mg: "20 mg", price: 120, cat: "blends", catLabel: "Blend",
      desc: "A two-peptide research blend of BPC-157 and TB-500 in one vial.",
      contents: "BPC-157 10 mg, TB-500 10 mg" },
    { no: 4, slug: "klow-80mg", blend: true, name: "KLOW", mg: "80 mg", price: 165, cat: "blends", catLabel: "Blend",
      desc: "A four-peptide research blend built on GHK-Cu, with BPC-157, TB-500 and KPV.",
      contents: "GHK-Cu, BPC-157, TB-500, KPV" },
    { no: 5, slug: "glow-80mg", blend: true, name: "GLOW", mg: "80 mg", price: 145, cat: "blends", catLabel: "Blend", badge: "New",
      desc: "A three-peptide research blend of GHK-Cu, BPC-157 and TB-500.",
      contents: "GHK-Cu, BPC-157, TB-500" },
    { no: 6, slug: "retatrutide-40mg", name: "Retatrutide", mg: "40 mg", price: 300, cat: "incretin", catLabel: "Incretin research",
      desc: "A triple GIP / GLP-1 / glucagon receptor agonist, the newest compound in the incretin family.",
      contents: "Retatrutide 40 mg" },
    { no: 7, slug: "tirzepatide-60mg", name: "Tirzepatide", mg: "60 mg", price: 400, cat: "incretin", catLabel: "Incretin research",
      desc: "A dual GIP / GLP-1 receptor agonist that activates two incretin receptors.",
      contents: "Tirzepatide 60 mg" }
  ];
  window.PRODUCTS = PRODUCTS;

  var ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M5 20h14M6 8h12M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'
  };
  window.ICON = ICON;

  function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  window.money = money;
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Typographic product tile (no product photography yet).
  function tile(p, big) {
    return '<div class="tile tile-' + p.cat + (big ? ' big' : '') + '">' +
      '<span class="tile-no">No. ' + pad(p.no) + '</span>' +
      '<span class="tile-name">' + p.name + '</span>' +
      '<span class="tile-mg">' + p.mg + '</span>' +
      '<span class="tile-foot">' + p.catLabel + '</span>' +
      '</div>';
  }
  window.tile = tile;

  function productCard(p) {
    return '<a class="card rv" href="product?p=' + p.slug + '" data-cat="' + p.cat + '">' +
      (p.badge ? '<span class="badge' + (p.badge === "New" ? " accent" : "") + '">' + p.badge + '</span>' : '') +
      tile(p) +
      '<div class="card-body"><h3>' + p.name + ' ' + p.mg + '</h3>' +
      (p.blend ? '<span class="card-meta">' + p.contents + '</span>' : '') +
      '<div class="card-foot"><span class="price">' + money(p.price) + '</span>' +
      '<button class="card-add" type="button" data-add="' + p.slug + '">Add to cart</button></div></div></a>';
  }
  window.productCard = productCard;

  // Blog posts (demo set). Author: Ali Amin.
  var POSTS = [
    { slug: "how-to-read-a-peptide-coa", tag: "Lab testing", img: "assets/img/blog-tlc.webp", mins: 6,
      title: "How to read a peptide certificate of analysis",
      excerpt: "Batch number, lab name, purity, identity and fill: the five lines that matter, and what each one proves." },
    { slug: "hplc-vs-mass-spec", tag: "Lab testing", img: "assets/img/blog-instruments.webp", mins: 5,
      title: "HPLC vs mass spec: what each test tells you",
      excerpt: "One measures how pure a sample is. The other confirms it is the right molecule. You need both." },
    { slug: "one-two-three-receptors", tag: "Incretin research", img: "assets/img/blog-plate.webp", mins: 7,
      title: "Semaglutide, tirzepatide, retatrutide: one, two and three receptors",
      excerpt: "Why the incretin family is grouped by how many receptors each compound activates." },
    { slug: "lyophilised-peptides-storage", tag: "Handling", img: "assets/img/blog-tubes.webp", mins: 4,
      title: "Lyophilised peptides: reconstitution and storage basics",
      excerpt: "Freeze-dried powder, bacteriostatic water and temperature: the handling basics for research labs." }
  ];
  window.POSTS = POSTS;
  var AUTHOR = "Ali Amin", DATE = "Nov 21, 2026";
  window.DATE = DATE;

  function postCard(p) {
    return '<a class="post" href="article?a=' + p.slug + '" data-tag="' + p.tag + '">' +
      '<div class="post-img"><img src="' + p.img + '" alt="" loading="lazy" width="1280" height="830"><span class="tag">' + p.tag + '</span></div>' +
      '<div class="post-body"><h3>' + p.title + '</h3><p>' + p.excerpt + '</p>' +
      '<span class="post-meta"><span class="avatar-sm">AA</span>By ' + AUTHOR + ' · ' + DATE + ' · ' + p.mins + ' min read</span></div></a>';
  }
  window.postCard = postCard;
  function postFeature(p) {
    return '<a class="feature" href="article?a=' + p.slug + '"><div class="feature-img"><img src="' + p.img + '" alt="" width="1280" height="830"></div>' +
      '<div class="feature-body"><span class="kicker">Featured</span><h2>' + p.title + '</h2><p class="lead">' + p.excerpt + '</p>' +
      '<span class="post-meta"><span class="avatar-sm">AA</span>By ' + AUTHOR + ' · ' + DATE + ' · ' + p.mins + ' min read</span><span class="btn violet">Read article</span></div></a>';
  }


  // Product name set in display type, standing in for product photography.
  function label(p, big) {
    var size = p.name.length > 9 ? ' xlong' : p.name.length > 6 ? ' long' : '';
    return '<div class="pmark ' + p.cat + (big ? ' big' : '') + size + '" aria-hidden="true">' +
      '<span class="pmark-no">No. ' + pad(p.no) + '</span>' +
      '<span class="pmark-name">' + p.name + '</span><span class="pmark-mg">' + p.mg + '</span></div>';
  }
  window.label = label;

  function cell(p) {
    return '<a class="cell" href="product?p=' + p.slug + '" data-cat="' + p.cat + '">' +
      '<div class="cell-media">' + (p.badge ? '<span class="tag">' + p.badge + '</span>' : '') + label(p) +
      '<button class="plus" type="button" data-add="' + p.slug + '" aria-label="Add ' + p.name + ' ' + p.mg + ' to cart">+</button></div>' +
      '<div class="cell-info"><h3>' + p.name + ' ' + p.mg + '</h3>' + (p.blend ? '<span class="sub">' + p.contents + '</span>' : '<span class="sub">' + p.catLabel + '</span>') +
      '<span class="price">' + money(p.price) + '</span></div></a>';
  }
  window.cell = cell;

  var NAV = [
    ["shop", "Shop"],
    ["lab-testing", "Lab testing"],
    ["shop#incretin", "Incretin"],
    ["shop#blends", "Blends"],
    ["contact", "Contact"]
  ];

  function brandMark(white) {
    return '<a class="brand" href="./" aria-label="' + BRAND.name + ' home">' +
      '<img class="logo" src="' + (white ? BRAND.logoWhite : BRAND.logo) + '" alt="' + BRAND.name + '" width="190" height="41"></a>';
  }

  function header() {
    var here = location.pathname.split("/").pop().replace(/\.html$/, "");
    var links = NAV.map(function (n) {
      return '<a href="' + n[0] + '"' + (n[0] === here ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join("");
    return '<div class="announce"><a href="lab-testing"><span class="long">Every batch third-party tested. See the reports</span><span class="short">Every batch third-party tested</span></a></div>' +
      '<header class="site-header"><div class="wrap">' + brandMark() +
      '<nav class="nav" id="nav" aria-label="Main">' + links + '</nav>' +
      '<div class="head-actions">' +
      '<a class="icon-btn" href="cart" data-open-cart aria-label="Cart">' + ICON.cart + '<span class="cart-count" id="cartCount">0</span></a>' +
      '<button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">' + ICON.menu + '</button>' +
      '</div></div></header>';
  }

  function footer() {
    var year = new Date().getFullYear();
    var slogan = '<p class="foot-slogan">Powering life, across the globe.</p>';
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="foot-top"><a href="./" aria-label="Pharmtech home"><img class="logo-xl" src="assets/logo-white.svg" alt="Pharmtech" width="560" height="120"></a>' + slogan + '</div>' +
      '<div class="foot-cols">' +
      '<div><h4>Shop</h4><ul><li><a href="shop">Shop all</a></li><li><a href="shop#incretin">Incretin</a></li><li><a href="shop#blends">Blends</a></li><li><a href="shop#repair">Tissue research</a></li></ul></div>' +
      '<div><h4>More</h4><ul><li><a href="lab-testing">Lab testing</a></li><li><a href="lab-testing#lookup">Batch reports</a></li><li><a href="blog">Blog</a></li></ul></div>' +
      '<div><h4>Help</h4><ul><li><a href="contact">Contact us</a></li><li><a href="#">Shipping</a></li><li><a href="#">Account</a></li></ul></div>' +
      '</div>' +
      '<div class="foot-bottom"><span>&copy; ' + year + ' Pharmtech</span><span><a href="#">Disclaimer</a> · <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="credits">Photo credits</a></span></div>' +
      '</div></footer>';
  }

  // ---- Cart: saved in this browser (prototype). In WordPress this becomes the WooCommerce cart.
  var WATER = { slug: "bac-water", name: "Bacteriostatic water", mg: "30 ml", price: 10 };
  var CART_KEY = "pt-cart", toastTimer;
  function loadCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return window.__cart || []; } }
  function saveCart(c) { window.__cart = c; try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} renderCart(); }
  function cartCount(c) { return c.reduce(function (n, i) { return n + i.qty; }, 0); }
  function cartTotal(c) { return c.reduce(function (n, i) { return n + i.qty * i.price; }, 0); }
  window.getCart = loadCart;

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  window.toast = toast;

  // item: { id, slug, name, variant, price (per pack), qty }
  function addItem(item, silent) {
    var c = loadCart(), hit = c.filter(function (i) { return i.id === item.id; })[0];
    if (hit) hit.qty += item.qty || 1; else c.push({ id: item.id, slug: item.slug, name: item.name, variant: item.variant, price: item.price, qty: item.qty || 1 });
    saveCart(c);
    var badge = document.getElementById("cartCount");
    if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
    if (!silent) openDrawer();
  }
  window.addItem = addItem;
  function setQty(id, q) {
    var c = loadCart().map(function (i) { if (i.id === id) i.qty = q; return i; }).filter(function (i) { return i.qty > 0; });
    saveCart(c);
  }
  window.setQty = setQty;

  // Resolve a [data-add] key: product slug or the water add-on.
  function addBySlug(slug) {
    if (slug === WATER.slug) return addItem({ id: WATER.slug, slug: WATER.slug, name: WATER.name, variant: WATER.mg, price: WATER.price, qty: 1 });
    var p = PRODUCTS.filter(function (x) { return x.slug === slug; })[0];
    if (p) addItem({ id: p.slug + "-1", slug: p.slug, name: p.name + " " + p.mg, variant: "1 vial", price: p.price, qty: 1 });
  }
  window.addToCart = function (slug) { addBySlug(slug); };

  function lineHTML(i, big) {
    return '<li class="cart-line" data-id="' + i.id + '">' +
      '<a class="line-name" href="' + (i.slug === WATER.slug ? "shop" : "product?p=" + i.slug) + '">' + i.name + '</a>' +
      '<span class="line-variant">' + i.variant + ' · ' + money(i.price) + '</span>' +
      '<div class="line-qty"><button type="button" data-qty="-1" aria-label="One fewer">&minus;</button><span>' + i.qty + '</span><button type="button" data-qty="1" aria-label="One more">+</button></div>' +
      '<span class="line-total">' + money(i.price * i.qty) + '</span>' +
      '<button type="button" class="line-remove" data-remove aria-label="Remove ' + i.name + '">Remove</button></li>';
  }
  function emptyHTML() {
    return '<div class="cart-empty"><p class="display">Your cart is empty.</p><a class="btn violet" href="shop">Shop peptides</a></div>';
  }

  function drawerHTML() {
    return '<div class="drawer-scrim" data-close-cart></div>' +
      '<aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" aria-hidden="true">' +
      '<header class="drawer-head"><h2 id="drawerTitle">Your cart <span id="drawerCount"></span></h2><button type="button" class="drawer-x" data-close-cart aria-label="Close cart">' + ICON.close + '</button></header>' +
      '<div class="drawer-body"><ul class="lines" id="drawerLines"></ul></div>' +
      '<footer class="drawer-foot" id="drawerFoot"><div class="sum"><span>Subtotal</span><strong id="drawerTotal"></strong></div>' +
      '<p class="sum-note">Shipping calculated at checkout.</p>' +
      '<a class="btn violet block" href="cart">View cart</a>' +
      '<button type="button" class="btn line block" data-close-cart>Keep shopping</button></footer></aside>';
  }
  function openDrawer() {
    var d = document.getElementById("cartDrawer"); if (!d) return;
    document.body.classList.add("cart-open"); d.setAttribute("aria-hidden", "false");
    var x = d.querySelector(".drawer-x"); if (x) x.focus();
  }
  function closeDrawer() {
    var d = document.getElementById("cartDrawer"); if (!d) return;
    document.body.classList.remove("cart-open"); d.setAttribute("aria-hidden", "true");
  }
  window.openDrawer = openDrawer;

  function renderCart() {
    var c = loadCart(), n = cartCount(c);
    var badge = document.getElementById("cartCount");
    if (badge) {
      if (badge.textContent !== String(n) && badge.dataset.ready) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
      badge.textContent = n; badge.dataset.ready = "1";
    }
    var lines = document.getElementById("drawerLines");
    if (lines) {
      document.getElementById("drawerCount").textContent = n ? "(" + n + ")" : "";
      lines.innerHTML = c.length ? c.map(function (i) { return lineHTML(i); }).join("") : emptyHTML();
      document.getElementById("drawerFoot").hidden = !c.length;
      document.getElementById("drawerTotal").textContent = money(cartTotal(c));
    }
    var page = document.getElementById("cartPage");
    if (page) {
      page.classList.toggle("is-empty", !c.length);
      document.getElementById("cartLines").innerHTML = c.length ? c.map(function (i) { return lineHTML(i, true); }).join("") : emptyHTML();
      document.getElementById("cartSubtotal").textContent = money(cartTotal(c));
      document.getElementById("cartTotal").textContent = money(cartTotal(c));
      document.getElementById("cartItems").textContent = n + (n === 1 ? " item" : " items");
    }
  }
  window.renderCart = renderCart;

  function cartEvents() {
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-close-cart]")) { e.preventDefault(); closeDrawer(); return; }
      if (e.target.closest("[data-open-cart]")) { e.preventDefault(); openDrawer(); return; }
      var line = e.target.closest(".cart-line");
      if (!line) return;
      var id = line.dataset.id, item = loadCart().filter(function (i) { return i.id === id; })[0];
      if (!item) return;
      var q = e.target.closest("[data-qty]");
      if (q) setQty(id, Math.max(0, item.qty + Number(q.dataset.qty)));
      if (e.target.closest("[data-remove]")) { setQty(id, 0); toast("Removed: " + item.name); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });
    window.addEventListener("storage", function (e) { if (e.key === CART_KEY) renderCart(); });
  }

  // Micro animations: sections and cards fade up as they enter, siblings staggered.
  var RV = "main h2, main .lead, main .kicker, .cell, .post, .feature, .std, .cat, .trust > div, .cmp-row, .cmp-note, " +
    ".split-panel, .shelf-foot, .tests article, .faq details, .contact-cards > *, .summary, .key-point, .author-box, .cta-panel, .gallery-solo, .coa";
  function reveal() {
    document.querySelectorAll(RV).forEach(function (el) {
      if (el.classList.contains("rv") || el.closest(".hero-b, .drawer, .quote-band, .page-hero")) return;
      var i = 0, s = el; while ((s = s.previousElementSibling) && i < 6) if (s.matches(RV)) i++;
      el.classList.add("rv"); el.style.setProperty("--i", i);
    });
    var items = document.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { var t = e.target; t.classList.add("in"); io.unobserve(t); setTimeout(function () { t.classList.add("done"); }, 1400); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }
  window.reveal = reveal;

  // Live heartbeat trace (the logo's pulse), drawn like a monitor sweep.
  function pulseLine(cv) {
    var RGB = (getComputedStyle(cv).color.match(/\d+/g) || [211, 170, 249]).slice(0, 3).join(",");   // line colour comes from CSS
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, ys = [], head = 0, last = 0, running = false, visible = true;
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var SPEED = 260, BEAT = 340, GAP = 46;           // px per second, px per beat, erased gap ahead of the tip
    function shape(x) {                                // 0..1 height for position x along the trace
      var t = ((x % BEAT) + BEAT) % BEAT, k = BEAT * 0.55;
      if (t < k || t > k + 70) return 0;
      var u = (t - k) / 70;                           // small rise, dip, tall spike, back to baseline
      var pts = [[0, 0], [.14, .38], [.28, -.3], [.46, 1], [.62, 0], [1, 0]];
      for (var i = 1; i < pts.length; i++) if (u <= pts[i][0]) {
        var a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]);
      }
      return 0;
    }
    function size() {
      var r = cv.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height);
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ys = new Array(W + 1); for (var x = 0; x <= W; x++) ys[x] = still ? level(x) : H * .62; head = 0;
      if (still) draw(W);
    }
    function level(x) { return H * .62 - shape(x) * H * .48 + (Math.random() - .5) * 1.6; }
    function draw(tip) {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (var x = 1; x <= W; x++) {
        var behind = (tip - x + W + 1) % (W + 1);               // distance behind the tip, for the fading trail
        if (!still && behind > W - GAP) continue;      // erased gap just ahead of the tip
        var a = still ? .9 : Math.max(.08, 1 - behind / (W * .9));
        ctx.strokeStyle = "rgba(" + RGB + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.moveTo(x - 1, ys[x - 1]); ctx.lineTo(x, ys[x]); ctx.stroke();
      }
      if (!still) {
        var g = ctx.createRadialGradient(tip, ys[tip], 0, tip, ys[tip], 16);
        g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.35, "rgba(" + RGB + ",.6)"); g.addColorStop(1, "rgba(" + RGB + ",0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tip, ys[tip], 16, 0, Math.PI * 2); ctx.fill();
      }
    }
    var total = 0;                                   // absolute distance travelled, keeps the beat rhythm continuous
    function frame(t) {
      if (!running) return;
      var dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
      var steps = Math.max(0, Math.round(dt * SPEED));
      for (var i = 0; i < steps; i++) {
        total++; head = (head + 1) % (W + 1);
        ys[head] = level(total);
      }
      draw(head);
      requestAnimationFrame(frame);
    }
    function start() { if (running || still || !visible) return; running = true; last = 0; requestAnimationFrame(frame); }
    function stop() { running = false; }
    size(); window.addEventListener("resize", size);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; visible ? start() : stop(); }).observe(cv);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    start();
  }


  // Brand "Dissolve" pattern: rounded squares that break up into dots, each shape drifting slowly.
  function dissolve(el) {
    var violet = el.dataset.dissolve === "violet", seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var W = 560, H = 320, c = 20, cols = W / c, rows = H / c, out = [];
    for (var gx = 0; gx < cols; gx++) for (var gy = 0; gy < rows; gy++) {
      var t = gx / cols, cy = Math.abs(gy - rows / 2) / (rows / 2);
      var p = Math.pow(1 - t, 1.3) * (1 - Math.pow(cy, 2.2)) * 1.15;
      if (rnd() > p) continue;
      var x = gx * c + c / 2, y = gy * c + c / 2, o, anim = ' style="--o:{o};--d:' + (3 + rnd() * 5).toFixed(1) + 's;--l:-' + (rnd() * 8).toFixed(1) + 's"';
      if (t < .5 && rnd() > t * 1.6) {
        var sz = c * [.55, .7, .85][Math.floor(rnd() * 3)] * (1 - t * .5);
        o = (violet ? .35 + rnd() * .65 : (.35 + rnd() * .65) * .32).toFixed(2);
        out.push('<rect x="' + (x - sz / 2).toFixed(1) + '" y="' + (y - sz / 2).toFixed(1) + '" width="' + sz.toFixed(1) + '" height="' + sz.toFixed(1) + '" rx="' + (sz * .18).toFixed(1) + '" fill="' + (violet ? "#470DE5" : "#FFFFFF") + '"' + anim.replace("{o}", o) + '/>');
      } else {
        o = (violet ? .3 + rnd() * .6 : (.3 + rnd() * .6) * .45).toFixed(2);
        out.push('<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (c * .32 * (1 - t * .75)).toFixed(1) + '" fill="' + (violet ? "#975EFC" : "#D3AAF9") + '"' + anim.replace("{o}", o) + '/>');
      }
    }
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + out.join("") + '</svg>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var h = document.querySelector("[data-include=header]");
    if (h) h.outerHTML = header();
    var f = document.querySelector("[data-include=footer]");
    if (f) f.outerHTML = footer();

    document.querySelectorAll("[data-cells]").forEach(function (el) {
      var list = el.dataset.cells === "all" ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === el.dataset.cells; });
      el.innerHTML = list.map(cell).join("");
    });
    document.querySelectorAll("[data-shelf]").forEach(function (wrap) {
      var shelf = wrap.querySelector(".shelf"), prev = wrap.querySelector("[data-dir='-1']"), next = wrap.querySelector("[data-dir='1']");
      function state() { prev.disabled = shelf.scrollLeft < 4; next.disabled = shelf.scrollLeft + shelf.clientWidth > shelf.scrollWidth - 4; }
      [prev, next].forEach(function (b) { b.addEventListener("click", function () { shelf.scrollBy({ left: Number(b.dataset.dir) * shelf.clientWidth * .75, behavior: "smooth" }); }); });
      shelf.addEventListener("scroll", state, { passive: true }); state();
    });
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var n = PRODUCTS.filter(function (p) { return p.cat === el.dataset.count; }).length;
      el.textContent = (n < 10 ? "0" : "") + n + (n === 1 ? " product" : " products");
    });
    document.querySelectorAll("[data-posts]").forEach(function (el) {
      var n = el.dataset.posts, list = n === "all" ? POSTS : n === "rest" ? POSTS.slice(1) : POSTS.slice(0, Number(n));
      el.innerHTML = list.map(postCard).join("");
    });
    document.querySelectorAll("[data-feature]").forEach(function (el) { el.innerHTML = postFeature(POSTS[0]); });
    document.querySelectorAll("[data-catstack]").forEach(function (el) {
      var cats = el.dataset.catstack.split(",");
      el.innerHTML = PRODUCTS.filter(function (p) { return cats.indexOf(p.cat) > -1; }).map(function (p, i) {
        return '<span class="stack-line" style="--i:' + i + '"><b>' + p.name + '</b><em>' + p.mg + '</em></span>';
      }).join("");
    });
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = ICON[el.dataset.icon] || ""; });
    document.querySelectorAll("[data-products]").forEach(function (el) {
      el.innerHTML = PRODUCTS.map(productCard).join("");
    });
    document.querySelectorAll("[data-catalogue]").forEach(function (el) {
      el.innerHTML = PRODUCTS.map(function (p) {
        return '<li><a href="product?p=' + p.slug + '"><span class="cno">' + p.no + '</span><span class="nm">' + p.name + ' ' + p.mg + '</span><span class="pr">' + money(p.price) + '</span></a></li>';
      }).join("");
    });

    var toggle = document.querySelector(".menu-toggle");
    function setMenu(open) {
      document.body.classList.toggle("menu-open", open);
      if (toggle) { toggle.setAttribute("aria-expanded", open); toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu"); toggle.innerHTML = open ? ICON.close : ICON.menu; }
    }
    if (toggle) toggle.addEventListener("click", function (e) { e.stopPropagation(); setMenu(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    document.addEventListener("click", function (e) {
      var add = e.target.closest("[data-add]");
      if (add) { e.preventDefault(); addToCart(add.dataset.add); }
      if (document.body.classList.contains("menu-open") && (e.target.closest(".nav a") || !e.target.closest(".nav, .menu-toggle"))) setMenu(false);
    });

    document.querySelectorAll(".hero-b h1").forEach(function (h) {
      h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w, i) {
        return '<span class="w"><span style="--i:' + i + '">' + w + '</span></span>';
      }).join(" ");
    });
    var hdr = document.querySelector(".site-header");
    if (hdr) { var onS = function () { hdr.classList.toggle("scrolled", window.scrollY > 8); }; window.addEventListener("scroll", onS, { passive: true }); onS(); }
    // Links are written without ".html" (the server maps /shop to shop.html, see .htaccess).
    // Opened straight from disk there is no server, so add the extension back when a link is clicked.
    if (location.protocol === "file:") document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
      var h = a.getAttribute("href");
      if (/^(?:[a-z]+:|#|\/\/)/i.test(h)) return;
      var m = h.match(/^([^?#]*)(.*)$/), path = m[1];
      if (path === "./" || path === "") path = path ? "index.html" : "";
      else if (!/\.[a-z0-9]+$/i.test(path)) path += ".html";
      if (path) a.setAttribute("href", path + m[2]);
    }, true);
    document.querySelectorAll("canvas.pulse-line").forEach(pulseLine);
    document.querySelectorAll(".page-hero > .wrap").forEach(function (h) { h.insertAdjacentHTML("beforeend", '<div class="dissolve dissolve-top" data-dissolve="light" aria-hidden="true"></div>'); });
    document.querySelectorAll("[data-dissolve]").forEach(dissolve);
    document.querySelectorAll("[data-rotator]").forEach(function (box) {
      var qs = box.querySelectorAll(".q"), dots = box.querySelector(".q-dots"), i = 0, timer;
      qs.forEach(function (q, k) {
        var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", "Quote " + (k + 1));
        d.addEventListener("click", function () { show(k); restart(); }); dots.appendChild(d);
      });
      function show(k) {
        i = k; qs.forEach(function (q, n) { q.classList.toggle("on", n === k); });
        dots.querySelectorAll("button").forEach(function (d, n) { d.setAttribute("aria-current", n === k); });
      }
      function restart() { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(function () { show((i + 1) % qs.length); }, 6000); }
      box.addEventListener("mouseenter", function () { clearInterval(timer); });
      box.addEventListener("mouseleave", restart);
      show(0); restart();
    });
    document.body.insertAdjacentHTML("beforeend", drawerHTML());
    cartEvents();
    renderCart();
    reveal();
    document.dispatchEvent(new Event("site:ready"));
  });
})();
