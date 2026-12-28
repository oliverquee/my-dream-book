const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

const EDITIONS = [['Softcover', 999], ['Hardcover', 1299], ['Board book', 1499]];
const rupees = (n) => '₹' + n.toLocaleString('en-IN');

const state = {
  name: 'Aanya', dream: 'astronaut', hair: 'pigtails', hairColor: HAIR_COLORS[0], skin: SKINS[1],
  age: 5, words: null, filter: 'all', edition: 0, cart: [], page: 0
};
try { Object.assign(state, JSON.parse(localStorage.getItem('dreambook') || '{}'), { page: 0 }); } catch (e) { /* storage may be unavailable */ }
const save = () => { try { localStorage.setItem('dreambook', JSON.stringify(state)); } catch (e) { /* ignore */ } };

const child = () => ({ name: state.name.trim() || 'Your child', dream: state.dream, hair: state.hair, hairColor: state.hairColor, skin: state.skin });
const words = () => (state.words ?? '').trim() || DREAMS[state.dream].words;

/* ---------- sparkles and confetti ---------- */
function sparkle(el, n = 14) {
  if (calm.matches) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.className = 'spark';
    s.style.left = r.left + Math.random() * r.width + 'px';
    s.style.top = r.top + Math.random() * r.height * 0.6 + 'px';
    s.style.setProperty('--dx', (Math.random() - 0.5) * 90 + 'px');
    s.style.setProperty('--dy', -30 - Math.random() * 70 + 'px');
    s.style.animationDelay = Math.random() * 0.15 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
}

function confetti() {
  if (calm.matches) return;
  const c = $('#confetti'), x = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colours = ['#ffc531', '#ff6b57', '#2fbf9b', '#7b8cff', '#ff8fc2'];
  const bits = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.65,
    vx: (Math.random() - 0.5) * 15, vy: -7 - Math.random() * 13,
    a: Math.random() * 6, c: colours[(Math.random() * colours.length) | 0]
  }));
  const start = performance.now();
  (function draw(t) {
    x.clearRect(0, 0, c.width, c.height);
    bits.forEach((b) => {
      b.x += b.vx; b.y += b.vy; b.vy += 0.38; b.vx *= 0.99; b.a += 0.2;
      x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.fillStyle = b.c;
      x.fillRect(-5, -3, 10, 6 * Math.abs(Math.cos(b.a)) + 2); x.restore();
    });
    if (t - start < 2200) requestAnimationFrame(draw); else x.clearRect(0, 0, c.width, c.height);
  })(start);
}

/* ---------- hero ---------- */
const order = Object.keys(DREAMS);
let heroDream = state.dream, heroTimer = null, paused = false, heroVisible = true;

function drawHero(opening) {
  const stage = $('#heroArt');
  stage.innerHTML = heroArt(child(), heroDream);
  stage.classList.toggle('opening', !!opening);
  $('#heroTag').textContent = `${child().name}, the ${DREAMS[heroDream].label.toLowerCase()}`;
}
function heroLoop() {
  clearInterval(heroTimer);
  if (paused || calm.matches) return;
  heroTimer = setInterval(() => {
    if (!heroVisible || document.hidden) return;
    heroDream = order[(order.indexOf(heroDream) + 1) % order.length];
    drawHero(false);
  }, 4200);
}
$('#pause').addEventListener('click', (e) => {
  paused = !paused;
  e.currentTarget.setAttribute('aria-pressed', paused);
  e.currentTarget.textContent = paused ? 'Play animation' : 'Pause animation';
  document.body.classList.toggle('paused', paused);
  heroLoop();
});
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($('.hero'));

/* ---------- studio ---------- */
function chips(host, entries, key, opts = {}) {
  host.innerHTML = entries.map(([value, label]) => opts.swatch
    ? `<button type="button" class="swatch" data-v="${value}" style="--c:${value}" aria-label="${label}"></button>`
    : `<button type="button" class="chip" data-v="${value}">${label}</button>`).join('');
  host.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state[key] = b.dataset.v;
    if (key === 'dream') { heroDream = state.dream; drawHero(false); }
    refresh(true);
  });
}
const press = (host, value) => $$('button', host).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === value));

