/* Edit the site here: the clips, photos and questions are plain lists. */
{
// The landing clips: stock footage from Pexels.
// name, heading lines, sentence, still + clip for wide screens, still + clip for phones, where to centre the crop
const FROM = 'https://videos.pexels.com/video-files/';
const PIC = 'https://images.pexels.com/', Q = '?auto=compress&cs=tinysrgb&w=';
const STAGES = [
  ['Home', ['Your project.', 'Our work.', 'Built to last.'], 'Concrete and construction in Edmonton.', '8263308/aerial-video-drone-video-house-new-home-8263308', '8263308/8263308-hd_1920_1080_24fps.mp4', 0, 0, '22% 50%'],
  ['Site work', ['Site work'], 'Clearing, digging and grading, down to solid ground.', '7163091/pexels-photo-7163091', '7163091/7163091-hd_1920_1080_24fps.mp4', '31872573/pexels-photo-31872573', '31872573/13576653_720_1280_30fps.mp4', '50% 60%'],
  ['Foundations', ['Foundations', '& basements'], 'Footings, rebar, forms, then the pour.', '10010480/pexels-photo-10010480', '10010480/10010480-hd_1920_864_30fps.mp4', '33407985/pexels-photo-33407985', '33407985/14221217_720_1280_30fps.mp4', '42% 60%'],
  ['Construction', ['Construction'], 'Up off the slab and closed in.', '8829521/pexels-photo-8829521', '8829521/8829521-hd_2048_1080_25fps.mp4', '8829523/pexels-photo-8829523', '8829523/8829523-hd_720_1366_25fps.mp4', '60% 50%'],
  ['Driveways', ['Driveways'], 'Formed, poured and finished, with joints cut so it cracks where it should.', '5072388/pexels-photo-5072388', '5072388/5072388-hd_1920_1080_30fps.mp4', 0, 0, '58% 50%'],
  ['Landscaping', ['Landscaping'], 'Sod, beds, trees and walkways.', '4307515/house-4307515', '4307515/4307515-hd_1920_1080_30fps.mp4', 0, 0, '68% 50%'],
  ['Snow removal', ['Snow removal'], 'Then it snows, and we come back and clear it.', '6807709/city-golden-sunset-heavy-machinery-heavy-snow-6807709', '6807709/6807709-hd_1920_1080_24fps.mp4', '29867925/pexels-photo-29867925', '29867925/12823182_720_1280_30fps.mp4', '72% 60%']
];
// file in media/, title, description, where to centre the crop
const PHOTOS = [
  ['stone-path', 'Stamped concrete path and exposed aggregate drive', 'Large stone house with a stamped concrete path curving to the front door', '50% 42%'],
  ['patio-rebar', 'Patio, ready to pour', 'Wood forms and a rebar grid laid out beside a house', '50% 55%'],
  ['patio-walk', 'Side walk and patio', 'Fresh concrete walk leading to a patio under a raised deck', '50% 60%'],
  ['front-garden', 'Front walk and garden bed', 'Curved concrete walk beside a planted bed with a paver edge', '50% 66%'],
  ['new-driveway', 'New driveway', 'Smooth new concrete driveway in front of a double garage', '50% 40%'],
  ['side-walk', 'Walk along the side of a home', 'New concrete walk between a white house and a cedar fence', '40% 50%'],
  ['slab', 'Slab inside a new build', 'Large fresh concrete floor inside a framed house', '50% 45%'],
  ['stone-garage', 'Driveway in front of the garage', 'Stamped concrete bands around exposed aggregate in front of a stone garage', '50% 60%'],
  ['front-walk', 'Front walk with steps', 'New concrete walk with wood forms leading to a set of steps', '50% 60%'],
  ['stone-drive', 'Path up to the house', 'Stamped concrete path and exposed aggregate drive leading to a stone house', '50% 40%']
];
const photo = p => `<img src="media/${p[0]}.webp" srcset="media/${p[0]}-s.webp 800w, media/${p[0]}.webp 1500w" sizes="(min-width:900px) 45vw, 100vw" style="object-position:${p[3]}" alt="${p[2]}" loading="lazy">`;
const SERVICES = ['Concrete work', 'Foundation or basement', 'Driveway', 'Landscaping', 'Site work', 'Snow removal', 'Something else'];
const FAQ = [
  ['Can you pour concrete in winter?', 'Often, yes. Below about 5 °C, fresh concrete has to be kept from freezing with a warm mix, insulated blankets and sometimes a heated enclosure. If waiting for spring gets you a better slab for less, that’s worth knowing before you book.'],
  ['When can I drive on a new driveway?', 'As a rule of thumb, walk on it after a day or two and park on it after about a week. Cold weather stretches that out. Concrete reaches its rated strength at around 28 days.'],
  ['Do I need a permit?', 'In Edmonton, a new driveway, a wider one, or replacing one with a different material needs a Home Improvement Permit. Widening where it meets the road can also need a Curb Crossing Permit. Foundations and structural work need permits too.'],
  ['Why does concrete crack?', 'It shrinks as it cures. The straight grooves in a good slab are control joints: the crack forms at the bottom of the groove, where you never see it.'],
  ['Do you take small jobs?', 'Yes. A set of steps, a walkway or one parking pad is welcome. So is a bigger project.']
];

// The Services tab, with M.A.E's own clips and photos: name, sentence, picture, clip (0 = photo only), where to centre the crop.
const JOBS = [
  ['Site work', 'We clear, dig and level your lot so it’s ready to build on.', 'media/site.webp', 'media/site.mp4', '50% 40%'],
  ['Foundations & basements', 'We pour the concrete base your building sits on.', 'media/foundation.webp', 'media/foundation.mp4', '50% 30%'],
  ['Construction', 'We put up the frame, walls and roof.', 'media/framing.webp', 'media/framing.mp4', '50% 40%'],
  ['Driveways', 'We pour and finish your new concrete driveway.', 'media/stone-drive.webp', 0, '50% 40%'],
  ['Landscaping', 'We put in the grass, garden beds, trees and walkways.', 'media/front-garden.webp', 0, '60% 60%'],
  // stock, until M.A.E has a snow clip of its own
  ['Snow removal', 'When it snows, we clear your property.', `${PIC}videos/29867925/pexels-photo-29867925.jpeg${Q}900`, FROM + '29867925/12823182_720_1280_30fps.mp4', '60% 60%']
];
const TABS = { about: 'About Us', services: 'Services', projects: 'Projects', contact: 'Contact Us' };
// older links and links to part of a tab
const INSIDE = { calculator: 'services', questions: 'services', work: 'projects', quote: 'contact' };

const $ = id => document.getElementById(id), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const still = matchMedia('(prefers-reduced-motion: reduce)'), quiet = () => still.matches || navigator.connection?.saveData;

// ---------- one clip per swipe ----------
const story = $('story'), stage = $('stage'), nav = $('nav'), LAST = STAGES.length - 1;
$('clips').innerHTML = STAGES.map(s => `<div class="clip" style="--at:${s[7]}"><picture>${s[5] ? `<source media="(max-aspect-ratio:1/1)" srcset="${PIC}videos/${s[5]}.jpeg${Q}1080">` : ''}<img src="${PIC}videos/${s[3]}.jpeg${Q}1900" alt=""></picture><video muted playsinline loop preload="none" aria-hidden="true" tabindex="-1"></video></div>`).join('');
$('says').innerHTML = STAGES.map((s, i) => { const h = i ? 'h2' : 'h1'; return `<div class="say"><${h}>${s[1].join('<br>')}</${h}><p>${s[2]}</p>${i ? '' : '<div class="row"><a class="btn" href="#contact">Get a quote</a></div>'}</div>`; }).join('');
$('ticks').innerHTML = STAGES.map(s => `<button aria-label="${s[0]}">${s[0]}</button>`).join('');
const clips = [...document.querySelectorAll('.clip')], says = [...document.querySelectorAll('.say')], ticks = [...$('ticks').children];
let now = -1, seen = true, tab = '';
// The clips play through by themselves, 4.5 s each (set in the CSS as "fill"). A swipe moves on early, a touch holds.
// It runs once: after the last clip, or once someone scrolls past, it stops for good.
let over = false; const auto = on => { if (!on) over = true; stage.classList.toggle('auto', !over); };
const hold = () => stage.classList.toggle('hold', touching || !seen || document.hidden);
let touching = false;
const clipFor = i => FROM + (innerWidth <= innerHeight && STAGES[i][6] ? STAGES[i][6] : STAGES[i][4]);
const load = i => { const v = clips[i]?.lastElementChild; if (!v || quiet()) return; const u = clipFor(i); if (v.getAttribute('src') !== u) { v.classList.remove('live'); v.preload = 'auto'; v.src = u; } return v; };
clips.forEach(c => { const v = c.lastElementChild; v.muted = true; v.addEventListener('playing', () => v.classList.add('live')); });
function play() {
  clips.forEach((c, i) => {
    const v = c.lastElementChild;
    if (i === now && seen && !document.hidden) load(i)?.play().catch(() => {}); // the still stays up if a phone refuses to autoplay
    else { v.pause(); if (Math.abs(i - now) > 1 && v.hasAttribute('src')) { v.classList.remove('live'); v.removeAttribute('src'); v.load(); } } // keep at most three in memory
  });
  if (seen) load(now + 1);
}
function show(i) { if (i === now) return; now = i; [clips, says, ticks].forEach(l => l.forEach((e, k) => e.classList.toggle('on', k === i))); ticks.forEach((e, k) => e.classList.toggle('done', k < i)); $('next').lastElementChild.textContent = i < LAST ? 'Next: ' + STAGES[i + 1][0].toLowerCase() : 'Next: our work'; if (i === LAST) auto(false); says.forEach((e, k) => e.inert = k !== i); ticks.forEach((e, k) => k === i ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current')); play(); }
const stepH = () => (story.offsetHeight - stage.offsetHeight) / LAST;
const go = i => scrollTo({ top: story.offsetTop + clamp(i, 0, LAST) * stepH(), behavior: still.matches ? 'auto' : 'smooth' });
ticks.forEach((b, i) => b.onclick = () => go(i));
// Below the clips the page scrolls normally. Coming back up, it settles onto the nearest clip and one-per-swipe resumes.
let free = false, idle = 0; const setFree = f => { free = f; if (f) auto(false); document.documentElement.classList.toggle('free', f); };
const settle = () => { if (tab !== 'home' || !free || touching) return; const r = story.getBoundingClientRect(); if (r.bottom <= 2) return; if (r.bottom < innerHeight * .1) return $('rest').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); const i = clamp(Math.round(-r.top / stepH()), 0, LAST); if (Math.abs(-r.top - i * stepH()) < 3) setFree(false); else go(i); };
addEventListener('touchstart', () => { touching = true; hold(); }, { passive: true }); for (const t of ['touchend', 'touchcancel']) addEventListener(t, () => { touching = false; hold(); clearTimeout(idle); idle = setTimeout(settle, 140); }, { passive: true });
const read = () => { if (tab !== 'home') return; const r = story.getBoundingClientRect(); show(clamp(Math.round(-r.top / stepH()), 0, LAST)); nav.classList.toggle('solid', r.bottom < nav.offsetHeight); if (!free && r.bottom <= 2) setFree(true); const s = r.bottom > innerHeight * .15; if (s !== seen) { seen = s; hold(); play(); } };
let queued = 0; addEventListener('scroll', () => { clearTimeout(idle); idle = setTimeout(settle, 140); queued ||= requestAnimationFrame(() => { queued = 0; read(); }); }, { passive: true });
addEventListener('resize', () => { if (tab === 'home') { read(); play(); } }); document.addEventListener('visibilitychange', () => { hold(); play(); }); still.addEventListener('change', play);
const forward = () => now === LAST ? $('rest').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }) : go(now + 1);
$('next').onclick = forward; $('ticks').addEventListener('animationend', () => { if (!over && now < LAST) go(now + 1); });
// mouse wheel and trackpad: one scroll, one clip
let fired = 0, lastWheel = 0;
stage.addEventListener('wheel', e => {
  if (e.ctrlKey || free || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
  e.preventDefault(); const t = performance.now(), fresh = t - lastWheel > 120 || t - fired > 1400; lastWheel = t;
  if (!fresh || t - fired < 650 || Math.abs(e.deltaY) < 3) return; fired = t;
  if (e.deltaY > 0 && now === LAST) $('rest').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); else go(now + Math.sign(e.deltaY));
}, { passive: false });
// sideways swipes work too
let sx = 0, sy = 0; stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
stage.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) { if (dx < 0 && now === LAST) $('rest').scrollIntoView({ behavior: 'smooth' }); else go(now + (dx < 0 ? 1 : -1)); } }, { passive: true });

