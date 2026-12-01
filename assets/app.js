/* Quiosque do Coração — delivery de caldos */
(() => {
  "use strict";

  const { STORE, MENU, SIZES, EXTRAS, PHOTO_CREDITS = [] } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const byId = (id) => MENU.find((m) => m.id === id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Tigela: foto do caldo em círculo dentro de uma tigela escura */
  const bowl = (item, cls = "", eager = false) =>
    `<div class="bowl ${cls}"><div class="bowl__soup"><img src="${item.photo}" alt="${esc(item.name)}" ${eager ? "" : 'loading="lazy"'} decoding="async" /></div></div>`;

  /* ---------------- Conteúdo fixo ---------------- */
  const featured = byId(STORE.featured) || MENU[0];
  $("#heroBowl").outerHTML = bowl(featured, "bowl--hero", true).replace('class="bowl ', 'id="heroBowl" class="bowl ');
  $("#heroPrice").textContent = brl(featured.price);
  $("#heroAdd").addEventListener("click", () => openSheet(featured.id));
  $$("[data-eta]").forEach((el) => (el.textContent = STORE.etaMinutes));
  $("#hours").textContent = STORE.hours + ".";
  $("#freeFrom").textContent = brl(STORE.freeDeliveryFrom);
  $("#fee").textContent = brl(STORE.deliveryFee);
  $("#place").textContent = STORE.place;
  $("#payments").textContent = STORE.payment.join(", ") + ".";
  $("#city").textContent = STORE.place + " · " + STORE.city;
  $("#igLink").href = STORE.instagram;
  $("#igLink").textContent = STORE.handle;
  $("#payment").innerHTML = STORE.payment.map((p) => `<option>${esc(p)}</option>`).join("");
  $("#creditsList").innerHTML = PHOTO_CREDITS.map((c) =>
    `<li><strong>${esc(c.use)}</strong> — <a href="${c.page}" target="_blank" rel="noopener">${esc(c.title)}</a>, por ${esc(c.artist)}, <a href="${c.licenseUrl}" target="_blank" rel="noopener">${esc(c.license)}</a>.</li>`).join("");

  /* Vapor */
  const steam = $("#steam");
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("span");
    s.style.left = `${6 + i * 11}%`;
    s.style.animationDelay = `${(i * 0.63) % 5}s`;
    s.style.setProperty("--drift", `${(i % 2 ? 1 : -1) * (8 + (i * 5) % 18)}px`);
    steam.appendChild(s);
  }

  /* ---------------- Cardápio (trilho horizontal) ---------------- */
  const track = $("#track");
  track.innerHTML = MENU.map((m) => `
    <li class="dish">
      ${bowl(m)}
      <div class="dish__top">${m.tag ? `<span class="tag">${esc(m.tag)}</span>` : ""}</div>
      <h3 class="dish__name">${esc(m.name)}</h3>
      <p class="dish__desc">${esc(m.desc)}</p>
      <div class="dish__foot">
        <span class="dish__price"><small>a partir de</small>${brl(m.price)}</span>
        <button class="btn btn--accent" data-open="${m.id}" aria-label="Escolher ${esc(m.name)}">Escolher</button>
      </div>
    </li>`).join("");
  track.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (b) openSheet(b.dataset.open);
  });

  /* ---------------- Camadas ---------------- */
  const overlay = $("#overlay");
  const layers = [$("#sheet"), $("#drawer"), $("#credits")];
  let lastFocus = null;
  function showLayer(el) {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    el.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => el.querySelector("[data-close]")?.focus(), 60);
  }
  function closeLayers() {
    overlay.hidden = true;
    layers.forEach((l) => (l.hidden = true));
    document.body.style.overflow = "";
    lastFocus?.focus?.();
  }
  overlay.addEventListener("click", closeLayers);
  $$("[data-close]").forEach((b) => b.addEventListener("click", closeLayers));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) closeLayers(); });
  $("#creditsBtn").addEventListener("click", () => showLayer($("#credits")));

  /* ---------------- Ficha do caldo ---------------- */
  let cur = null;
  const unit = (id, size, extras) =>
    byId(id).price + (SIZES.find((s) => s.id === size)?.add || 0) +
    extras.reduce((t, x) => t + (EXTRAS.find((e) => e.id === x)?.price || 0), 0);

  function openSheet(id) {
    const item = byId(id);
    cur = { item, size: SIZES[0].id, extras: new Set(), qty: 1 };
    $("#sheetBowl").outerHTML = bowl(item, "bowl--sheet", true).replace('class="bowl ', 'id="sheetBowl" class="bowl ');
    $("#sheetTitle").textContent = item.name;
    $("#sheetDesc").textContent = item.desc;
    $("#note").value = "";
    $("#sizes").innerHTML = SIZES.map((s, i) =>
      `<button type="button" data-size="${s.id}" aria-pressed="${i === 0}">${s.label}<small>${s.note} · ${brl(item.price + s.add)}</small></button>`).join("");
    $("#extras").innerHTML = EXTRAS.map((x) =>
      `<label class="extra"><input type="checkbox" value="${x.id}" /><span>${esc(x.label)}</span><span class="p">${x.price ? "+ " + brl(x.price) : "Grátis"}</span></label>`).join("");
    paintSheet();
    showLayer($("#sheet"));
  }
  function paintSheet() {
    $("#qty").textContent = cur.qty;
    $("#sheetTotal").textContent = brl(unit(cur.item.id, cur.size, [...cur.extras]) * cur.qty);
  }
  $("#sizes").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    cur.size = b.dataset.size;
    $$("#sizes button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    paintSheet();
  });
  $("#extras").addEventListener("change", (e) => {
    e.target.checked ? cur.extras.add(e.target.value) : cur.extras.delete(e.target.value);
    paintSheet();
  });
  $("#qtyMinus").addEventListener("click", () => { cur.qty = Math.max(1, cur.qty - 1); paintSheet(); });
  $("#qtyPlus").addEventListener("click", () => { cur.qty = Math.min(20, cur.qty + 1); paintSheet(); });
  $("#addBtn").addEventListener("click", () => {
    bag.push({ id: cur.item.id, size: cur.size, extras: [...cur.extras], note: $("#note").value.trim(), qty: cur.qty });
    saveBag();
    closeLayers();
    toast(`Na sacola: ${cur.item.name}`);
    const b = $("#bagBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  });

  /* ---------------- Sacola ---------------- */
  const KEY = "qdc-bag-v2";
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch { bag = []; }
  bag = bag.filter((l) => byId(l.id) && SIZES.some((s) => s.id === l.size));
  let mode = "entrega";

  function saveBag() {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {}
    renderBag();
  }
  function totals() {
    const sub = bag.reduce((t, l) => t + unit(l.id, l.size, l.extras) * l.qty, 0);
    const fee = mode === "retirada" || sub === 0 || sub >= STORE.freeDeliveryFrom ? 0 : STORE.deliveryFee;
    return { sub, fee, total: sub + fee };
  }
  const describe = (l) => {
    const size = SIZES.find((s) => s.id === l.size);
    const ex = l.extras.map((x) => EXTRAS.find((e) => e.id === x)?.label).filter(Boolean);
    return { size: `${size.label} ${size.note}`, ex };
  };
  function renderBag() {
    const n = bag.reduce((t, l) => t + l.qty, 0);
    $("#bagCount").hidden = n === 0;
    $("#bagCount").textContent = n;
    const list = $("#bagList"), form = $("#checkout");
    if (!bag.length) {
      list.innerHTML = `<div class="empty"><p>Sua sacola está vazia.<br />Que tal um caldo quentinho?</p><a href="#cardapio" class="btn btn--accent" data-go>Ver cardápio</a></div>`;
      form.hidden = true;
      return;
    }
    list.innerHTML = bag.map((l, i) => {
      const item = byId(l.id), d = describe(l);
      return `<div class="line">${bowl(item)}
        <div><div class="line__name">${l.qty}× ${esc(item.name)}</div>
        <div class="line__meta">${esc(d.size)}${d.ex.length ? " · " + esc(d.ex.join(", ")) : ""}${l.note ? " · “" + esc(l.note) + "”" : ""}</div></div>
        <div class="line__r"><div class="line__price">${brl(unit(l.id, l.size, l.extras) * l.qty)}</div><button class="line__rm" data-rm="${i}">Remover</button></div>
      </div>`;
    }).join("");
    const t = totals(), falta = STORE.freeDeliveryFrom - t.sub;
    $("#totals").innerHTML = `
      <div><span>Subtotal</span><span>${brl(t.sub)}</span></div>
      <div><span>${mode === "retirada" ? "Retirada no quiosque" : "Entrega"}</span><span>${t.fee ? brl(t.fee) : "Grátis"}</span></div>
      ${mode === "entrega" && falta > 0 ? `<div class="hint"><span>Faltam ${brl(falta)} para entrega grátis</span></div>` : ""}
      <div class="total"><span>Total</span><span>${brl(t.total)}</span></div>`;
    form.hidden = false;
  }
  $("#bagList").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]");
    if (rm) { bag.splice(+rm.dataset.rm, 1); saveBag(); }
    if (e.target.closest("[data-go]")) closeLayers();
  });
  $("#bagBtn").addEventListener("click", () => { renderBag(); $("#waLink").hidden = true; showLayer($("#drawer")); });
  $("#modeSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    mode = b.dataset.mode;
    $$("#modeSwitch button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("#addrField").hidden = mode === "retirada";
    $("#addrField input").required = mode === "entrega";
    renderBag();
  });
  $("#checkout").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target), t = totals();
    const lines = bag.map((l) => {
      const item = byId(l.id), d = describe(l);
      let s = `• ${l.qty}x ${item.name} (${d.size}) — ${brl(unit(l.id, l.size, l.extras) * l.qty)}`;
      if (d.ex.length) s += `\n   + ${d.ex.join(", ")}`;
      if (l.note) s += `\n   Obs.: ${l.note}`;
      return s;
    });
    const msg = [
      `Olá, ${STORE.name}! Quero fazer um pedido:`, "", ...lines, "",
      `Subtotal: ${brl(t.sub)}`,
      mode === "retirada" ? `Retirada no quiosque (${STORE.place})` : `Entrega: ${t.fee ? brl(t.fee) : "Grátis"}`,
      `*Total: ${brl(t.total)}*`, "",
      `Nome: ${data.get("nome")}`,
      ...(mode === "entrega" ? [`Endereço: ${data.get("endereco")}`] : []),
      `Pagamento: ${data.get("pagamento")}`,
    ].join("\n");
    const link = $("#waLink");
    link.href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
    link.hidden = false;
    link.focus();
    toast("Pedido pronto — toque em “Abrir conversa no WhatsApp”");
  });

  let toastT;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove("show"), 2400);
  }
  renderBag();

  /* ---------------- Reveal ---------------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------------- Manifesto: palavras acendem ---------------- */
  const mf = $("#manifesto");
  const hl = new Set(["hora.", "coração.", "quentinho"]);
  mf.innerHTML = mf.textContent.trim().split(/\s+/).map((w) => `<span class="w${hl.has(w) ? " hl" : ""}">${esc(w)}</span>`).join(" ");
  const words = $$(".w", mf);

  /* ---------------- Rolagem cinematográfica ---------------- */
  const hero = $("#hero"), intro = $("#heroIntro"), stage = $("#heroStage");
  const callouts = $$(".callout"), cta = $("#heroCta");
  const menu = $("#cardapio"), bar = $("#menuBar");
  const nav = $("#nav"), light = [$("#como"), $("#info")];
  let trackShift = 0;

  function layoutMenu() {
    // altura da seção = distância horizontal a percorrer + 1 tela
    trackShift = Math.max(0, track.scrollWidth - innerWidth);
    menu.style.height = `${trackShift + innerHeight}px`;
  }

  function frame() {
    const vh = innerHeight;
    const mobile = innerWidth <= 900;

    // HERO: 0 → 1 enquanto a seção está fixa
    const hr = hero.getBoundingClientRect();
    const p = clamp(-hr.top / (hr.height - vh));
    const a = clamp(p / 0.22);                       // fase de entrada
    intro.style.opacity = 1 - clamp(p / 0.16);
    intro.style.transform = `translateY(${-p * 160}px) scale(${1 - a * 0.08})`;
    const base = mobile ? 0.72 : 0.62;
    const scale = base + (1 - base) * a + (p > 0.86 ? (p - 0.86) * 0.6 : 0);
    const shift = (1 - a) * (mobile ? 12 : 20);      // em vh: começa mais baixo
    stage.style.transform = `translateY(${shift}vh) scale(${scale})`;
    if (!reduce) $(".bowl--hero .bowl__soup img").style.transform = `rotate(${p * 150}deg) scale(1.02)`;
    callouts.forEach((c) => c.classList.toggle("is-on", p >= +c.dataset.from && p < +c.dataset.to));
    cta.classList.toggle("is-on", p >= 0.86);

    // MANIFESTO
    const mr = mf.getBoundingClientRect();
    const mp = clamp((vh * 0.85 - mr.top) / (mr.height + vh * 0.3));
    const lit = Math.floor(mp * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));

    // CARDÁPIO: rolagem vertical vira deslocamento horizontal
    const r = menu.getBoundingClientRect();
    const mpz = trackShift ? clamp(-r.top / trackShift) : 0;
    track.style.transform = `translate3d(${-mpz * trackShift}px,0,0)`;
    bar.style.transform = `scaleX(${mpz})`;

    // Nav clara sobre seções claras
    const y = nav.offsetHeight / 2;
    nav.classList.toggle("is-light", light.some((s) => { const b = s.getBoundingClientRect(); return b.top <= y && b.bottom >= y; }));
  }

  let ticking = false;
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); }
  }, { passive: true });
  addEventListener("resize", () => { layoutMenu(); frame(); });
  addEventListener("load", () => { layoutMenu(); frame(); });
  layoutMenu();
  frame();
})();