chips($('#dreamChips'), Object.entries(DREAMS).map(([k, d]) => [k, d.label]), 'dream');
chips($('#hairChips'), Object.entries(HAIRS), 'hair');
chips($('#colorChips'), HAIR_COLORS.map((c, i) => [c, ['Black', 'Dark brown', 'Light brown'][i] + ' hair']), 'hairColor', { swatch: true });
chips($('#skinChips'), SKINS.map((c, i) => [c, `Skin tone ${i + 1}`]), 'skin', { swatch: true });

/* ---------- flipbook ---------- */
let pages = [];
function buildFlip() {
  pages = storyPages(child(), words(), state.age);
  const book = $('#flipbook');
  let html = '';
  for (let i = 0; i < pages.length; i += 2) {
    html += `<div class="leaf" data-leaf="${i / 2}"><div class="face front">${pages[i].art}</div><div class="face back">${pages[i + 1].art}</div></div>`;
  }
  book.innerHTML = html;
  turn(state.page, true);
}

// state.page = number of leaves already turned (0 = closed front, leaves = closed back)
const single = window.matchMedia('(max-width: 640px)');
let view = 0; // on narrow screens one page shows at a time

function turn(n, instant) {
  const leaves = $$('.leaf'), total = leaves.length;
  const book = $('#flipbook');
  if (single.matches) {
    view = Math.max(0, Math.min(pages.length - 1, view));
    state.page = Math.ceil(view / 2);
  } else {
    state.page = Math.max(0, Math.min(total, n));
    view = Math.min(pages.length - 1, state.page * 2);
  }
  book.classList.toggle('instant', !!instant);
  leaves.forEach((leaf, i) => {
    const done = i < state.page;
    leaf.classList.toggle('turned', done);
    leaf.style.zIndex = done ? i + 1 : total - i;
  });
  let shift = 0;
  if (single.matches) shift = view % 2 ? 25 : -25;          // slide the visible page to the middle
  else if (state.page === 0) shift = -25;
  else if (state.page === total) shift = 25;
  book.style.transform = `translateX(${shift}%)`;

  let text, label;
  if (single.matches) {
    text = pages[view].text; label = `Page ${view + 1} of ${pages.length}`;
  } else {
    const l = state.page * 2 - 1, r = state.page * 2;
    text = [pages[l], pages[r]].filter(Boolean).map((p) => p.text).join(' ');
    label = state.page === 0 ? 'Cover' : state.page === total ? 'Back cover' : `Pages ${l + 1} and ${r + 1}`;
  }
  $('#flipCaption').textContent = text;
  $('#pageNo').textContent = label;
  $('#prev').disabled = single.matches ? view === 0 : state.page === 0;
  $('#next').disabled = single.matches ? view === pages.length - 1 : state.page === total;
}
const go = (d) => { if (single.matches) { view += d; turn(0); } else turn(state.page + d); };
$('#prev').addEventListener('click', () => go(-1));
$('#next').addEventListener('click', () => go(1));
$('#flipbook').addEventListener('click', (e) => {
  const leaf = e.target.closest('.leaf');
  if (!leaf) return;
  if (single.matches) go(view === pages.length - 1 ? -view : 1);
  else go(leaf.classList.contains('turned') ? -1 : 1);
});
$('#inside').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(1);
  if (e.key === 'ArrowLeft') go(-1);
});
single.addEventListener('change', () => turn(state.page, true));

