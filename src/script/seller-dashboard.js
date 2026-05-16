!(function () {
  "use strict";
  let e = [
      {
        id: 1,
        name: "Vintage Leather Jacket",
        description: "Classic brown leather jacket, gently used.",
        price: 25e3,
        orders: 12,
        category: "Clothing",
        stock: 5,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1124466/pexels-photo-1124466.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 2,
        name: "Minimalist Desk Lamp",
        description: "LED lamp with adjustable brightness.",
        price: 8500,
        orders: 8,
        category: "Electronics",
        stock: 2,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 3,
        name: "Handcrafted Ceramic Vase",
        description: "Beautiful handmade vase, perfect for flowers.",
        price: 12e3,
        orders: 5,
        category: "Home",
        stock: 8,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 4,
        name: "Wireless Headphones",
        description: "Noise-cancelling over-ear headphones.",
        price: 35e3,
        orders: 23,
        category: "Electronics",
        stock: 4,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 5,
        name: "Classic Aviator Sunglasses",
        description: "UV protection, stylish unisex design.",
        price: 7500,
        orders: 18,
        category: "Accessories",
        stock: 12,
        lowStockThreshold: 5,
        images: [
          "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 6,
        name: "Premium Yoga Mat",
        description: "Non-slip, eco-friendly material.",
        price: 9500,
        orders: 9,
        category: "Sports",
        stock: 6,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 7,
        name: "Stainless Steel Water Bottle",
        description: "Insulated, keeps drinks cold for 24h.",
        price: 4200,
        orders: 31,
        category: "Lifestyle",
        stock: 15,
        lowStockThreshold: 5,
        images: [
          "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 8,
        name: "Bluetooth Portable Speaker",
        description: "Waterproof, 10h battery life.",
        price: 18500,
        orders: 14,
        category: "Electronics",
        stock: 3,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1279365/pexels-photo-1279365.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 9,
        name: "Men's Running Shoes",
        description: "Lightweight, breathable mesh.",
        price: 22e3,
        orders: 27,
        category: "Footwear",
        stock: 7,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 10,
        name: "Leather Wallet",
        description: "Genuine leather, RFID blocking.",
        price: 6500,
        orders: 42,
        category: "Accessories",
        stock: 9,
        lowStockThreshold: 5,
        images: [
          "https://images.pexels.com/photos/6568889/pexels-photo-6568889.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 11,
        name: "Smart Watch Series 5",
        description: "Fitness tracking, heart rate monitor.",
        price: 95e3,
        orders: 6,
        category: "Electronics",
        stock: 2,
        lowStockThreshold: 2,
        images: [
          "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 12,
        name: "Ceramic Coffee Mug Set",
        description: "Set of 4, dishwasher safe.",
        price: 8900,
        orders: 11,
        category: "Home",
        stock: 10,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/683518/pexels-photo-683518.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 13,
        name: "Women's Summer Dress",
        description: "Floral print, lightweight fabric.",
        price: 14500,
        orders: 19,
        category: "Clothing",
        stock: 4,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 14,
        name: "Gaming Mechanical Keyboard",
        description: "RGB backlit, blue switches.",
        price: 27500,
        orders: 8,
        category: "Electronics",
        stock: 5,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 15,
        name: "Hardcover Notebook Journal",
        description: "100gsm paper, ribbon bookmark.",
        price: 3200,
        orders: 55,
        category: "Stationery",
        stock: 20,
        lowStockThreshold: 5,
        images: [
          "https://images.pexels.com/photos/733857/pexels-photo-733857.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 16,
        name: "Toyota Camry 2018 Model",
        description: "Low mileage, full service history.",
        price: 85e5,
        orders: 1,
        category: "Cars",
        stock: 1,
        lowStockThreshold: 1,
        images: [
          "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 17,
        name: "Wooden Bookshelf",
        description: "5-tier, solid oak finish.",
        price: 45e3,
        orders: 3,
        category: "Furniture",
        stock: 3,
        lowStockThreshold: 2,
        images: [
          "https://images.pexels.com/photos/276551/pexels-photo-276551.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 18,
        name: "Face Serum Vitamin C",
        description: "Brightening, anti-aging formula.",
        price: 12500,
        orders: 21,
        category: "Beauty",
        stock: 6,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 19,
        name: "Kids Educational Tablet",
        description: "Pre-loaded learning apps, parental controls.",
        price: 32e3,
        orders: 7,
        category: "Toys",
        stock: 4,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
      {
        id: 20,
        name: "Electric Kettle 1.7L",
        description: "Stainless steel, auto shut-off.",
        price: 11500,
        orders: 16,
        category: "Appliances",
        stock: 8,
        lowStockThreshold: 3,
        images: [
          "https://images.pexels.com/photos/403575/pexels-photo-403575.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      },
    ],
    t = JSON.parse(localStorage.getItem("sellerOrders")) || [
      {
        id: "#ORD-001",
        customer: "Amara B.",
        date: "Apr 10, 2026",
        total: 25e3,
        status: "Processing",
      },
      {
        id: "#ORD-002",
        customer: "Chidi O.",
        date: "Apr 9, 2026",
        total: 8500,
        status: "Shipped",
      },
      {
        id: "#ORD-003",
        customer: "Nkechi A.",
        date: "Apr 8, 2026",
        total: 12e3,
        status: "Delivered",
      },
    ],
    s = JSON.parse(localStorage.getItem("sellerMessages")) || {};
  function a() {
    localStorage.setItem("sellerMessages", JSON.stringify(s));
  }
  function o() {
    let e = Object.values(s).reduce((e, t) => e + (t.unread || 0), 0),
      t = document.getElementById("sellerUnreadBadge");
    t && ((t.textContent = e), t.classList.toggle("hidden", 0 === e));
  }
  let i = document.getElementById("productGrid"),
    l = document.getElementById("productModal"),
    d = document.getElementById("deleteModal"),
    n = document.getElementById("addProductBtn"),
    r = document.getElementById("addProductBtnMobile"),
    c = document.getElementById("importProductsBtn"),
    p = document.getElementById("importProductsBtnMobile"),
    m = document.getElementById("closeModalBtn"),
    g = document.getElementById("cancelModalBtn"),
    h = document.getElementById("addProductForm"),
    u = document.getElementById("modalTitle"),
    $ = document.getElementById("editProductId"),
    y = document.getElementById("productName"),
    v = document.getElementById("productDescription"),
    E = document.getElementById("productPrice"),
    f = document.getElementById("productStock"),
    k = document.getElementById("productCategory"),
    b = document.getElementById("lowStockThreshold"),
    B = document.getElementById("cancelDeleteBtn"),
    L = document.getElementById("confirmDeleteBtn"),
    x = null,
    w = document.getElementById("dashboardSidebar"),
    _ = document.getElementById("sidebarOverlay"),
    I = document.getElementById("mobileMenuToggle"),
    S = document.getElementById("mobileSidebarClose"),
    M = document.getElementById("mobileProfileBtn"),
    T = document.getElementById("mobileSidebarProfileBtn"),
    C = document.getElementById("profileLinkDesktop"),
    j = document.getElementById("profileModal"),
    A = document.getElementById("closeProfileModalBtn"),
    D = document.getElementById("walletBalance"),
    P = document.getElementById("withdrawBtn"),
    H = document.getElementById("refreshBalance"),
    q = document.querySelectorAll(".nav-link"),
    N = {
      products: document.getElementById("products-section"),
      orders: document.getElementById("orders-section"),
      messages: document.getElementById("messages-section"),
      analytics: document.getElementById("analytics-section"),
      payments: document.getElementById("payments-section"),
      settings: document.getElementById("settings-section"),
    },
    W = document.getElementById("supportModal"),
    F = document.getElementById("supportBtn"),
    O = document.getElementById("closeSupportModalBtn"),
    R = document.getElementById("logoutModal"),
    G = document.getElementById("logoutBtn"),
    J = document.getElementById("cancelLogoutBtn"),
    V = document.getElementById("confirmLogoutBtn"),
    K = document.getElementById("shortcutsModal"),
    U = document.getElementById("closeShortcutsBtn"),
    Y = document.getElementById("importModal"),
    X = document.getElementById("closeImportBtn"),
    Z = document.getElementById("cancelImportBtn"),
    z = document.getElementById("confirmImportBtn"),
    Q = document.getElementById("csvFileInput"),
    ee = document.getElementById("dropZone"),
    et = document.getElementById("importPreview"),
    es = [],
    ea = document.getElementById("sellerChatModal"),
    eo = document.getElementById("closeChatModalBtn"),
    ei = document.getElementById("chatBuyerName"),
    el = document.getElementById("chatMessages"),
    ed = document.getElementById("chatInput"),
    en = document.getElementById("sendChatBtn"),
    er = null,
    ec = document.getElementById("withdrawModal"),
    ep = document.getElementById("closeWithdrawModalBtn"),
    em = document.getElementById("cancelWithdrawBtn"),
    eg = document.getElementById("withdrawForm"),
    eh = document.getElementById("withdrawAmount"),
    eu = document.getElementById("availableBalance"),
    e$ = document.getElementById("withdrawConfirmationModal"),
    ey = document.getElementById("closeWithdrawConfirmationBtn"),
    ev = document.getElementById("doneWithdrawBtn"),
    eE = document.getElementById("withdrawnAmountMessage"),
    ef = document.getElementById("updatedBalanceDisplay"),
    ek = [
      document.getElementById("imageInput0"),
      document.getElementById("imageInput1"),
      document.getElementById("imageInput2"),
    ],
    eb = document.querySelectorAll(".preview-image"),
    eB = document.querySelectorAll(".image-upload-area"),
    eL = null,
    ex = null;
  function ew(e) {
    let t = e.currentTarget,
      s = document.createElement("span"),
      a = Math.max(t.clientWidth, t.clientHeight);
    ((s.style.width = s.style.height = `${a}px`),
      (s.style.left = `${e.clientX - t.offsetLeft - a / 2}px`),
      (s.style.top = `${e.clientY - t.offsetTop - a / 2}px`),
      s.classList.add("ripple"),
      t.querySelector(".ripple")?.remove(),
      t.appendChild(s));
  }
  function e_() {
    i &&
      ((i.innerHTML = Array(6)
        .fill(0)
        .map(() => '<div class="skeleton skeleton-card"></div>')
        .join("")),
      setTimeout(() => {
        if (0 === e.length) {
          i.innerHTML =
            '<div class="col-span-full text-center py-12"><i class="fas fa-box-open text-5xl text-gray-400 mb-4"></i><h3 class="text-xl font-semibold">No products yet</h3><p>Click "Add New Product" to start</p></div>';
          return;
        }
        ((i.innerHTML = ""),
          e.forEach((e) => {
            let t = document.createElement("div");
            t.className = "product-card";
            let s =
              e.stock <= e.lowStockThreshold
                ? '<span class="low-stock-badge"><i class="fas fa-exclamation-triangle"></i> Low Stock</span>'
                : "";
            ((t.innerHTML = `
          <div class="h-32 md:h-48 bg-gray-100"><img src="${e.images[0]}" alt="${e.name}" class="w-full h-full object-cover"></div>
          <div class="p-2 md:p-4">
            <div class="flex justify-between"><h3 class="font-semibold truncate">${e.name}</h3><span class="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">${e.category}</span></div>
            <div class="flex items-center gap-2 mt-1"><span class="text-sm text-gray-600">Stock: ${e.stock}</span>${s}</div>
            <div class="flex justify-between items-center mt-2"><span class="text-xl font-bold">₦${e.price.toLocaleString()}</span><span class="text-sm text-gray-500"><i class="fas fa-shopping-bag"></i> ${e.orders}</span></div>
            <div class="flex justify-end gap-2 mt-3"><button class="edit-btn text-gray-500 hover:text-amber-600" data-id="${e.id}"><i class="fas fa-edit"></i></button><button class="delete-btn text-gray-500 hover:text-red-600" data-id="${e.id}"><i class="fas fa-trash-alt"></i></button></div>
          </div>`),
              i.appendChild(t));
          }),
          document.querySelectorAll(".edit-btn").forEach((t) =>
            t.addEventListener("click", () =>
              (function t(s) {
                let a = e.find((e) => e.id === s);
                a &&
                  (($.value = s),
                  (u.textContent = "Edit Product"),
                  (y.value = a.name),
                  (v.value = a.description),
                  (E.value = a.price),
                  (k.value = a.category),
                  (f.value = a.stock),
                  (b.value = a.lowStockThreshold),
                  l.classList.remove("hidden"));
              })(parseInt(t.dataset.id)),
            ),
          ),
          document.querySelectorAll(".delete-btn").forEach((e) =>
            e.addEventListener("click", () => {
              var t;
              return (
                (t = parseInt(e.dataset.id)),
                void ((x = t), d.classList.remove("hidden"))
              );
            }),
          ));
      }, 600));
  }
  function eI() {
    d.classList.add("hidden");
  }
  function e3() {
    let e = document.getElementById("ordersTableBody");
    e &&
      ((e.innerHTML = t
        .map(
          (e) => `
      <tr>
        <td class="px-6 py-4"><input type="checkbox" class="order-checkbox" value="${e.id}"></td>
        <td class="px-6 py-4">${e.id}</td>
        <td class="px-6 py-4">${e.customer}</td>
        <td class="px-6 py-4">${e.date}</td>
        <td class="px-6 py-4">₦${e.total.toLocaleString()}</td>
        <td class="px-6 py-4"><span class="px-2 py-1 rounded-full text-xs font-medium ${"Delivered" === e.status ? "bg-green-100 text-green-800" : "Shipped" === e.status ? "bg-blue-100 text-blue-800" : "bg-yellow-100 text-yellow-800"}">${e.status}</span></td>
        <td class="px-6 py-4"><button class="message-buyer-btn text-amber-600 text-sm" data-id="${e.id}" data-customer="${e.customer}"><i class="fas fa-comment"></i></button></td>
      </tr>
    `,
        )
        .join("")),
      document
        .getElementById("selectAllOrders")
        ?.addEventListener("change", (e) => {
          document
            .querySelectorAll(".order-checkbox")
            .forEach((t) => (t.checked = e.target.checked));
        }));
  }
  function e1(e, t) {
    ((er = e),
      (ei.textContent = `Chat with ${t}`),
      s[e] || (s[e] = { messages: [], unread: 0 }));
    let i = s[e];
    ((i.unread = 0),
      a(),
      o(),
      (el.innerHTML = i.messages
        .map(
          (e) =>
            `<div class="chat-message ${e.sender}"><div class="chat-bubble">${e.text}</div></div>`,
        )
        .join("")),
      ea.classList.remove("hidden"));
  }
  function eS() {
    let t = document.getElementById("salesChart"),
      s = document.getElementById("barChart");
    if (
      (eL && eL.destroy(),
      ex && ex.destroy(),
      t &&
        (eL = new Chart(t.getContext("2d"), {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              {
                label: "Sales",
                data: [18e4, 22e4, 195e3, 26e4, 31e4, 38e4],
                borderColor: "#d97706",
                tension: 0.3,
              },
            ],
          },
          options: { responsive: !0, maintainAspectRatio: !1 },
        })),
      s)
    ) {
      let a = e.sort((e, t) => t.orders - e.orders).slice(0, 5);
      ex = new Chart(s.getContext("2d"), {
        type: "bar",
        data: {
          labels: a.map((e) => e.name),
          datasets: [
            {
              label: "Orders",
              data: a.map((e) => e.orders),
              backgroundColor: "#d97706",
            },
          ],
        },
        options: { responsive: !0, maintainAspectRatio: !1 },
      });
    }
  }
  function e0() {
    (Y.classList.remove("hidden"), (es = []), (et.innerHTML = ""));
  }
  function e4() {
    Y.classList.add("hidden");
  }
  function e2(e, a = !1) {
    let i = document.querySelector(".page-section.active");
    (a || !i || i.id !== `${e}-section`) &&
      (Object.values(N).forEach((e) => e?.classList.remove("active")),
      N[e]?.classList.add("active"),
      q.forEach((t) => {
        (t.classList.remove("active"),
          t.dataset.page === e && t.classList.add("active"));
      }),
      "products" === e && e_(),
      "orders" === e && e3(),
      "messages" === e &&
        (function e() {
          let a = document.getElementById("sellerMessagesList");
          if (!a) return;
          let i = [...new Set(t.map((e) => e.customer))].map((e) => ({
            id: e,
            name: e,
          }));
          ((a.innerHTML = i
            .map((e) => {
              let t = s[e.id] || { messages: [], unread: 0 },
                a = t.messages.length
                  ? t.messages[t.messages.length - 1].text
                  : "No messages";
              return `<div class="message-item ${t.unread ? "unread" : ""}" data-buyer-id="${e.id}" data-buyer-name="${e.name}"><div class="message-avatar">${e.name.charAt(0)}</div><div class="message-content"><div class="message-sender">${e.name}</div><div class="message-preview">${a}</div></div><div class="message-time">${t.unread ? "●" : ""}</div></div>`;
            })
            .join("")),
            document
              .querySelectorAll(".message-item")
              .forEach((e) =>
                e.addEventListener("click", () =>
                  e1(e.dataset.buyerId, e.dataset.buyerName),
                ),
              ),
            o());
        })(),
      "analytics" === e && setTimeout(eS, 50),
      window.innerWidth < 1024 && e6());
  }
  function e6() {
    (w.classList.remove("mobile-open"), _.classList.add("hidden"));
  }
  function eM(e) {
    (e?.preventDefault(), j.classList.remove("hidden"));
  }
  (document
    .querySelectorAll("button, .sidebar-item")
    .forEach((e) => e.addEventListener("click", ew)),
    L.addEventListener("click", () => {
      (x && ((e = e.filter((e) => e.id !== x)), e_()), eI());
    }),
    h.addEventListener("submit", (t) => {
      t.preventDefault();
      let s = {
        id: $.value ? parseInt($.value) : Date.now(),
        name: y.value,
        description: v.value,
        price: parseFloat(E.value),
        category: k.value,
        stock: parseInt(f.value) || 0,
        lowStockThreshold: parseInt(b.value) || 3,
        orders: ($.value && e.find((e) => e.id == $.value)?.orders) || 0,
        images: [
          "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300",
        ],
      };
      if (
        (eb.forEach((e, t) => {
          e.classList.contains("hidden") || (s.images[t] = e.src);
        }),
        $.value)
      ) {
        let a = e.findIndex((e) => e.id == $.value);
        -1 !== a && (e[a] = s);
      } else e.unshift(s);
      (e_(), l.classList.add("hidden"));
    }),
    en.addEventListener("click", () => {
      let e = ed.value.trim();
      e &&
        er &&
        (s[er] || (s[er] = { messages: [], unread: 0 }),
        s[er].messages.push({ sender: "seller", text: e }),
        a(),
        e1(er, `Buyer ${er}`),
        (ed.value = ""));
    }),
    ee?.addEventListener("click", () => Q.click()),
    Q?.addEventListener("change", function e(t) {
      let s = t.target.files[0];
      if (!s) return;
      let a = new FileReader();
      ((a.onload = (e) => {
        let t = e.target.result
          .split("\n")
          .slice(1)
          .filter((e) => e.trim());
        ((es = t.map((e) => {
          let [t, s, a, o, i] = e.split(",").map((e) => e.trim());
          return {
            name: t,
            price: parseFloat(s),
            category: a,
            stock: parseInt(o) || 10,
            description: i,
            lowStockThreshold: 3,
          };
        })),
          (et.innerHTML = `<p>${es.length} products ready to import.</p>`));
      }),
        a.readAsText(s));
    }),
    z?.addEventListener("click", () => {
      (es.forEach((t) => {
        e.unshift({
          ...t,
          id: Date.now() + Math.random(),
          orders: 0,
          images: [
            "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300",
          ],
        });
      }),
        e_(),
        e4());
    }),
    q.forEach((e) =>
      e.addEventListener("click", (t) => {
        (t.preventDefault(),
          e2(e.dataset.page),
          history.pushState(null, null, `#${e.dataset.page}`));
      }),
    ),
    window.addEventListener("hashchange", () => {
      let e = window.location.hash.slice(1) || "products";
      e2(e);
    }),
    n?.addEventListener("click", () => {
      (l.classList.remove("hidden"),
        (u.textContent = "Add New Product"),
        ($.value = ""));
    }),
    r?.addEventListener("click", () => {
      (l.classList.remove("hidden"), (u.textContent = "Add New Product"));
    }),
    c?.addEventListener("click", e0),
    p?.addEventListener("click", e0),
    X?.addEventListener("click", e4),
    Z?.addEventListener("click", e4),
    m?.addEventListener("click", () => l.classList.add("hidden")),
    g?.addEventListener("click", () => l.classList.add("hidden")),
    B?.addEventListener("click", eI),
    F?.addEventListener("click", () => W.classList.remove("hidden")),
    O?.addEventListener("click", () => W.classList.add("hidden")),
    C?.addEventListener("click", eM),
    M?.addEventListener("click", eM),
    T?.addEventListener("click", eM),
    A?.addEventListener("click", () => j.classList.add("hidden")),
    G?.addEventListener("click", (e) => {
      (e.preventDefault(), R.classList.remove("hidden"));
    }),
    J?.addEventListener("click", () => R.classList.add("hidden")),
    V?.addEventListener("click", () => {
      ((V.innerHTML =
        '<i class="fas fa-spinner fa-spin mr-2"></i> Logging out...'),
        (V.disabled = !0),
        setTimeout(() => (window.location.href = "index.html"), 2e3));
    }),
    P?.addEventListener("click", () => {
      let e = D.textContent.replace(/[₦,]/g, "");
      ((eu.textContent = `₦${parseFloat(e).toLocaleString()}`),
        ec.classList.remove("hidden"),
        (document.body.style.overflow = "hidden"));
    }),
    ep?.addEventListener("click", () => {
      (ec.classList.add("hidden"), (document.body.style.overflow = ""));
    }),
    em?.addEventListener("click", () => {
      (ec.classList.add("hidden"), (document.body.style.overflow = ""));
    }),
    eg?.addEventListener("submit", (e) => {
      e.preventDefault();
      let t = parseFloat(eh.value),
        s = parseFloat(D.textContent.replace(/[₦,]/g, ""));
      if (t < 1e3) {
        alert("Minimum withdrawal is ₦1,000");
        return;
      }
      if (t > s) {
        alert("Insufficient balance");
        return;
      }
      let a = s - t;
      ((D.textContent = `₦${a.toLocaleString()}`),
        ec.classList.add("hidden"),
        (eE.textContent = `₦${t.toLocaleString()}`),
        (ef.textContent = `₦${a.toLocaleString()}`),
        e$.classList.remove("hidden"),
        (document.body.style.overflow = "hidden"));
    }),
    ey?.addEventListener("click", () => {
      (e$.classList.add("hidden"), (document.body.style.overflow = ""));
    }),
    ev?.addEventListener("click", () => {
      (e$.classList.add("hidden"), (document.body.style.overflow = ""));
    }),
    [ec, e$].forEach((e) =>
      e?.addEventListener("click", (t) => {
        t.target === e &&
          (e.classList.add("hidden"), (document.body.style.overflow = ""));
      }),
    ),
    H?.addEventListener(
      "click",
      () => (D.textContent = `₦${Math.floor(5e5 * Math.random()) + 1e5}`),
    ),
    document.addEventListener("click", (e) => {
      if (
        e.target.closest("#applyBulkStatusBtn") ||
        e.target.closest("#applyBulkStatusBtnMobile")
      ) {
        let s =
          document.getElementById("bulkStatusSelect") ||
          document.getElementById("bulkStatusSelectMobile");
        s.value &&
          (function e(s) {
            let a = [
              ...document.querySelectorAll(".order-checkbox:checked"),
            ].map((e) => e.value);
            ((t = t.map((e) => (a.includes(e.id) ? { ...e, status: s } : e))),
              localStorage.setItem("sellerOrders", JSON.stringify(t)),
              e3());
          })(s.value);
      }
      if (e.target.closest(".message-buyer-btn")) {
        let a = e.target.closest(".message-buyer-btn");
        e1(a.dataset.customer, a.dataset.customer);
      }
    }),
    eo?.addEventListener("click", () => ea.classList.add("hidden")),
    U?.addEventListener("click", () => K.classList.add("hidden")),
    document.addEventListener("keydown", (e) => {
      ("?" !== e.key ||
        e.target.matches("input,textarea") ||
        (e.preventDefault(), K.classList.remove("hidden")),
        "Escape" === e.key &&
          ([l, d, W, R, j, K, Y, ea, ec, e$].forEach((e) =>
            e?.classList.add("hidden"),
          ),
          (document.body.style.overflow = "")));
    }),
    I?.addEventListener("click", function e() {
      (w.classList.add("mobile-open"), _.classList.remove("hidden"));
    }),
    S?.addEventListener("click", e6),
    _?.addEventListener("click", e6),
    e2("products", !0),
    eB.forEach((e, t) => {
      (e.addEventListener("click", () => ek[t].click()),
        ek[t].addEventListener("change", (t) => {
          let s = t.target.files[0];
          if (s) {
            let a = new FileReader();
            ((a.onload = (t) => {
              ((e.querySelector(".preview-image").src = t.target.result),
                e.querySelector(".preview-image").classList.remove("hidden"));
            }),
              a.readAsDataURL(s));
          }
        }));
    }));
})();
