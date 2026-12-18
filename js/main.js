/* =========================================================
   菓匠 花暦 ― main.js
   データ(site-data.js)を読み込んで画面を組み立てます
   ========================================================= */
(() => {
  const D = window.SITE_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const yen = n => Number(n).toLocaleString("ja-JP");

  /* ---------- 店舗情報・リンクの反映 ---------- */
  const shop = D.shop;
  $$(".js-online-shop").forEach(a => { a.href = shop.onlineShopUrl; if (shop.onlineShopUrl !== "#") { a.target = "_blank"; a.rel = "noopener"; } });
  $$(".js-instagram").forEach(a => (a.href = shop.instagramUrl));
  $$(".js-instagram-id").forEach(el => (el.textContent = shop.instagramId));
  $$(".js-tel").forEach(el => (el.innerHTML = `<a href="tel:${esc(shop.tel.replace(/-/g, ""))}">${esc(shop.tel)}</a>`));

  $("#shopInfo").innerHTML = [
    ["住所", `${esc(shop.postal)}<br>${esc(shop.address)}`],
    ["営業時間", esc(shop.hours)],
    ["定休日", esc(shop.holiday)],
    ["電話", `<a href="tel:${esc(shop.tel.replace(/-/g, ""))}">${esc(shop.tel)}</a>`],
    ["アクセス", esc(shop.access)]
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");

  if (shop.mapEmbedUrl) {
    $("#shopMap").innerHTML = `<iframe src="${esc(shop.mapEmbedUrl)}" title="${esc(shop.name)}の地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
  }
  $("#footerAddr").innerHTML = `${esc(shop.postal)} ${esc(shop.address)}<br>TEL ${esc(shop.tel)}｜${esc(shop.hours)}｜定休日 ${esc(shop.holiday)}`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- 商品カード ---------- */
  const allItems = [];
  const card = item => {
    const id = allItems.push(item) - 1;
    return `<li class="fade">
      <button class="card" type="button" data-item="${id}" aria-haspopup="dialog">
        <figure class="card__img"><img src="${esc(item.image)}" width="1000" height="1000" loading="lazy" alt="${esc(item.name)}(${esc(item.type)})"></figure>
        <p class="card__type">${esc(item.type)}</p>
        <h3 class="card__name">${esc(item.name)}</h3>
        <p class="card__kana">${esc(item.kana)}</p>
        <p class="card__price">${yen(item.price)}円<small>${item.unit ? esc(item.unit) + "・" : ""}税込</small></p>
      </button>
    </li>`;
  };

  /* ---------- 季節の切り替え ---------- */
  const order = ["spring", "summer", "autumn", "winter"];
  const autoSeason = () => {
    const m = new Date().getMonth() + 1;
    return m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter";
  };
  const current = D.season === "auto" || !D.seasons[D.season] ? autoSeason() : D.season;
  const tabs = $("#seasonTabs");
  const list = $("#seasonList");
  tabs.innerHTML = order.map(k => `<button class="season-tab" type="button" role="tab" data-season="${k}" aria-selected="${k === current}" aria-label="${D.seasons[k].label}の和菓子">${D.seasons[k].label}</button>`).join("");

  const renderSeason = (key, animate) => {
    const s = D.seasons[key];
    const paint = () => {
      list.innerHTML = s.items.map(card).join("");
      $("#seasonNote").textContent = `${s.label}｜${s.note}${key === current ? "　ただいま販売中" : ""}`;
      observe(list);
      list.classList.remove("is-switching");
    };
    $$(".season-tab", tabs).forEach(b => b.setAttribute("aria-selected", b.dataset.season === key));
    if (animate) { list.classList.add("is-switching"); setTimeout(paint, 450); } else paint();
  };
  tabs.addEventListener("click", e => {
    const b = e.target.closest(".season-tab");
    if (b && b.getAttribute("aria-selected") !== "true") renderSeason(b.dataset.season, true);
  });

  $("#standardList").innerHTML = D.standards.map(card).join("");

  /* ---------- お知らせ ---------- */
  $("#newsList").innerHTML = D.news.map(n => `<li>
    <time class="news__date" datetime="${esc(n.date)}">${esc(n.date.replace(/-/g, "."))}</time>
    <span class="news__cat">${esc(n.category)}</span>
    <p class="news__title">${esc(n.title)}</p>
  </li>`).join("");

  /* ---------- Instagram(商品画像を並べる。実際の投稿写真に差し替え可) ---------- */
  const instaImgs = D.instagramImages || [D.seasons[current].items[0], D.standards[1], D.seasons[current].items[1], D.standards[0], D.seasons[current].items[2], D.standards[2]].map(i => i.image);
  $("#instaGrid").innerHTML = instaImgs.map(src => `<li><a href="${esc(shop.instagramUrl)}" target="_blank" rel="noopener" aria-label="Instagramを見る"><img src="${esc(src)}" width="600" height="600" loading="lazy" alt=""></a></li>`).join("");

  /* ---------- モーダル ---------- */
  const modal = $("#modal");
  const openModal = item => {
    $("#modalImg").src = item.image;
    $("#modalImg").alt = item.name;
    $("#modalType").textContent = item.type;
    $("#modalTitle").textContent = item.name;
    $("#modalKana").textContent = item.kana;
    $("#modalDesc").textContent = item.desc;
    $("#modalDl").innerHTML = Object.entries(item.detail || {}).filter(([, v]) => v).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    $("#modalPrice").innerHTML = `${yen(item.price)}円<small>${item.unit ? esc(item.unit) + "・" : ""}税込</small>`;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("is-locked");
  };
  const closeModal = () => { modal.close ? modal.close() : modal.removeAttribute("open"); };
  modal.addEventListener("close", () => document.body.classList.remove("is-locked"));
  document.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (c) openModal(allItems[c.dataset.item]);
  });
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  /* ---------- ヘッダー・ハンバーガー ---------- */
  const header = $("#header");
  const burger = $("#burger");
  const nav = $("#nav");
  const bar = $(".sample-bar");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.6);
    header.style.top = bar ? `${Math.max(0, bar.offsetHeight - window.scrollY)}px` : "";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $$(".nav__list li", nav).forEach((li, i) => li.style.setProperty("--i", i + 1));
  const setMenu = open => {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("is-locked", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) setMenu(false); });

  /* ---------- スクロールでフェードイン ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })
    : null;
  function observe(root = document) {
    const els = $$(".fade:not(.is-visible)", root);
    // 同じ並びの要素は少しずつ遅らせて表示
    els.forEach(el => {
      const sib = el.parentElement ? [...el.parentElement.children].filter(x => x.classList.contains("fade")) : [];
      const idx = sib.indexOf(el);
      if (sib.length > 1 && idx > 0) el.style.setProperty("--d", `${Math.min(idx, 4) * 0.14}s`);
      io ? io.observe(el) : el.classList.add("is-visible");
    });
  }
  renderSeason(current, false);
  observe();

  /* ---------- お問い合わせ(制作見本のため送信しない) ---------- */
  const form = $("#contactForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const done = $("#formDone");
    done.hidden = false;
    done.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ---------- 構造化データ(SEO) ----------
     制作見本のため出力しません。実案件では SHOW_STRUCTURED_DATA を true に。 */
  const SHOW_STRUCTURED_DATA = false;
  if (!SHOW_STRUCTURED_DATA) return;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: shop.name,
    alternateName: shop.nameEn,
    url: shop.siteUrl,
    image: shop.siteUrl.replace(/\/$/, "") + "/images/ogp.jpg",
    telephone: shop.tel,
    address: { "@type": "PostalAddress", postalCode: shop.postal.replace("〒", ""), streetAddress: shop.address, addressCountry: "JP" },
    openingHours: shop.hours,
    servesCuisine: "和菓子"
  };
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(ld);
  document.head.appendChild(s);
})();