/* ---------- shelf ---------- */
function buildShelf() {
  const c = child();
  $('#books').innerHTML = order.map((k) => {
    const d = DREAMS[k];
    return `<article class="book" data-dream="${k}" data-group="${d.group}">
      <button type="button" class="mini" aria-label="Open the ${d.label} book" aria-expanded="false">
        <span class="mini-inside"><span>${esc(d.night.replace(/\{n\}/g, c.name))}</span></span>
        <span class="mini-cover">${coverArt(c, k)}</span>
      </button>
      <h3>${d.label}</h3>
      <button type="button" class="link" data-pick="${k}">Make this book</button>
    </article>`;
  }).join('');
  applyFilter(false);
}
function applyFilter(animate) {
  const books = $$('.book');
  const before = new Map(books.map((b) => [b, b.getBoundingClientRect()]));
  books.forEach((b) => { b.hidden = state.filter !== 'all' && b.dataset.group !== state.filter; });
  press($('#filters'), state.filter);
  if (!animate || calm.matches) return;
  books.filter((b) => !b.hidden).forEach((b) => {
    const a = before.get(b), z = b.getBoundingClientRect();
    if (!a.width) b.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' });
    else b.animate([{ transform: `translate(${a.left - z.left}px, ${a.top - z.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.3,.5,1)' });
  });
}
$('#filters').innerHTML = Object.entries(GROUPS).map(([k, v]) => `<button type="button" class="chip" data-v="${k}">${v}</button>`).join('');
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) { state.filter = b.dataset.v; applyFilter(true); save(); }
});
$('#books').addEventListener('click', (e) => {
  const pick = e.target.closest('[data-pick]');
  if (pick) {
    state.dream = heroDream = pick.dataset.pick;
    refresh(true); drawHero(false);
    $('#make').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
    return;
  }
  const mini = e.target.closest('.mini');
  if (mini) mini.setAttribute('aria-expanded', mini.getAttribute('aria-expanded') !== 'true');
});

/* ---------- journey ---------- */
let journeyStep = 0;
function drawJourney() {
  $('#journeyArt').innerHTML = journeyArt(child(), journeyStep);
  $('#journeyBar').style.width = (journeyStep + 1) * 25 + '%';
  $$('.steps li').forEach((li) => li.classList.toggle('on', +li.dataset.step === journeyStep));
}
const stepWatch = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting && +e.target.dataset.step !== journeyStep) { journeyStep = +e.target.dataset.step; drawJourney(); }
  });
}, { rootMargin: '-55% 0px -35% 0px' });
$$('.steps li').forEach((li) => {
  stepWatch.observe(li);
  li.addEventListener('click', () => { journeyStep = +li.dataset.step; drawJourney(); });
});

/* ---------- keep the dream ---------- */
$('#age').innerHTML = [2, 3, 4, 5, 6, 7, 8, 9].map((a) => `<option value="${a}">${a} years</option>`).join('');
function drawKeep() {
  const c = child(), at18 = 2026 + (18 - state.age);
  $('#timeline').innerHTML = [
    [`2026, age ${state.age}`, `${c.name} says it out loud and sees it in print.`],
    [`${2026 + Math.max(1, 10 - state.age)}, age ${Math.max(state.age + 1, 10)}`, 'Still on the shelf, ready for a new dream beside it.'],
    [`${at18}, age 18`, 'You read it together and remember who they wanted to be.']
  ].map(([t, d]) => `<li><b>${t}</b>${esc(d)}</li>`).join('');
  $('#dreamCard').innerHTML = `
    <p class="card-kicker">My dream card</p>
    <div class="card-face">${svg('30 10 140 150', kid({ ...c, mouth: 'open' }))}</div>
    <h3>${esc(c.name)}, age ${state.age}</h3>
    <p class="card-words">"${esc(words())}"</p>
    <p class="card-date">Written 29 December 2026. Open again in ${at18}.</p>`;
}
$('#words').addEventListener('input', (e) => { state.words = e.target.value; drawKeep(); buildFlipSoon(); save(); });
$('#age').addEventListener('change', (e) => { state.age = +e.target.value; drawKeep(); buildFlip(); save(); });
let flipTimer;
const buildFlipSoon = () => { clearTimeout(flipTimer); flipTimer = setTimeout(buildFlip, 300); };

/* ---------- editions and cart ---------- */
function drawEditions() {
  $('#editions').innerHTML = EDITIONS.map(([n, p], i) => `<button type="button" role="radio" aria-checked="${i === state.edition}" data-i="${i}"><b>${n}</b><span>${rupees(p)}</span></button>`).join('');
}
$('#editions').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) { state.edition = +b.dataset.i; drawEditions(); save(); }
});
function drawCart() {
  $('#cartCount').textContent = state.cart.length;
  $('#cartItems').innerHTML = state.cart.length
    ? state.cart.map((it, i) => `<li><span><b>${esc(it.title)}</b>${esc(it.detail)}</span><span>${rupees(it.price)}<button type="button" class="link" data-remove="${i}">Remove</button></span></li>`).join('')
    : '<li class="empty">Your cart is empty. Make a cover to add the first book.</li>';
  $('#cartTotal').textContent = rupees(state.cart.reduce((s, i) => s + i.price, 0));
  $('#checkout').disabled = !state.cart.length;
}
function openCart(open) {
  $('#drawer').classList.toggle('open', open);
  $('#drawer').inert = !open;
  $('#scrim').hidden = !open;
  if (open) $('#cartClose').focus();
}
$$('[data-add]').forEach((b) => b.addEventListener('click', () => {
  const c = child(), [edition, price] = EDITIONS[state.edition], pdf = $('#pdf').checked;
  state.cart.push({ title: `${c.name}'s ${DREAMS[c.dream].cover}`, detail: edition + (pdf ? ' with PDF copy' : ''), price: price + (pdf ? 149 : 0) });
  drawCart(); save(); confetti(); openCart(true);
}));
$('#cartOpen').addEventListener('click', () => openCart(true));
$('#cartClose').addEventListener('click', () => openCart(false));
$('#scrim').addEventListener('click', () => openCart(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openCart(false); });
$('#cartItems').addEventListener('click', (e) => {
  const b = e.target.closest('[data-remove]');
  if (b) { state.cart.splice(+b.dataset.remove, 1); drawCart(); save(); }
});
$('#checkout').addEventListener('click', () => { $('#checkoutNote').textContent = 'This is a prototype, so checkout stops here and nothing is charged.'; });

/* ---------- moments ---------- */
const momentWatch = new IntersectionObserver((es) => es.forEach((e) => {
  e.target.classList.toggle('live', e.isIntersecting);
  if (e.isIntersecting && !e.target.dataset.seen) { e.target.dataset.seen = 1; sparkle(e.target, 10); }
}), { threshold: 0.5 });
$$('.moment').forEach((m) => momentWatch.observe(m));

/* ---------- redraw everything that depends on the child ---------- */
let heavyTimer;
function drawHeavy() {
  $$('[data-moment]').forEach((el) => { el.innerHTML = momentArt(child(), el.dataset.moment); });
  buildFlip(); buildShelf(); drawJourney();
}
function refresh(celebrate) {
  const c = child();
  press($('#dreamChips'), state.dream); press($('#hairChips'), state.hair);
  press($('#colorChips'), state.hairColor); press($('#skinChips'), state.skin);
  $$('[data-name]').forEach((el) => { el.textContent = c.name; });
  $('#bigCover').innerHTML = coverArt(c);
  $('#words').placeholder = DREAMS[state.dream].words;
  drawKeep();
  clearTimeout(heavyTimer);
  heavyTimer = setTimeout(drawHeavy, 250);
  if (celebrate) {
    sparkle($('#bigBook'));
    if (!calm.matches) $('#bigBook').animate([{ transform: 'rotateY(-18deg) scale(1)' }, { transform: 'rotateY(-6deg) scale(1.04)' }, { transform: 'rotateY(-18deg) scale(1)' }], { duration: 450 });
  }
  save();
}

let nameTimer;
function setName(value, from) {
  state.name = value.replace(/[<>&"]/g, '').slice(0, 12);
  if (from !== 'name') $('#name').value = state.name;
  if (from !== 'hero') $('#heroName').value = state.name;
  refresh(false);
  drawHero(false);
  clearTimeout(nameTimer);
  nameTimer = setTimeout(() => sparkle($('#bigBook'), 20), 350);
}
$('#name').addEventListener('input', (e) => setName(e.target.value, 'name'));
$('#heroName').addEventListener('input', (e) => setName(e.target.value, 'hero'));
$('#heroForm').addEventListener('submit', (e) => {
  e.preventDefault();
  state.dream = heroDream;
  refresh(false);
  $('#make').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  setTimeout(() => sparkle($('#bigBook'), 26), 600);
});

/* ---------- start ---------- */
$('#name').value = $('#heroName').value = state.name;
$('#age').value = state.age;
$('#words').value = state.words ?? '';
view = 0; state.page = 0;
drawEditions(); drawCart(); refresh(false); drawHeavy(); drawHero(true); heroLoop();
if (document.fonts) document.fonts.ready.then(() => refresh(false));
