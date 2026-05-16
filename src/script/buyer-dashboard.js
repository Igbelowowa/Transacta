!(function () {
  "use strict";
  let e = [
      "Clothing",
      "Cars",
      "Electronics",
      "Furniture",
      "Books",
      "Sports",
      "Toys",
      "Beauty",
    ],
    t = [
      "Vintage",
      "Premium",
      "Handcrafted",
      "Modern",
      "Classic",
      "Elegant",
      "Rustic",
      "Sleek",
    ],
    s = {
      Clothing: ["Jacket", "Dress", "Jeans", "Shirt", "Coat", "Sweater"],
      Cars: ["Sedan", "SUV", "Hatchback", "Coupe", "Convertible"],
      Electronics: ["Headphones", "Speaker", "Laptop", "Tablet", "Smartwatch"],
      Furniture: ["Sofa", "Table", "Chair", "Bed", "Desk"],
      Books: ["Novel", "Cookbook", "Biography", "Textbook", "Comic"],
      Sports: ["Yoga Mat", "Dumbbells", "Treadmill", "Bike", "Ball"],
      Toys: ["Puzzle", "Doll", "Action Figure", "Board Game", "Lego"],
      Beauty: ["Serum", "Moisturizer", "Lipstick", "Perfume", "Makeup Set"],
    },
    a = {
      Clothing:
        "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=300",
      Cars: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=300",
      Electronics:
        "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=300",
      Furniture:
        "https://images.pexels.com/photos/276551/pexels-photo-276551.jpeg?auto=compress&cs=tinysrgb&w=300",
      Books:
        "https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=300",
      Sports:
        "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=300",
      Toys: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=300",
      Beauty:
        "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=300",
    },
    n = (function n(i) {
      let d = [];
      for (let l = 0; l < 100; l++) {
        let r = e[Math.floor(Math.random() * e.length)],
          o = t[Math.floor(Math.random() * t.length)],
          c = s[r][Math.floor(Math.random() * s[r].length)],
          m = `${o} ${c}`,
          g = Math.floor(9e4 * Math.random()) + 2e3;
        d.push({
          id: l + 1,
          name: m,
          price: g,
          category: r,
          image:
            a[r] ||
            "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300",
          description: `High-quality ${m.toLowerCase()}.`,
        });
      }
      return d;
    })(100),
    i = [...n],
    d = JSON.parse(localStorage.getItem("buyerCart")) || [],
    l =
      JSON.parse(localStorage.getItem("buyerWishlist")) ||
      [n[0], n[5], n[12], n[20], n[33]].filter((e) => e),
    r = parseFloat(localStorage.getItem("buyerWallet")) || 5e4,
    o = JSON.parse(localStorage.getItem("buyerOrders")) || [];
  function c() {
    localStorage.setItem("buyerOrders", JSON.stringify(o));
  }
  (0 === o.length &&
    ((o = [
      {
        id: "#ORD-001",
        date: "Apr 10, 2026",
        total: 25e3,
        status: "Delivered",
      },
      { id: "#ORD-002", date: "Apr 5, 2026", total: 8500, status: "Shipped" },
    ]),
    c()),
    localStorage.getItem("buyerWishlist") ||
      localStorage.setItem("buyerWishlist", JSON.stringify(l)));
  let m = JSON.parse(localStorage.getItem("buyerMessages")) || {},
    g = JSON.parse(localStorage.getItem("priceAlerts")) || [];
  function p() {
    localStorage.setItem("buyerMessages", JSON.stringify(m));
  }
  function u() {
    localStorage.setItem("priceAlerts", JSON.stringify(g));
  }
  function y() {
    let e = Object.values(m).reduce((e, t) => e + (t.unread || 0), 0),
      t = document.getElementById("unreadMessagesBadge");
    t && ((t.textContent = e), t.classList.toggle("hidden", 0 === e));
  }
  let v = document.getElementById("productGrid"),
    h = document.getElementById("wishlistGrid"),
    f = document.getElementById("dealsGrid"),
    E = document.getElementById("recommendedGrid"),
    $ = document.getElementById("desktopSearchInput"),
    L = document.getElementById("mobileSearchInput"),
    B = document.getElementById("categoryFilter"),
    b = document.getElementById("mobileCategoryFilter"),
    I = document.getElementById("sortFilter"),
    x = document.getElementById("mobileSortFilter"),
    k = document.getElementById("desktopCartCount"),
    C = document.getElementById("mobileCartCount"),
    S = document.getElementById("cartOffcanvas"),
    _ = document.getElementById("cartOverlay"),
    w = document.getElementById("closeCartBtn"),
    M = document.getElementById("cartItemsContainer"),
    T = document.getElementById("cartTotal"),
    D = document.getElementById("checkoutBtn"),
    P = document.getElementById("desktopCartBtn"),
    H = document.getElementById("mobileCartBtn"),
    j = document.getElementById("walletBalance"),
    A = document.getElementById("dashboardSidebar"),
    q = document.getElementById("sidebarOverlay"),
    N = document.getElementById("mobileMenuToggle"),
    O = document.getElementById("mobileSidebarClose"),
    W = document.querySelectorAll(".nav-link"),
    F = {
      marketplace: document.getElementById("marketplace-section"),
      wishlist: document.getElementById("wishlist-section"),
      orders: document.getElementById("orders-section"),
      messages: document.getElementById("messages-section"),
      alerts: document.getElementById("alerts-section"),
      deals: document.getElementById("deals-section"),
      settings: document.getElementById("settings-section"),
    },
    R = document.getElementById("supportModal"),
    G = document.getElementById("closeSupportModalBtn"),
    z = document.getElementById("supportBtn"),
    U = document.getElementById("logoutModal"),
    Y = document.getElementById("cancelLogoutBtn"),
    J = document.getElementById("confirmLogoutBtn"),
    V = document.getElementById("logoutBtn"),
    K = document.getElementById("profileModal"),
    Q = document.getElementById("closeProfileModalBtn"),
    X = document.getElementById("profileLinkDesktop"),
    Z = document.getElementById("mobileProfileBtn"),
    ee = document.getElementById("mobileSidebarProfileBtn"),
    et = document.getElementById("fundWalletModal"),
    es = document.getElementById("fundWalletBtn"),
    ea = document.getElementById("closeFundModalBtn"),
    en = document.getElementById("cancelFundBtn"),
    ei = document.getElementById("fundForm"),
    ed = document.getElementById("fundAmount"),
    el = document.getElementById("refreshWalletBtn"),
    er = document.getElementById("checkoutOptionsModal"),
    eo = document.getElementById("closeCheckoutOptionsBtn"),
    ec = document.getElementById("selectDeliveryBtn"),
    em = document.getElementById("selectPickupBtn"),
    eg = document.getElementById("deliveryDetailsModal"),
    ep = document.getElementById("closeDeliveryDetailsBtn"),
    eu = document.getElementById("cancelDeliveryBtn"),
    ey = document.getElementById("deliveryDetailsForm"),
    ev = document.getElementById("orderConfirmationModal"),
    eh = document.getElementById("closeConfirmationBtn"),
    ef = document.getElementById("doneConfirmationBtn"),
    eE = document.getElementById("confirmationTitle"),
    e$ = document.getElementById("confirmationMessage"),
    eL = document.getElementById("deliveryDateMessage"),
    eB = document.getElementById("newBalanceDisplay"),
    eb = document.getElementById("messagingModal"),
    eI = document.getElementById("closeMessagingBtn"),
    ex = document.getElementById("messagingSellerName"),
    ek = document.getElementById("messagingProductName"),
    e9 = document.getElementById("messagingMessages"),
    eC = document.getElementById("messagingInput"),
    eS = document.getElementById("sendMessageBtn"),
    e_ = null,
    ew = null,
    eM = document.getElementById("trackingModal"),
    eT = document.getElementById("closeTrackingBtn"),
    eD = document.getElementById("trackingOrderId"),
    e0 = document.getElementById("trackingTimeline"),
    e1 = document.getElementById("priceAlertModal"),
    e2 = document.getElementById("closePriceAlertBtn"),
    e4 = document.getElementById("priceAlertProductName"),
    e3 = document.getElementById("targetPriceInput"),
    eP = document.getElementById("savePriceAlertBtn"),
    eH = null;
  function ej() {
    (j && (j.textContent = `₦${r.toLocaleString()}`),
      localStorage.setItem("buyerWallet", r));
  }
  function eA() {
    let e = ($?.value || L?.value || "").toLowerCase(),
      t = (window.innerWidth >= 1024 ? B?.value : b?.value) || "All",
      s = (window.innerWidth >= 1024 ? I?.value : x?.value) || "default",
      a = n.filter(
        (s) =>
          (s.name.toLowerCase().includes(e) ||
            s.category.toLowerCase().includes(e)) &&
          ("All" === t || s.category === t),
      );
    ("price-low" === s
      ? a.sort((e, t) => e.price - t.price)
      : "price-high" === s
        ? a.sort((e, t) => t.price - e.price)
        : "name-asc" === s && a.sort((e, t) => e.name.localeCompare(t.name)),
      (i = a),
      eq());
  }
  function eq() {
    v &&
      ((v.innerHTML = Array(8)
        .fill(0)
        .map(() => '<div class="skeleton skeleton-card"></div>')
        .join("")),
      setTimeout(() => {
        if (((v.innerHTML = ""), 0 === i.length)) {
          v.innerHTML =
            '<div class="col-span-full text-center py-12"><i class="fas fa-box-open text-5xl text-gray-400 mb-4"></i><h3 class="text-xl font-semibold">No products found</h3></div>';
          return;
        }
        i.forEach((e) => v.appendChild(e7(e)));
      }, 400));
  }
  function e7(e) {
    let t = document.createElement("div");
    return (
      (t.className = "product-card"),
      (t.innerHTML = `
      <div class="h-32 md:h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img src="${e.image}" alt="${e.name}" class="w-full h-full object-cover">
      </div>
      <div class="p-2 md:p-4">
        <div class="flex justify-between items-start mb-1">
          <h3 class="font-semibold text-gray-800 text-sm md:text-base truncate">${e.name}</h3>
          <span class="text-[10px] md:text-xs bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded-full">${e.category}</span>
        </div>
        <div class="flex justify-between items-center mt-2">
          <span class="text-base md:text-xl font-bold text-gray-900">₦${e.price.toLocaleString()}</span>
          <button class="add-to-cart-btn bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg text-sm" data-id="${e.id}">
            <i class="fas fa-cart-plus"></i> <span class="hidden md:inline">Add</span>
          </button>
        </div>
        <div class="product-card-actions">
          <button class="message-seller-btn" data-id="${e.id}" data-name="${e.name}"><i class="fas fa-comment"></i> Message</button>
          <button class="price-alert-btn" data-id="${e.id}" data-name="${e.name}" data-price="${e.price}"><i class="fas fa-bell"></i> Alert</button>
        </div>
      </div>
    `),
      t
    );
  }
  function e6() {
    let e = d.reduce((e, t) => e + t.quantity, 0);
    (k && (k.textContent = e),
      C && (C.textContent = e),
      (function e() {
        if (M) {
          if (0 === d.length) {
            M.innerHTML =
              '<p class="text-center text-gray-500 py-8">Your cart is empty.</p>';
            return;
          }
          M.innerHTML = d
            .map(
              (e) => `
      <div class="cart-item">
        <img src="${e.image}" alt="${e.name}">
        <div class="cart-item-details">
          <h4 class="font-medium text-sm">${e.name}</h4>
          <p class="text-purple-600 font-bold">₦${e.price.toLocaleString()}</p>
          <div class="cart-item-actions">
            <button class="quantity-btn" data-id="${e.id}" data-delta="-1">-</button>
            <span class="w-6 text-center">${e.quantity}</span>
            <button class="quantity-btn" data-id="${e.id}" data-delta="1">+</button>
            <button class="remove-btn ml-auto" data-id="${e.id}"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    `,
            )
            .join("");
        }
      })());
    let t = d.reduce((e, t) => e + t.price * t.quantity, 0);
    T && (T.textContent = `₦${t.toLocaleString()}`);
  }
  function eN() {
    localStorage.setItem("buyerCart", JSON.stringify(d));
  }
  function eO(e) {
    let t = document.createElement("div");
    ((t.className =
      "fixed bottom-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-2 rounded-full shadow-lg z-50 text-sm toast-message"),
      (t.textContent = e),
      document.body.appendChild(t),
      setTimeout(() => t.remove(), 2e3));
  }
  function eW() {
    (S.classList.add("open"),
      _.classList.remove("hidden"),
      (document.body.style.overflow = "hidden"));
  }
  function e5() {
    (S.classList.remove("open"),
      _.classList.add("hidden"),
      (document.body.style.overflow = ""));
  }
  function eF() {
    (A.classList.remove("mobile-open"),
      q.classList.add("hidden"),
      (document.body.style.overflow = ""));
  }
  function eR(e, t = !1) {
    let s = document.querySelector(".page-section.active");
    (t || !s || s.id !== `${e}-section`) &&
      (Object.values(F).forEach((e) => e?.classList.remove("active")),
      F[e]?.classList.add("active"),
      W.forEach((t) => {
        (t.classList.remove("active"),
          t.dataset.page === e && t.classList.add("active"));
      }),
      "marketplace" === e &&
        (eq(),
        (function e() {
          if (!E) return;
          let t = n.sort(() => 0.5 - Math.random()).slice(0, 4);
          ((E.innerHTML = ""), t.forEach((e) => E.appendChild(e7(e))));
        })()),
      "wishlist" === e &&
        (function e() {
          if (h) {
            if (((h.innerHTML = ""), 0 === l.length)) {
              h.innerHTML =
                '<div class="col-span-full text-center py-8 text-gray-500">No items in wishlist.</div>';
              return;
            }
            l.forEach((e) => h.appendChild(e7(e)));
          }
        })(),
      "deals" === e &&
        (function e() {
          if (!f) return;
          let t = n.filter((e) => e.price < 1e4).slice(0, 8);
          ((f.innerHTML = ""), t.forEach((e) => f.appendChild(e7(e))));
        })(),
      "orders" === e &&
        (function e() {
          let t = document.querySelector("#orders-section tbody");
          if (t) {
            if (0 === o.length) {
              t.innerHTML =
                '<tr><td colspan="5" class="px-6 py-8 text-center text-gray-500">No orders yet. Start shopping!</td></tr>';
              return;
            }
            t.innerHTML = o
              .map(
                (e) => `
      <tr>
        <td class="px-6 py-3">${e.id}</td>
        <td class="px-6 py-3">${e.date}</td>
        <td class="px-6 py-3 font-medium">₦${e.total.toLocaleString()}</td>
        <td class="px-6 py-3"><span class="px-2 py-1 rounded-full text-xs font-medium ${"Delivered" === e.status ? "bg-green-100 text-green-800" : "Shipped" === e.status ? "bg-blue-100 text-blue-800" : "bg-yellow-100 text-yellow-800"}">${e.status}</span></td>
        <td class="px-6 py-3"><button class="track-order-btn text-purple-600 text-sm" data-id="${e.id}"><i class="fas fa-map-marker-alt mr-1"></i>Track</button></td>
      </tr>
    `,
              )
              .join("");
          }
        })(),
      "messages" === e &&
        (function e() {
          let t = document.getElementById("messagesList");
          if (!t) return;
          let s = [...new Set(n.map((e) => e.id))]
            .slice(0, 5)
            .map((e) => ({
              id: e,
              name: `Seller ${e}`,
              product: n.find((t) => t.id === e)?.name || "Product",
            }));
          ((t.innerHTML = s
            .map((e) => {
              let t = m[e.id] || { messages: [], unread: 0 },
                s = t.messages.length
                  ? t.messages[t.messages.length - 1].text
                  : "No messages yet";
              return `
        <div class="message-item ${t.unread ? "unread" : ""}" data-seller-id="${e.id}" data-seller-name="${e.name}" data-product-name="${e.product}">
          <div class="message-avatar">${e.name.charAt(0)}</div>
          <div class="message-content"><div class="message-sender">${e.name}</div><div class="message-preview">${s}</div></div>
          <div class="message-time">${t.unread ? "●" : ""}</div>
        </div>
      `;
            })
            .join("")),
            y());
        })(),
      "alerts" === e && ez(),
      window.innerWidth < 1024 && eF());
  }
  function eG(e, t, s) {
    ((e_ = e),
      (ew = s),
      (ex.textContent = `Chat with ${t}`),
      (ek.textContent = s),
      m[e] || (m[e] = { messages: [], unread: 0 }));
    let a = m[e];
    ((a.unread = 0),
      p(),
      y(),
      (e9.innerHTML = a.messages
        .map(
          (e) => `
      <div class="chat-message ${e.sender}"><div class="chat-bubble">${e.text}</div></div>
    `,
        )
        .join("")),
      eb.classList.remove("hidden"));
  }
  function ez() {
    let e = document.getElementById("priceAlertsList");
    if (e) {
      if (0 === g.length) {
        e.innerHTML =
          '<p class="text-gray-500 text-center py-8">No price alerts set.</p>';
        return;
      }
      e.innerHTML = g
        .map((e) => {
          let t = n.find((t) => t.id == e.productId);
          return t
            ? `
        <div class="alert-card">
          <div class="alert-info"><h4>${t.name}</h4><p>Target: ₦${e.targetPrice.toLocaleString()}</p></div>
          <div class="alert-status"><span class="current-price">₦${t.price.toLocaleString()}</span><span class="target-price">${t.price <= e.targetPrice ? "✅ Triggered!" : ""}</span></div>
          <button class="delete-alert-btn" data-id="${e.productId}"><i class="fas fa-trash"></i></button>
        </div>
      `
            : "";
        })
        .join("");
    }
  }
  function eU(e, t = {}) {
    let s = d.reduce((e, t) => e + t.price * t.quantity, 0);
    ((r -= s), ej());
    let a = {
      id: `#ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      total: s,
      status: "Processing",
      deliveryType: e,
      deliveryDetails: "delivery" === e ? t : null,
    };
    if ((o.unshift(a), c(), (d = []), e6(), eN(), e5(), "delivery" === e)) {
      ((eE.textContent = "Delivery Scheduled!"),
        (e$.textContent = `Thank you, ${t.name}!`));
      let n = new Date();
      (n.setDate(n.getDate() + 4),
        (eL.textContent = `Expected delivery: ${n.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`));
    } else
      ((eE.textContent = "Ready for Pickup!"),
        (e$.textContent = "We'll be expecting you! \uD83D\uDE0A"),
        (eL.textContent = "Ready within 2 hours at our Lekki pickup point."));
    ((eB.textContent = `₦${r.toLocaleString()}`),
      ev.classList.remove("hidden"));
  }
  function eY(e) {
    (e?.preventDefault(), K.classList.remove("hidden"));
  }
  (ej(),
    document.addEventListener("click", (e) => {
      if (e.target.closest(".add-to-cart-btn")) {
        let t = e.target.closest(".add-to-cart-btn"),
          s = parseInt(t.dataset.id);
        (function e(t) {
          let s = n.find((e) => e.id === t);
          if (!s) return;
          let a = d.find((e) => e.id === t);
          (a ? a.quantity++ : d.push({ ...s, quantity: 1 }),
            e6(),
            eN(),
            eO(`${s.name} added to cart`));
        })(s);
      }
      if (e.target.closest(".message-seller-btn")) {
        let a = e.target.closest(".message-seller-btn"),
          i = a.dataset.id,
          l = a.dataset.name,
          r = `Seller ${i}`;
        eG(i, r, l);
      }
      if (e.target.closest(".price-alert-btn")) {
        let c = e.target.closest(".price-alert-btn");
        ((eH = {
          id: c.dataset.id,
          name: c.dataset.name,
          price: parseFloat(c.dataset.price),
        }),
          (e4.textContent = eH.name),
          (e3.value = ""),
          e1.classList.remove("hidden"));
      }
      if (e.target.closest(".track-order-btn")) {
        let m = e.target.closest(".track-order-btn");
        (function e(t) {
          let s = o.find((e) => e.id === t);
          if (!s) return;
          eD.textContent = `Order ${s.id} \xb7 ₦${s.total.toLocaleString()}`;
          let a = [
            { title: "Order Placed", date: s.date, completed: !0 },
            {
              title: "Processing",
              date: "Processing" === s.status ? "Pending" : "Completed",
              completed: "Processing" !== s.status,
            },
            {
              title: "Shipped",
              date:
                "Shipped" === s.status
                  ? s.date
                  : "Delivered" === s.status
                    ? "Completed"
                    : "Pending",
              completed: "Shipped" === s.status || "Delivered" === s.status,
            },
            {
              title: "Delivered",
              date: "Delivered" === s.status ? s.date : "Pending",
              completed: "Delivered" === s.status,
            },
          ];
          ((e0.innerHTML = a
            .map(
              (e, t) => `
      <div class="tracking-step ${e.completed ? "completed" : ""} ${t === a.findIndex((e) => !e.completed) ? "active" : ""}">
        <div class="tracking-icon"><i class="fas ${3 === t ? "fa-check" : 2 === t ? "fa-truck" : 1 === t ? "fa-box" : "fa-receipt"}"></i></div>
        <div class="tracking-content"><div class="tracking-title">${e.title}</div><div class="tracking-date">${e.date}</div></div>
      </div>
    `,
            )
            .join("")),
            eM.classList.remove("hidden"));
        })(m.dataset.id);
      }
      if (e.target.closest(".delete-alert-btn")) {
        let p = e.target.closest(".delete-alert-btn");
        ((g = g.filter((e) => e.productId != p.dataset.id)), u(), ez());
      }
      if (e.target.closest(".message-item")) {
        let y = e.target.closest(".message-item");
        eG(y.dataset.sellerId, y.dataset.sellerName, y.dataset.productName);
      }
      if (e.target.closest(".quantity-btn")) {
        let v = e.target.closest(".quantity-btn"),
          h = parseInt(v.dataset.id),
          f = parseInt(v.dataset.delta);
        (function e(t, s) {
          let a = d.find((e) => e.id === t);
          (a && (a.quantity = Math.max(1, a.quantity + s)), e6(), eN());
        })(h, f);
      }
      if (e.target.closest(".remove-btn")) {
        var E;
        let $ = e.target.closest(".remove-btn"),
          L = parseInt($.dataset.id);
        ((E = L), (d = d.filter((e) => e.id !== E)), e6(), eN());
      }
    }),
    eS?.addEventListener("click", () => {
      let e = eC.value.trim();
      e &&
        e_ &&
        (m[e_] || (m[e_] = { messages: [], unread: 0 }),
        m[e_].messages.push({ sender: "buyer", text: e }),
        p(),
        eG(e_, `Seller ${e_}`, ew),
        (eC.value = ""),
        setTimeout(() => {
          m[e_] &&
            (m[e_].messages.push({
              sender: "seller",
              text: `Thanks for your message about ${ew}!`,
            }),
            (m[e_].unread = 1),
            p(),
            y(),
            eG(e_, `Seller ${e_}`, ew));
        }, 1e3));
    }),
    eP?.addEventListener("click", () => {
      let e = parseFloat(e3.value);
      if (!e || e <= 0) return alert("Enter a valid target price");
      (g.push({ productId: eH.id, targetPrice: e }),
        u(),
        e1.classList.add("hidden"),
        eO(`Alert set for ${eH.name} below ₦${e.toLocaleString()}`));
    }),
    $?.addEventListener("input", eA),
    L?.addEventListener("input", eA),
    B?.addEventListener("change", eA),
    b?.addEventListener("change", eA),
    I?.addEventListener("change", eA),
    x?.addEventListener("change", eA),
    P?.addEventListener("click", eW),
    H?.addEventListener("click", eW),
    w?.addEventListener("click", e5),
    _?.addEventListener("click", e5),
    D?.addEventListener("click", () => {
      if (0 === d.length) return alert("Your cart is empty");
      let e = d.reduce((e, t) => e + t.price * t.quantity, 0);
      if (r < e) {
        (alert(`Insufficient balance. Need ₦${e.toLocaleString()}.`),
          et.classList.remove("hidden"));
        return;
      }
      er.classList.remove("hidden");
    }),
    eo?.addEventListener("click", () => er.classList.add("hidden")),
    ec?.addEventListener("click", () => {
      (er.classList.add("hidden"), eg.classList.remove("hidden"));
    }),
    em?.addEventListener("click", () => {
      (er.classList.add("hidden"), eU("pickup"));
    }),
    ep?.addEventListener("click", () => eg.classList.add("hidden")),
    eu?.addEventListener("click", () => eg.classList.add("hidden")),
    ey?.addEventListener("submit", (e) => {
      e.preventDefault();
      let t = document.getElementById("deliveryName").value,
        s = document.getElementById("deliveryPhone").value,
        a = document.getElementById("deliveryAddress").value;
      if (!t || !s || !a) return alert("All fields required");
      (eg.classList.add("hidden"),
        eU("delivery", { name: t, phone: s, address: a }));
    }),
    eh?.addEventListener("click", () => ev.classList.add("hidden")),
    ef?.addEventListener("click", () => ev.classList.add("hidden")),
    N?.addEventListener("click", function e() {
      (A.classList.add("mobile-open"),
        q.classList.remove("hidden"),
        (document.body.style.overflow = "hidden"));
    }),
    O?.addEventListener("click", eF),
    q?.addEventListener("click", eF),
    W.forEach((e) =>
      e.addEventListener("click", (t) => {
        t.preventDefault();
        let s = e.dataset.page;
        (eR(s), history.pushState(null, null, `#${s}`));
      }),
    ),
    window.addEventListener("hashchange", () => {
      let e = window.location.hash.slice(1) || "marketplace";
      eR(e);
    }),
    z?.addEventListener("click", () => R.classList.remove("hidden")),
    G?.addEventListener("click", () => R.classList.add("hidden")),
    V?.addEventListener("click", (e) => {
      (e.preventDefault(), U.classList.remove("hidden"));
    }),
    Y?.addEventListener("click", () => U.classList.add("hidden")),
    J?.addEventListener("click", () => {
      ((J.innerHTML =
        '<i class="fas fa-spinner fa-spin mr-2"></i> Logging out...'),
        (J.disabled = !0),
        setTimeout(() => (window.location.href = "index.html"), 2e3));
    }),
    X?.addEventListener("click", eY),
    Z?.addEventListener("click", eY),
    ee?.addEventListener("click", eY),
    Q?.addEventListener("click", () => K.classList.add("hidden")),
    es?.addEventListener("click", () => et.classList.remove("hidden")),
    ea?.addEventListener("click", () => et.classList.add("hidden")),
    en?.addEventListener("click", () => et.classList.add("hidden")),
    ei?.addEventListener("submit", (e) => {
      e.preventDefault();
      let t = parseFloat(ed.value);
      t > 0 &&
        ((r += t),
        ej(),
        et.classList.add("hidden"),
        eO(`₦${t.toLocaleString()} added`));
    }),
    el?.addEventListener("click", () => eO("Wallet balance is up to date.")),
    eI?.addEventListener("click", () => eb.classList.add("hidden")),
    eT?.addEventListener("click", () => eM.classList.add("hidden")),
    e2?.addEventListener("click", () => e1.classList.add("hidden")),
    document.addEventListener("keydown", (e) => {
      "Escape" === e.key &&
        ([R, U, K, et, S, er, eg, ev, eb, eM, e1].forEach((e) => {
          e &&
            !e.classList.contains("hidden") &&
            (e.classList.add("hidden"), e === S && _.classList.add("hidden"));
        }),
        (document.body.style.overflow = ""));
    }),
    eR("marketplace", !0),
    e6(),
    y());
})();
