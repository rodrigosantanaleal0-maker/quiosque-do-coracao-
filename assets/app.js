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

  const bowl = (item, cls = "", eager = false, id = "") =>
    `<div ${id ? `id="${id}" ` : ""}class="bowl ${cls}"><div class="bowl__soup"><img src="${item.photo}" alt="${esc(item.name)}" ${eager ? "" : 'loading="lazy"'} decoding="async" /></div></div>`;
  const icon = {
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    bike: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 17l4-8h5l3 8M10 9H8m7 0l-2-3h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg>',
  };

  /* ---------- Abertura ---------- */
  const featured = byId(STORE.featured) || MENU[0];
  $("#heroBowl").outerHTML = bowl(featured, "bowl--hero", true, "heroBowl");
  const steam = $("#steam");
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("span");
    s.style.left = `${6 + i * 11}%`;
    s.style.animationDelay = `${(i * 0.63) % 5}s`;
    s.style.setProperty("--drift", `${(i % 2 ? 1 : -1) * (8 + (i * 5) % 18)}px`);
    steam.appendChild(s);
  }

  /* ---------- Loja ---------- */
  $("#chips").innerHTML = `
    <span class="chip chip--open"><strong>Aberto</strong> ${esc(STORE.hours.replace(/^Todos os dias, /, ""))}</span>
    <span class="chip">${icon.clock}<strong>${esc(STORE.etaMinutes)} min</strong></span>
    <span class="chip">${icon.bike}<strong>${brl(STORE.deliveryFee)}</strong> · grátis acima de ${brl(STORE.freeDeliveryFrom)}</span>
    <span class="chip">${icon.pin}${esc(STORE.place)}</span>`;

  $("#grid").innerHTML = MENU.map((m) => `
    <li class="item" data-open="${m.id}" tabindex="0" role="button" aria-label="${esc(m.name)}, ${brl(m.price)}">
      ${bowl(m)}
      <div class="item__row">
        <div class="item__info">
          ${m.tag ? `<span class="item__tag">${esc(m.tag)}</span>` : ""}
          <h3 class="item__name">${esc(m.name)}</h3>
          <p class="item__price">${brl(m.price)}</p>
        </div>
        <span class="add" aria-hidden="true">+</span>
      </div>
    </li>`).join("");
  $("#grid").addEventListener("click", (e) => { const it = e.target.closest("[data-open]"); if (it) openSheet(it.dataset.open); });
  $("#grid").addEventListener("keydown", (e) => {
    const it = e.target.closest("[data-open]");
    if (it && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openSheet(it.dataset.open); }
  });

  /* Cards entram em cascata */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    const i = $$(".item").indexOf(en.target);
    en.target.style.transitionDelay = `${(i % 3) * 90}ms`;
    en.target.classList.add("is-in");
    io.unobserve(en.target);
  }), { threshold: 0.12 });
  $$(".item").forEach((el) => io.observe(el));

  $("#payment").innerHTML = STORE.payment.map((p) => `<option>${esc(p)}</option>`).join("");
  $("#creditsList").innerHTML = PHOTO_CREDITS.map((c) =>
    `<li><strong>${esc(c.use)}</strong> — <a href="${c.page}" target="_blank" rel="noopener">${esc(c.title)}</a>, ${esc(c.artist)}, <a href="${c.licenseUrl}" target="_blank" rel="noopener">${esc(c.license)}</a></li>`).join("");

  /* ---------- Camadas ---------- */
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

  /* ---------- Ficha ---------- */
  let cur = null;
  const unit = (id, size, extras) =>
    byId(id).price + (SIZES.find((s) => s.id === size)?.add || 0) +
    extras.reduce((t, x) => t + (EXTRAS.find((e) => e.id === x)?.price || 0), 0);

  function openSheet(id) {
    const item = byId(id);
    cur = { item, size: SIZES[0].id, extras: new Set(), qty: 1 };
    $("#sheetBowl").outerHTML = bowl(item, "bowl--sheet", true, "sheetBowl");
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
    toast(`+ ${cur.item.name}`);
    ["#bagBtn", "#cartbar"].forEach((s) => { const b = $(s); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
  });

  /* ---------- Sacola ---------- */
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
    return { size: `${size.label} ${size.note}`, ex: l.extras.map((x) => EXTRAS.find((e) => e.id === x)?.label).filter(Boolean) };
  };
  function renderBag() {
    const n = bag.reduce((t, l) => t + l.qty, 0);
    const t = totals();
    $("#bagCount").hidden = n === 0;
    $("#bagCount").textContent = n;
    $("#cartbar").hidden = n === 0;
    $("#cartN").textContent = n;
    $("#cartT").textContent = brl(t.total);
    const list = $("#bagList"), form = $("#checkout");
    if (!bag.length) { list.innerHTML = `<div class="empty" aria-label="Sacola vazia">🍲</div>`; form.hidden = true; return; }
    list.innerHTML = bag.map((l, i) => {
      const item = byId(l.id), d = describe(l);
      return `<div class="line">${bowl(item)}
        <div><div class="line__name">${l.qty}× ${esc(item.name)}</div>
        <div class="line__meta">${esc(d.size)}${d.ex.length ? " · " + esc(d.ex.join(", ")) : ""}${l.note ? " · “" + esc(l.note) + "”" : ""}</div></div>
        <div class="line__r"><div class="line__price">${brl(unit(l.id, l.size, l.extras) * l.qty)}</div><button class="line__rm" data-rm="${i}">Remover</button></div>
      </div>`;
    }).join("");
    const falta = STORE.freeDeliveryFrom - t.sub;
    $("#totals").innerHTML = `
      <div><span>Subtotal</span><span>${brl(t.sub)}</span></div>
      <div><span>${mode === "retirada" ? "Retirada" : "Entrega"}</span><span>${t.fee ? brl(t.fee) : "Grátis"}</span></div>
      ${mode === "entrega" && falta > 0 ? `<div class="hint"><span>Faltam ${brl(falta)} para entrega grátis</span></div>` : ""}
      <div class="total"><span>Total</span><span>${brl(t.total)}</span></div>`;
    form.hidden = false;
  }
  $("#bagList").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]");
    if (rm) { bag.splice(+rm.dataset.rm, 1); saveBag(); }
  });
  const openBag = () => { renderBag(); $("#waLink").hidden = true; showLayer($("#drawer")); };
  $("#bagBtn").addEventListener("click", openBag);
  $("#cartbar").addEventListener("click", openBag);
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
  });

  let toastT;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove("show"), 1800);
  }
  renderBag();

  /* ---------- Rolagem: tigela gira, cresce e sobe para o cardápio ---------- */
  const hero = $("#hero"), stage = $("#heroStage"), logo = $("#heroLogo"), cue = $("#scrollCue");
  const soup = $(".bowl--hero .bowl__soup img");
  function frame() {
    const vh = innerHeight;
    const r = hero.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - vh));
    logo.style.opacity = 1 - clamp(p / 0.3);
    logo.style.transform = `translateX(-50%) translateY(${-p * 120}px) scale(${1 - p * 0.2})`;
    cue.style.opacity = 1 - clamp(p / 0.1);
    const grow = clamp(p / 0.6);
    const out = clamp((p - 0.6) / 0.4);
    stage.style.transform = `translateY(${-grow * 12 - out * 6}vh) scale(${1 + grow * 0.35 - out * 0.25})`;
    stage.style.opacity = 1 - out * 0.85;
    if (!reduce) soup.style.transform = `rotate(${p * 200}deg) scale(1.02)`;
  }
  let ticking = false;
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); }
  }, { passive: true });
  addEventListener("resize", frame);
  frame();
})();
