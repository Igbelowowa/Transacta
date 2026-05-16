!(function () {
  "use strict";
  let e = document.getElementById("homeScreen"),
    t = document.getElementById("sellerLoginPanel"),
    s = document.getElementById("buyerLoginPanel"),
    l = document.getElementById("sellerBtn"),
    i = document.getElementById("buyerBtn"),
    n = document.querySelectorAll(".cancel-login"),
    a = document.getElementById("brandName"),
    r = document.getElementById("brandTagline"),
    c = document.getElementById("brandDescription"),
    d = document.getElementById("themeToggle"),
    o = document.getElementById("shortcutsModal"),
    h = document.getElementById("closeShortcutsBtn"),
    y = null;
  function u(e) {
    let t = e.currentTarget,
      s = document.createElement("span"),
      l = Math.max(t.clientWidth, t.clientHeight),
      i = l / 2;
    ((s.style.width = s.style.height = `${l}px`),
      (s.style.left = `${e.clientX - t.offsetLeft - i}px`),
      (s.style.top = `${e.clientY - t.offsetTop - i}px`),
      s.classList.add("ripple"));
    let n = t.querySelector(".ripple");
    (n && n.remove(), t.appendChild(s));
  }
  function p() {
    (e.classList.remove("shrink-left", "shrink-right"),
      t.classList.remove("active"),
      s.classList.remove("active"),
      document.body.classList.remove("panel-open"),
      (y = null));
  }
  function L(e) {
    let t = e.querySelector(".panel-container"),
      s = e.querySelector(".create-account-link"),
      l = e.querySelector(".forgot-password-link"),
      i = e.querySelectorAll(".back-to-login");
    (s &&
      s.addEventListener("click", (e) => {
        (e.preventDefault(),
          t.classList.add("show-create"),
          t.classList.remove("show-forgot"));
      }),
      l &&
        l.addEventListener("click", (e) => {
          (e.preventDefault(),
            t.classList.add("show-forgot"),
            t.classList.remove("show-create"));
        }),
      i.forEach((e) => {
        e.addEventListener("click", () => {
          t.classList.remove("show-create", "show-forgot");
        });
      }));
  }
  function g(e, t) {
    let s = document.querySelector(e);
    if (!s) return;
    let l = s.querySelector('form button[type="submit"]');
    if (!l) return;
    let i = l.cloneNode(!0);
    (l.parentNode.replaceChild(i, l),
      i.addEventListener("click", function (e) {
        (e.preventDefault(), e.stopPropagation());
        let s = this;
        ((s.innerHTML =
          '<i class="bi bi-arrow-repeat animate-spin mr-2"></i> Signing in...'),
          (s.disabled = !0),
          setTimeout(() => {
            window.location.href = t;
          }, 3e3));
      }));
  }
  (window.addEventListener("load", () => {
    (a.classList.add("animate-brand"),
      r.classList.add("animate-tagline"),
      c.classList.add("animate-description"),
      document
        .querySelectorAll(".cta-btn")
        .forEach((e) => e.classList.add("animate-buttons")));
  }),
    a &&
      document.addEventListener("mousemove", (e) => {
        let t = (window.innerWidth / 2 - e.clientX) / 30,
          s = (window.innerHeight / 2 - e.clientY) / 30;
        a.style.transform = `perspective(500px) rotateY(${t}deg) rotateX(${s}deg)`;
      }),
    document
      .querySelectorAll("button, .cta-btn, .sidebar-item")
      .forEach((e) => {
        e.addEventListener("click", u);
      }),
    l.addEventListener("click", function s() {
      (p(),
        window.innerWidth,
        e.classList.add("shrink-left"),
        t.classList.add("active"),
        document.body.classList.add("panel-open"),
        (y = "seller"));
    }),
    i.addEventListener("click", function t() {
      (p(),
        window.innerWidth,
        e.classList.add("shrink-right"),
        s.classList.add("active"),
        document.body.classList.add("panel-open"),
        (y = "buyer"));
    }),
    n.forEach((e) => e.addEventListener("click", p)),
    document.addEventListener("keydown", (e) => {
      "Escape" === e.key && y && p();
    }),
    document.querySelectorAll(".login-panel").forEach((e) =>
      (function e(t) {
        t.querySelectorAll(".password-toggle").forEach((e) => {
          e.addEventListener("click", function () {
            let e = this.closest(".relative").querySelector("input"),
              t = this.querySelector("i");
            "password" === e.type
              ? ((e.type = "text"),
                t.classList.remove("bi-eye-slash"),
                t.classList.add("bi-eye"))
              : ((e.type = "password"),
                t.classList.remove("bi-eye"),
                t.classList.add("bi-eye-slash"));
          });
        });
      })(e),
    ),
    L(t),
    L(s),
    g(".seller-panel", "seller-dashboard.html"),
    g(".buyer-panel", "buyer-dashboard.html"),
    d?.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      let e = d.querySelector("i");
      (e && (e.classList.toggle("fa-moon"), e.classList.toggle("fa-sun")),
        localStorage.setItem(
          "theme",
          document.body.classList.contains("light-mode") ? "light" : "dark",
        ));
    }),
    document.addEventListener("keydown", (e) => {
      ("?" !== e.key ||
        e.target.matches("input, textarea") ||
        (e.preventDefault(), o.classList.remove("hidden")),
        "/" !== e.key ||
          e.target.matches("input, textarea") ||
          (e.preventDefault(),
          document
            .querySelector('input[type="text"], input[type="email"]')
            ?.focus()),
        e.ctrlKey && "t" === e.key && (e.preventDefault(), d?.click()));
    }),
    h?.addEventListener("click", () => {
      o.classList.add("hidden");
    }),
    o?.addEventListener("click", (e) => {
      e.target === o && o.classList.add("hidden");
    }),
    window.addEventListener("resize", () => {
      y &&
        window.innerWidth >= 768 &&
        (e.classList.remove("shrink-left", "shrink-right"),
        "seller" === y
          ? e.classList.add("shrink-left")
          : e.classList.add("shrink-right"));
    }));
})();
