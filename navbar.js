/* CG Pixels shared navbar — edit links here once, every page updates */
(function () {
  var links = [
    ["Home", "/index.html"],
    ["Gallery", "/gallery.html"],
    ["About", "/about.html"],
    ["Pricing", "/services.html"],
    ["Contact", "/contact.html"]
  ];
  var more = [
    ["CG Studios", "/cgstudios.html"],
    ["CG Champ", "/cgbaby-nomination.html"],
    ["Contest Login", "/cgbaby-voting.html"]
  ];

  var path = location.pathname.replace(/\/$/, "") || "/index.html";
  if (path === "") path = "/index.html";
  function cls(href, base) {
    return base + (href === path ? " active" : "");
  }

  var html =
    '<header class="cgnav" id="cgnav"><div class="cgnav-inner">' +
    '<a class="cgnav-logo" href="/index.html">CG PIXELS</a>' +
    '<button class="cgnav-burger" id="cgnavBurger" aria-label="Toggle menu" aria-expanded="false" aria-controls="cgnavPanel"><span></span><span></span><span></span></button>' +
    '<div class="cgnav-panel" id="cgnavPanel" role="navigation" aria-label="Main">' +
    '<ul class="cgnav-links">' +
    links.map(function (l) {
      return '<li><a class="' + cls(l[1], "cgnav-link") + '" href="' + l[1] + '">' + l[0] + "</a></li>";
    }).join("") +
    '<li class="cgnav-more"><button class="cgnav-morebtn" aria-expanded="false" aria-haspopup="true">More ' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>' +
    '<ul class="cgnav-drop">' +
    more.map(function (l) {
      return '<li><a class="' + (l[1] === path ? "active" : "") + '" href="' + l[1] + '">' + l[0] + "</a></li>";
    }).join("") +
    "</ul></li></ul>" +
    '<div class="cgnav-actions">' +
    '<a class="' + cls("/portal.html", "cgnav-vault") + '" href="/portal.html">' +
    '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/></svg>CG Vault</a>' +
    '<a class="cgnav-book" href="/book.html">Book a Session</a>' +
    "</div></div></div></header>";

  var mount = document.getElementById("cgnav-mount");
  if (mount) mount.outerHTML = html;
  else document.body.insertAdjacentHTML("afterbegin", html);

  var nav = document.getElementById("cgnav");
  var burger = document.getElementById("cgnavBurger");
  var panel = document.getElementById("cgnavPanel");
  var moreItem = nav.querySelector(".cgnav-more");
  var moreBtn = nav.querySelector(".cgnav-morebtn");

  function closeAll() {
    panel.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    moreItem.classList.remove("open");
    moreBtn.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", function () {
    var open = panel.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });

  moreBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = moreItem.classList.toggle("open");
    moreBtn.setAttribute("aria-expanded", open);
  });

  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeAll);
  });
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 960) closeAll();
  });

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();