// ---------- tabs ----------
history.scrollRestoration = 'manual';
function route() {
  const h = location.hash.slice(1), to = INSIDE[h] || (TABS[h] ? h : 'home'), from = tab; tab = to;
  for (const id of ['home', ...Object.keys(TABS)]) $(id).hidden = id !== to;
  $('band').hidden = to === 'contact'; document.title = (TABS[to] ? TABS[to] + ' | ' : '') + 'M.A.E Contracting';
  nav.querySelectorAll('nav a').forEach(a => a.hash === '#' + to ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (from === 'home' && to !== 'home') auto(false); // the play-through runs once
  free = seen = to === 'home'; free = !free; document.documentElement.classList.toggle('free', free); nav.classList.toggle('solid', free);
  scrollTo({ top: 0, behavior: 'instant' });
  if (to === 'home') { if (!over) auto(true); read(); } else if (h !== to) $(h)?.scrollIntoView({ behavior: 'instant' });
  hold(); play();
}
$('jobs').innerHTML = JOBS.map(j => `<div><div class="shot" style="--at:${j[4]}"><img src="${j[2]}" alt="" loading="lazy">${j[3] ? `<video muted loop playsinline preload="none" data-src="${j[3]}" aria-hidden="true" tabindex="-1"></video>` : ''}</div><h2>${j[0]}</h2><p>${j[1]}</p></div>`).join('');
// each clip loads and plays only while it is on screen
const watch = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (!on) return v.pause(); if (quiet()) return; v.src ||= v.dataset.src; v.play().catch(() => {}); }), { threshold: .25 });
$('jobs').querySelectorAll('video').forEach(v => { v.muted = true; v.addEventListener('playing', () => v.classList.add('live')); watch.observe(v); });
$('about-pic').src = `media/${PHOTOS[0][0]}.webp`; $('about-pic').alt = PHOTOS[0][2];
addEventListener('hashchange', route); nav.querySelector('.brand').onclick = e => { if (tab === 'home') { e.preventDefault(); setFree(false); scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }); } };
route();

