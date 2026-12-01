/* Quiosque do Coração — interações */
(() => {
  "use strict";

  const { STORE, MENU, SIZES, EXTRAS, CATEGORIES } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Tigela ilustrada (SVG gerado) — cores vêm de MENU[].broth/garnish
     ------------------------------------------------------------------ */
  let uid = 0;
  function rand(seed) {
    let s = 0;
    for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function bowlSVG(item, { garnishCount = 26 } = {}) {
    const id = `b${uid++}`;
    const [b1, b2] = item.broth;
    const [g1, g2] = item.garnish;
    const r = rand(item.id);
    let bits = "";
    for (let i = 0; i < garnishCount; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 0.82;
      const x = 200 + Math.cos(a) * 150 * d;
      const y = 122 + Math.sin(a) * 30 * d;
      const color = i % 3 === 0 ? g2 : g1;
      if (i % 4 === 0) {
        const rot = Math.round(r() * 180);
        bits += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="2.6" fill="${color}" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})" opacity=".9"/>`;
      } else {
        const rr = (2 + r() * 4).toFixed(1);
        bits += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rr}" ry="${(rr * 0.6).toFixed(1)}" fill="${color}" opacity=".92"/>`;
      }
    }
    // gotas de azeite
    for (let i = 0; i < 5; i++) {
      const x = 130 + r() * 140, y = 110 + r() * 24;
      bits += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(3 + r() * 5).toFixed(1)}" ry="2" fill="#fff" opacity=".18"/>`;
    }
    return `
<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}">
  <defs>
    <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1a1613"/><stop offset=".45" stop-color="#3a322c"/>
      <stop offset=".7" stop-color="#2a2420"/><stop offset="1" stop-color="#0f0d0b"/>
    </linearGradient>
    <radialGradient id="${id}b" cx=".45" cy=".4" r=".7">
      <stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/>
    </radialGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a4e45"/><stop offset="1" stop-color="#211c18"/>
    </linearGradient>
    <radialGradient id="${id}s" cx=".35" cy=".3" r=".5">
      <stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <path d="M20 120 C 24 220, 110 286, 200 288 C 290 286, 376 220, 380 120 Z" fill="url(#${id}c)"/>
  <path d="M150 284 Q200 300 250 284 L246 292 Q200 304 154 292 Z" fill="#0c0a09"/>
  <ellipse cx="200" cy="120" rx="180" ry="44" fill="url(#${id}r)"/>
  <ellipse cx="200" cy="123" rx="164" ry="36" fill="url(#${id}b)"/>
  <ellipse cx="200" cy="123" rx="164" ry="36" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="4"/>
  ${bits}
  <ellipse cx="160" cy="112" rx="70" ry="12" fill="url(#${id}s)"/>
  <path d="M40 150 C 60 210, 110 250, 160 262" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8" stroke-linecap="round"/>
</svg>`;
  }

  /* ------------------------------------------------------------------
     Conteúdo estático vindo de STORE
     ------------------------------------------------------------------ */
  $("#year").textContent = new Date().getFullYear();
  $$("[data-eta]").forEach((el) => (el.textContent = STORE.etaMinutes));
  $("#freeFrom").textContent = brl(STORE.freeDeliveryFrom);
  $("#fee").textContent = brl(STORE.deliveryFee);
  $("#payments").textContent = STORE.payment.join(", ");
  $("#igLink").href = STORE.instagram;
  $("#hours").innerHTML = STORE.hours.map((h) => `<li><span>${h.days}</span><span>${h.time}</span></li>`).join("");
  $("#payment").innerHTML = STORE.payment.map((p) => `<option>${p}</option>`).join("");

  /* Hero + destaque */
  const hero = MENU.find((m) => m.id === "verde") || MENU[0];
  const featured = MENU.find((m) => m.id === "mandioca") || MENU[0];
  $("#heroBowl").innerHTML = bowlSVG(hero, { garnishCount: 40 });
  $("#featureBowl").innerHTML = bowlSVG(featured, { garnishCount: 40 });

  const steam = $("#steam");
  for (let i = 0; i < 9; i++) {
    const s = document.createElement("span");
    s.style.left = `${10 + i * 10}%`;
    s.style.animationDelay = `${(i * 0.47) % 4.2}s`;
    s.style.setProperty("--drift", `${(i % 2 ? 1 : -1) * (10 + (i * 7) % 24)}px`);
    steam.appendChild(s);
  }

  /* ------------------------------------------------------------------
     Cardápio
     ------------------------------------------------------------------ */
  const grid = $("#grid");
  grid.innerHTML = MENU.map(
    (m) => `
    <button class="card reveal" data-id="${m.id}" data-cat="${m.cat}" aria-label="${m.name}, a partir de ${brl(m.price)}">
      ${m.tag ? `<span class="card__tag">${m.tag}</span>` : ""}
      <div class="card__media">${bowlSVG(m)}</div>
      <h3 class="card__name">${m.name}</h3>
      <p class="card__desc">${m.desc}</p>
      <div class="card__foot">
        <span class="card__price"><small>a partir de</small> ${brl(m.price)}</span>
        <span class="card__add" aria-hidden="true">+</span>
      </div>
    </button>`
  ).join("");

  const chips = $("#chips");
  chips.innerHTML = CATEGORIES.map(
    (c, i) => `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${i === 0}">${c.label}</button>`
  ).join("");
  chips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    $$(".chip", chips).forEach((c) => c.setAttribute("aria-selected", c === chip));
    const cat = chip.dataset.cat;
    $$(".card", grid).forEach((card) => {
      const show = cat === "all" || card.dataset.cat === cat;
      card.classList.toggle("is-hidden", !show);
      if (show) card.classList.add("is-in");
    });
  });
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openSheet(card.dataset.id);
  });

  /* ------------------------------------------------------------------
     Sheet de produto
     ------------------------------------------------------------------ */
  const overlay = $("#overlay");
  const sheet = $("#sheet");
  const drawer = $("#drawer");
  let current = null;
  let lastFocus = null;

  function showLayer(el) {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    el.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => (el.querySelector("[data-close]") || el).focus(), 50);
  }
  function closeLayers() {
    overlay.hidden = true;
    sheet.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  overlay.addEventListener("click", closeLayers);
  $$("[data-close]").forEach((b) => b.addEventListener("click", closeLayers));
  document.addEventListener("keydown", (e) => e.key === "Escape" && !overlay.hidden && closeLayers());

  function openSheet(id) {
    const item = MENU.find((m) => m.id === id);
    current = { item, size: SIZES[0].id, extras: new Set(), qty: 1 };
    $("#sheetMedia").innerHTML = bowlSVG(item, { garnishCount: 34 });
    $("#sheetTitle").textContent = item.name;
    $("#sheetDesc").textContent = item.desc;
    $("#note").value = "";
    $("#sizes").innerHTML = SIZES.map(
      (s, i) => `<button type="button" data-size="${s.id}" aria-pressed="${i === 0}">${s.label}<small>${s.note} · ${brl(item.price + s.add)}</small></button>`
    ).join("");
    $("#extras").innerHTML = EXTRAS.map(
      (x) => `<label class="extra"><input type="checkbox" value="${x.id}" /><span>${x.label}</span><span class="price">${x.price ? "+ " + brl(x.price) : "Grátis"}</span></label>`
    ).join("");
    updateSheet();
    showLayer(sheet);
  }
  $("#sizes").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    current.size = b.dataset.size;
    $$("#sizes button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    updateSheet();
  });
  $("#extras").addEventListener("change", (e) => {
    e.target.checked ? current.extras.add(e.target.value) : current.extras.delete(e.target.value);
    updateSheet();
  });
  $("#qtyMinus").addEventListener("click", () => { current.qty = Math.max(1, current.qty - 1); updateSheet(); });
  $("#qtyPlus").addEventListener("click", () => { current.qty = Math.min(20, current.qty + 1); updateSheet(); });

  function unitPrice(itemId, sizeId, extras) {
    const item = MENU.find((m) => m.id === itemId);
    const size = SIZES.find((s) => s.id === sizeId);
    const ex = [...extras].reduce((t, id) => t + (EXTRAS.find((x) => x.id === id)?.price || 0), 0);
    return item.price + size.add + ex;
  }
  function updateSheet() {
    $("#qty").textContent = current.qty;
    $("#sheetTotal").textContent = brl(unitPrice(current.item.id, current.size, current.extras) * current.qty);
  }

  $("#addBtn").addEventListener("click", () => {
    bag.push({
      id: current.item.id,
      size: current.size,
      extras: [...current.extras],
      note: $("#note").value.trim(),
      qty: current.qty,
    });
    saveBag();
    closeLayers();
    toast(`${current.item.name} adicionado à sacola`);
    const btn = $("#bagBtn");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  });

  /* ------------------------------------------------------------------
     Sacola
     ------------------------------------------------------------------ */
  const KEY = "qdc-bag-v1";
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch { bag = []; }
  bag = bag.filter((l) => MENU.some((m) => m.id === l.id) && SIZES.some((s) => s.id === l.size));

  function saveBag() {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {}
    renderBag();
  }
  function totals() {
    const sub = bag.reduce((t, l) => t + unitPrice(l.id, l.size, l.extras) * l.qty, 0);
    const fee = sub >= STORE.freeDeliveryFrom || sub === 0 ? 0 : STORE.deliveryFee;
    return { sub, fee, total: sub + fee };
  }
  function renderBag() {
    const count = bag.reduce((t, l) => t + l.qty, 0);
    const badge = $("#bagCount");
    badge.hidden = count === 0;
    badge.textContent = count;

    const list = $("#bagList");
    const form = $("#checkout");
    if (!bag.length) {
      list.innerHTML = `<div class="empty"><div class="empty__icon">🍲</div><p>Sua sacola está vazia.<br/>Que tal um caldo quentinho?</p><a href="#cardapio" class="btn btn--primary" data-go>Ver cardápio</a></div>`;
      form.hidden = true;
      return;
    }
    list.innerHTML = bag.map((l, i) => {
      const item = MENU.find((m) => m.id === l.id);
      const size = SIZES.find((s) => s.id === l.size);
      const ex = l.extras.map((id) => EXTRAS.find((x) => x.id === id)?.label).filter(Boolean);
      return `<div class="line">
        <div class="line__media">${bowlSVG(item, { garnishCount: 14 })}</div>
        <div>
          <div class="line__name">${l.qty}× ${item.name}</div>
          <div class="line__meta">${size.label}${ex.length ? " · " + ex.join(", ") : ""}${l.note ? " · “" + escapeHTML(l.note) + "”" : ""}</div>
        </div>
        <div class="line__right">
          <div class="line__price">${brl(unitPrice(l.id, l.size, l.extras) * l.qty)}</div>
          <button class="line__remove" data-remove="${i}">Remover</button>
        </div>
      </div>`;
    }).join("");
    const t = totals();
    const missing = STORE.freeDeliveryFrom - t.sub;
    $("#totals").innerHTML = `
      <div><span>Subtotal</span><span>${brl(t.sub)}</span></div>
      <div><span>Entrega</span><span>${t.fee ? brl(t.fee) : "Grátis"}</span></div>
      ${missing > 0 ? `<div class="hint"><span>Faltam ${brl(missing)} para frete grátis</span></div>` : ""}
      <div class="total"><span>Total</span><span>${brl(t.total)}</span></div>`;
    form.hidden = false;
  }
  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  $("#bagList").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove]");
    if (rm) { bag.splice(+rm.dataset.remove, 1); saveBag(); }
    if (e.target.closest("[data-go]")) closeLayers();
  });
  $("#bagBtn").addEventListener("click", () => { renderBag(); showLayer(drawer); });

  $("#checkout").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const t = totals();
    const lines = bag.map((l) => {
      const item = MENU.find((m) => m.id === l.id);
      const size = SIZES.find((s) => s.id === l.size);
      const ex = l.extras.map((id) => EXTRAS.find((x) => x.id === id)?.label).filter(Boolean);
      let s = `• ${l.qty}x ${item.name} (${size.label}) — ${brl(unitPrice(l.id, l.size, l.extras) * l.qty)}`;
      if (ex.length) s += `\n   + ${ex.join(", ")}`;
      if (l.note) s += `\n   Obs.: ${l.note}`;
      return s;
    });
    const msg = [
      `Olá, ${STORE.name}! ❤️ Quero fazer um pedido:`,
      "",
      ...lines,
      "",
      `Subtotal: ${brl(t.sub)}`,
      `Entrega: ${t.fee ? brl(t.fee) : "Grátis"}`,
      `*Total: ${brl(t.total)}*`,
      "",
      `Nome: ${data.get("nome")}`,
      `Endereço: ${data.get("endereco")}`,
      `Pagamento: ${data.get("pagamento")}`,
    ].join("\n");
    window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  let toastTimer;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  renderBag();

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }),
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ------------------------------------------------------------------
     Manifesto: palavras acendem com o scroll
     ------------------------------------------------------------------ */
  const mText = $("#manifestoText");
  const highlight = new Set(["coração.", "vó.", "tempo"]);
  mText.innerHTML = mText.textContent.trim().split(/\s+/)
    .map((w) => `<span class="w${highlight.has(w) ? " hl" : ""}">${w}</span>`).join(" ");
  const words = $$(".w", mText);

  /* ------------------------------------------------------------------
     Scroll loop (hero, manifesto, feature, nav)
     ------------------------------------------------------------------ */
  const heroEl = $("#hero");
  const heroCopy = $(".hero__copy");
  const heroStage = $("#heroStage");
  const featureEl = $("#feature");
  const featureBowl = $("#featureBowl");
  const slides = $$(".feature__slide");
  const nav = $("#nav");
  const lightSections = [$("#cardapio"), $(".footer")];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  function onScroll() {
    const vh = innerHeight;

    // Hero: tigela sobe e cresce; texto desvanece
    const hr = heroEl.getBoundingClientRect();
    const hp = clamp(-hr.top / (hr.height - vh));
    if (!reduceMotion) {
      heroCopy.style.transform = `translateY(${hp * -120}px) scale(${1 - hp * 0.12})`;
      heroCopy.style.opacity = 1 - clamp(hp * 1.8);
      heroStage.style.transform = `translateY(${hp * -38}vh) scale(${1 + hp * 0.45}) rotate(${hp * -8}deg)`;
    }

    // Manifesto
    const mr = mText.getBoundingClientRect();
    const mp = clamp((vh * 0.85 - mr.top) / (mr.height + vh * 0.35));
    const lit = Math.floor(mp * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));

    // Feature
    const fr = featureEl.getBoundingClientRect();
    const fp = clamp(-fr.top / (fr.height - vh));
    const step = Math.min(slides.length - 1, Math.floor(fp * slides.length));
    slides.forEach((s, i) => s.classList.toggle("is-active", i === step));
    if (!reduceMotion) featureBowl.style.transform = `rotate(${fp * 40 - 20}deg) scale(${0.9 + Math.sin(fp * Math.PI) * 0.15})`;

    // Nav claro sobre seções claras
    const y = nav.offsetHeight / 2;
    const overLight = lightSections.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    nav.classList.toggle("is-light", overLight);
  }

  let ticking = false;
  addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
})();
