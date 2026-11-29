/* CG Pixels navbar — one file, one tag: <cg-navbar></cg-navbar>
   Styles live in a Shadow DOM, so page CSS can't break it and it can't break the page. */
(function () {
  if (customElements.get("cg-navbar")) return;

  var LINKS = [
    ["Home", "/index.html"],
    ["Gallery", "/gallery.html"],
    ["About", "/about.html"],
    ["Pricing", "/services.html"],
    ["Contact", "/contact.html"]
  ];
  var MORE = [
    ["CG Studios", "/cgstudios.html"],
    ["CG Champ", "/cgbaby-nomination.html"],
    ["Contest Login", "/cgbaby-voting.html"]
  ];

  var CSS = `
  *{margin:0;padding:0;box-sizing:border-box}
  :host{display:block;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif}
  a,button{font-family:inherit;text-decoration:none;color:inherit}
  ul{list-style:none}
  .nav{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(0,0,0,.72);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);border-bottom:1px solid rgba(255,255,255,.06);transition:background .3s,border-color .3s,box-shadow .3s}
  .nav.scrolled{background:rgba(0,0,0,.94);border-color:rgba(255,140,0,.18);box-shadow:0 6px 30px rgba(0,0,0,.5)}
  .inner{max-width:1400px;margin:0 auto;padding:0 2rem;height:72px;display:flex;align-items:center}
  .logo{font-size:1.3rem;font-weight:800;letter-spacing:.1em;background:linear-gradient(135deg,#ff8c00,#ffa500);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-right:3rem;white-space:nowrap}
  .panel{flex:1;display:flex;align-items:center;justify-content:space-between;gap:2rem}
  .links{display:flex;align-items:center;gap:.25rem}
  .links>li{position:relative}
  .link,.morebtn{display:flex;align-items:center;gap:.35rem;padding:.55rem .9rem;border:0;background:none;cursor:pointer;color:rgba(255,255,255,.78);font-size:.92rem;font-weight:500;letter-spacing:.02em;border-radius:8px;transition:color .25s,background .25s;position:relative}
  .link:hover,.morebtn:hover,.more:hover>.morebtn,.more.open>.morebtn{color:#fff;background:rgba(255,255,255,.06)}
  .link.active{color:#ff8c00}
  .link.active::after{content:"";position:absolute;left:.9rem;right:.9rem;bottom:2px;height:2px;border-radius:2px;background:#ff8c00}
  .morebtn svg{width:12px;height:12px;transition:transform .25s}
  .more:hover .morebtn svg,.more.open .morebtn svg{transform:rotate(180deg)}
  .drop{position:absolute;top:calc(100% + 10px);left:0;min-width:200px;padding:.5rem;background:rgba(12,12,12,.98);border:1px solid rgba(255,140,0,.2);border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.6);opacity:0;visibility:hidden;transform:translateY(6px);transition:all .25s}
  .drop::before{content:"";position:absolute;top:-12px;left:0;right:0;height:12px}
  .more:hover .drop,.more:focus-within .drop,.more.open .drop{opacity:1;visibility:visible;transform:none}
  .drop a{display:block;padding:.65rem .9rem;border-radius:9px;color:rgba(255,255,255,.8);font-size:.9rem;transition:all .2s}
  .drop a:hover,.drop a.active{background:rgba(255,140,0,.12);color:#ff8c00}
  .actions{display:flex;align-items:center;gap:.75rem}
  .vault,.book{display:inline-flex;align-items:center;gap:.5rem;padding:.65rem 1.3rem;border-radius:50px;font-size:.88rem;font-weight:600;white-space:nowrap;transition:all .3s}
  .vault{color:#fff;border:1px solid rgba(255,140,0,.55);background:rgba(255,140,0,.06)}
  .vault svg{width:15px;height:15px;fill:#ff8c00}
  .vault:hover,.vault.active{background:rgba(255,140,0,.18);border-color:#ff8c00;box-shadow:0 0 24px rgba(255,140,0,.25)}
  .book{color:#000;background:linear-gradient(135deg,#ff8c00,#ffa500);box-shadow:0 6px 22px rgba(255,140,0,.3)}
  .book:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(255,140,0,.5)}
  .burger{display:none;margin-left:auto;width:44px;height:44px;border:0;background:none;cursor:pointer;position:relative}
  .burger span{position:absolute;left:11px;right:11px;height:2px;background:#fff;border-radius:2px;transition:all .3s}
  .burger span:nth-child(1){top:15px}.burger span:nth-child(2){top:21px}.burger span:nth-child(3){top:27px}
  .burger.open span:nth-child(1){top:21px;transform:rotate(45deg)}
  .burger.open span:nth-child(2){opacity:0}
  .burger.open span:nth-child(3){top:21px;transform:rotate(-45deg)}
  @media (max-width:960px){
    .inner{padding:0 1.25rem;height:64px}
    .logo{margin-right:0}
    .burger{display:block}
    .panel{position:fixed;top:64px;left:0;right:0;max-height:calc(100vh - 64px);max-height:calc(100dvh - 64px);overflow-y:auto;flex-direction:column;align-items:stretch;gap:1.25rem;padding:1.25rem 1.25rem 1.75rem;background:rgba(0,0,0,.98);border-bottom:1px solid rgba(255,140,0,.2);opacity:0;visibility:hidden;transform:translateY(-12px);transition:all .3s}
    .panel.open{opacity:1;visibility:visible;transform:none}
    .links{flex-direction:column;align-items:stretch;gap:0}
    .link,.morebtn{padding:.95rem .5rem;font-size:1.05rem;border-radius:0;border-bottom:1px solid rgba(255,255,255,.07);width:100%}
    .link.active::after{display:none}
    .morebtn{pointer-events:none;color:rgba(255,255,255,.4);font-size:.75rem;text-transform:uppercase;letter-spacing:.15em;border:0;padding-bottom:.4rem}
    .morebtn svg{display:none}
    .drop,.more:hover .drop{position:static;opacity:1;visibility:visible;transform:none;background:none;border:0;box-shadow:none;padding:0;min-width:0}
    .drop::before{display:none}
    .drop a{padding:.95rem .5rem;font-size:1.05rem;border-radius:0;border-bottom:1px solid rgba(255,255,255,.07)}
    .actions{flex-direction:column;align-items:stretch}
    .vault,.book{justify-content:center;padding:.95rem 1.3rem;font-size:1rem}
  }`;

  class CGNavbar extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var path = location.pathname.replace(/\/$/, "") || "/index.html";
      var on = function (h) { return h === path ? " active" : ""; };
      var root = this.attachShadow({ mode: "open" });

      root.innerHTML =
        "<style>" + CSS + "</style>" +
        '<header class="nav"><div class="inner">' +
        '<a class="logo" href="/index.html">CG PIXELS</a>' +
        '<button class="burger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
        '<div class="panel"><ul class="links">' +
        LINKS.map(function (l) { return '<li><a class="link' + on(l[1]) + '" href="' + l[1] + '">' + l[0] + "</a></li>"; }).join("") +
        '<li class="more"><button class="morebtn" aria-expanded="false" aria-haspopup="true">More ' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>' +
        '<ul class="drop">' +
        MORE.map(function (l) { return '<li><a class="' + on(l[1]).trim() + '" href="' + l[1] + '">' + l[0] + "</a></li>"; }).join("") +
        "</ul></li></ul>" +
        '<div class="actions"><a class="vault' + on("/portal.html") + '" href="/portal.html">' +
        '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/></svg>CG Vault</a>' +
        '<a class="book" href="/book.html">Book a Session</a></div>' +
        "</div></div></header>";

      var nav = root.querySelector(".nav"),
        burger = root.querySelector(".burger"),
        panel = root.querySelector(".panel"),
        more = root.querySelector(".more"),
        moreBtn = root.querySelector(".morebtn");

      function closeAll() {
        panel.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        more.classList.remove("open");
        moreBtn.setAttribute("aria-expanded", "false");
      }
      burger.addEventListener("click", function () {
        var open = panel.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open);
      });
      moreBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        moreBtn.setAttribute("aria-expanded", more.classList.toggle("open"));
      });
      root.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeAll); });
      document.addEventListener("click", function (e) {
        if (e.composedPath().indexOf(nav) === -1) closeAll();
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
      window.addEventListener("resize", function () { if (innerWidth > 960) closeAll(); });

      function onScroll() { nav.classList.toggle("scrolled", scrollY > 40); }
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }
  customElements.define("cg-navbar", CGNavbar);
})();