// ---------- photos ----------
const tiles = l => l.map(p => `<button aria-label="${p[1]}">${photo(p)}</button>`).join(''); $('all').innerHTML = PHOTOS.map(p => `<button aria-label="${p[1]}"><img src="media/${p[0]}-s.webp" style="object-position:${p[3]}" alt="" loading="lazy"></button>`).join('');
$('grid').innerHTML = PHOTOS.map((p, i) => `<figure><button data-i="${i}" aria-label="Enlarge: ${p[1]}">${photo(p)}</button><figcaption>${p[1]}</figcaption></figure>`).join(''); $('few').innerHTML = tiles(PHOTOS.slice(0, 4));
let at = 0; const box = $('box'), pic = i => { at = (i + PHOTOS.length) % PHOTOS.length; const p = PHOTOS[at]; $('box-img').src = `media/${p[0]}.webp`; $('box-img').alt = p[2]; $('box-t').textContent = p[1]; };
for (const g of [$('all'), $('grid'), $('few')]) g.querySelectorAll('button').forEach((b, i) => b.onclick = () => { pic(i); box.showModal(); });
$('box-p').onclick = () => pic(at - 1); $('box-n').onclick = () => pic(at + 1); $('box-x').onclick = () => box.close();
box.onkeydown = e => { if (e.key === 'ArrowRight') pic(at + 1); if (e.key === 'ArrowLeft') pic(at - 1); };
let tx = 0; box.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true }); box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) pic(at + (d < 0 ? 1 : -1)); }, { passive: true });

// ---------- calculator ----------
const L = $('c-l'), W = $('c-w'), H = $('c-t');
const calc = () => { const l = +L.value, w = +W.value, t = +H.value; return { l, w, t, y: l * w * t / 12 / 27 * 1.1 }; };
function update() {
  const { l, w, t, y } = calc(), n = Math.max(1, Math.ceil(y / 10 - .001));
  $('o-l').textContent = l + ' ft'; $('o-w').textContent = w + ' ft'; $('o-t').textContent = t + ' in'; $('r-y').textContent = y.toFixed(1);
  $('r-s').textContent = `cubic yards for ${(l * w).toLocaleString('en-CA')} square feet. About ${n} truckload${n > 1 ? 's' : ''}, with 10% extra included. An estimate of volume, not price.`;
  const S = Math.min(600 / ((l + w) * .866), 270 / ((l + w) * .5 + 4)), ox = 320 - (l - w) * .433 * S, oy = 20 + (290 - ((l + w) * .5 + t / 5) * S) / 2, h = t / 12 * 2.4;
  const P = (x, y, z = 0) => [ox + (x - y) * .866 * S, oy + (x + y) * .5 * S - z * S].map(v => v.toFixed(1)).join(), poly = (f, ...p) => `<polygon points="${p.join(' ')}" fill="${f}" stroke="#151515" stroke-linejoin="round"/>`;
  let o = poly('#d3d3d0', P(0, w), P(l, w), P(l, w, -h), P(0, w, -h)) + poly('#bcbcb8', P(l, 0), P(l, w), P(l, w, -h), P(l, 0, -h)) + poly('#f1f1ef', P(0, 0), P(l, 0), P(l, w), P(0, w));
  const line = (a, b) => { const [x1, y1] = a.split(','), [x2, y2] = b.split(','); o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a9a9a5"/>`; }, nx = Math.round(l / 10), ny = Math.round(w / 10);
  for (let i = 1; i < nx; i++) line(P(l * i / nx, 0), P(l * i / nx, w)); for (let i = 1; i < ny; i++) line(P(0, w * i / ny), P(l, w * i / ny));
  $('iso').innerHTML = o;
}
for (const i of [L, W, H]) i.addEventListener('input', update); update();

// ---------- questions ----------
$('faq').innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 0v16M0 8h16"/></svg></summary><p>${a}</p></details>`).join('');

// ---------- quote request ----------
$('q-need').innerHTML = '<option value="">Choose one</option>' + SERVICES.map(s => `<option>${s}</option>`).join('');
$('c-send').onclick = () => { const c = calc(), m = $('q-msg'), s = `Slab: ${c.l} ft × ${c.w} ft, ${c.t} in thick (about ${c.y.toFixed(1)} cubic yards)`; m.value = [m.value.split('\n').filter(x => !x.startsWith('Slab: ')).join('\n').trim(), s].filter(Boolean).join('\n'); m.dispatchEvent(new Event('input', { bubbles: true })); };
$('form').onsubmit = async e => {
  e.preventDefault(); const v = id => $(id).value.trim();
  const t = ['Hi M.A.E, I’d like a quote.', v('q-name') && 'Name: ' + v('q-name'), v('q-phone') && 'Phone: ' + v('q-phone'), v('q-need') && 'Need: ' + v('q-need'), v('q-area') && 'Where: ' + v('q-area'), v('q-msg')].filter(Boolean).join('\n');
  $('sent-t').textContent = t; let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { }
  $('sent-h').textContent = ok ? 'Copied. Paste it into an Instagram message to send it.' : 'Copy this into an Instagram message to send it.';
  $('sent').hidden = false; $('sent').scrollIntoView({ block: 'nearest', behavior: still.matches ? 'auto' : 'smooth' });
};
}
