// Original illustrations, drawn as SVG strings so name, dream, skin and hair can change live.
const SKINS = ['#f8d0ae', '#e8ae82', '#c98a5c', '#9a6340'];
const HAIRS = { short: 'Short', bob: 'Bob', pigtails: 'Pigtails', curly: 'Curly', bun: 'Top knot' };
const HAIR_COLORS = ['#23181a', '#5a3524', '#9b5a2a'];

const DREAMS = {
  astronaut: { label: 'Astronaut', group: 'explorers', tint: '#7b8cff', cover: 'Dream of the Stars',
    night: 'Every night, {n} looked up and counted the stars.',
    step: 'One morning, {n} zipped up a silver suit. It fit just right.',
    brave: 'The rocket rumbled. {n} took a deep breath and held on.',
    words: 'I want to fly to the moon and wave at my home.' },
  pilot: { label: 'Pilot', group: 'explorers', tint: '#54b9ff', cover: 'Dream to Fly',
    night: '{n} watched every plane until it became a tiny dot.',
    step: 'Then {n} put on the captain\'s cap and checked the wings.',
    brave: 'Clouds shook the plane. {n} held steady and smiled.',
    words: 'I want to fly a big plane and take Amma to see snow.' },
  doctor: { label: 'Doctor', group: 'helpers', tint: '#3fd0c0', cover: 'Dream to Heal',
    night: 'When teddy felt sick, {n} knew just what to do.',
    step: '{n} put on a white coat and listened to every heartbeat.',
    brave: 'A little patient was scared. {n} held their hand.',
    words: 'I want to help people feel better.' },
  vet: { label: 'Animal doctor', group: 'helpers', tint: '#6fcf7a', cover: 'Friend of Animals',
    night: '{n} never walked past a puppy without saying hello.',
    step: 'At the little clinic, {n} met a kitten with a sore paw.',
    brave: 'The big dog barked. {n} spoke softly until it wagged.',
    words: 'I want every animal to have a home.' },
  teacher: { label: 'Teacher', group: 'helpers', tint: '#ffb627', cover: 'Dream to Teach',
    night: '{n} lined up the toys and began the lesson.',
    step: 'Chalk in hand, {n} drew the whole solar system.',
    brave: 'One friend was stuck. {n} explained it one more time.',
    words: 'I want to teach children to read.' },
  chef: { label: 'Chef', group: 'makers', tint: '#ff8a5c', cover: 'The Little Chef',
    night: 'The kitchen smelled of cardamom, and {n} wanted to know why.',
    step: '{n} tied the apron and put on a very tall hat.',
    brave: 'The first cake sank. {n} laughed and tried again.',
    words: 'I want to cook food that makes everyone happy.' },
  scientist: { label: 'Scientist', group: 'makers', tint: '#a98bff', cover: 'The Big Question',
    night: '{n} asked why the sky is blue, and then asked why again.',
    step: 'Goggles on, {n} mixed, watched and wrote it all down.',
    brave: 'Nine tries did not work. The tenth one fizzed!',
    words: 'I want to discover something nobody knows yet.' },
  footballer: { label: 'Footballer', group: 'champions', tint: '#4fd06a', cover: 'The Winning Goal',
    night: '{n} kicked a ball of socks across the hall.',
    step: 'On match day, {n} pulled on the number ten shirt.',
    brave: 'One minute left. {n} ran, looked up and kicked.',
    words: 'I want to play for India.' }
};

const GROUPS = { all: 'All dreams', explorers: 'Explorers', helpers: 'Helpers', makers: 'Makers', champions: 'Champions' };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function star(x, y, r, fill = '#fff', cls = '') {
  const s = r * 0.32;
  return `<path class="${cls}" d="M${x} ${y - r}L${x + s} ${y - s}L${x + r} ${y}L${x + s} ${y + s}L${x} ${y + r}L${x - s} ${y + s}L${x - r} ${y}L${x - s} ${y - s}Z" fill="${fill}"/>`;
}
function heart(x, y, k, fill = '#ff6b7a', cls = '') {
  return `<g class="${cls}"><path transform="translate(${x} ${y}) scale(${k})" d="M0 8C-14-2-12-14-4-14c2 0 4 2 4 4 0-2 2-4 4-4 8 0 10 12-4 22Z" fill="${fill}"/></g>`;
}
function cloud(x, y, k, fill = '#fff') {
  return `<g transform="translate(${x} ${y}) scale(${k})" fill="${fill}"><circle cx="0" cy="0" r="16"/><circle cx="20" cy="-8" r="21"/><circle cx="43" cy="1" r="15"/><rect x="0" y="0" width="43" height="16"/></g>`;
}

/* ---------- the child ---------- */
function kid(o = {}) {
  const { skin = SKINS[1], hair = 'short', hairColor = HAIR_COLORS[0], dream = 'casual', pose = 'stand',
    mouth = 'smile', eyes = 'open', lookX = 0, lookY = 0, shirt = '#ff6b57', adult = false, moustache = false } = o;
  const H = hairColor, ink = '#2a1c24';

  const outfit = {
    casual:     { top: shirt, leg: '#3d5a99', shoe: '#2a2f55' },
    pyjama:     { top: '#8f7ae5', leg: '#8f7ae5', shoe: skin },
    astronaut:  { top: '#f4f6ff', leg: '#e4e8f8', shoe: '#8d97bd' },
    pilot:      { top: '#243a73', leg: '#1c2c59', shoe: '#14151f' },
    doctor:     { top: '#ffffff', leg: '#3f7f94', shoe: '#2a2f55' },
    vet:        { top: '#2fbf9b', leg: '#249b7e', shoe: '#2a2f55' },
    teacher:    { top: '#ffb627', leg: '#f4f1ea', shoe: '#8a4b2a' },
    chef:       { top: '#ffffff', leg: '#3a3d52', shoe: '#14151f' },
    scientist:  { top: '#ffffff', leg: '#4a5578', shoe: '#2a2f55' },
    footballer: { top: '#2e7bff', leg: skin, shoe: '#14151f' }
  }[dream];
  const sleeve = outfit.top;
  const line = 'rgba(30,34,66,.18)';

  // legs
  let body = `<rect x="73" y="194" width="24" height="50" rx="10" fill="${outfit.leg}"/><rect x="103" y="194" width="24" height="50" rx="10" fill="${outfit.leg}"/>`;
  if (dream === 'footballer') {
    body += `<rect x="73" y="222" width="24" height="22" rx="4" fill="#fff"/><rect x="103" y="222" width="24" height="22" rx="4" fill="#fff"/><path d="M68 192h64l3 22h-31l-4-9-4 9H65Z" fill="#fff"/>`;
  }
  body += `<ellipse cx="82" cy="246" rx="18" ry="9" fill="${outfit.shoe}"/><ellipse cx="118" cy="246" rx="18" ry="9" fill="${outfit.shoe}"/>`;

  // torso
  body += `<rect x="90" y="120" width="20" height="20" fill="${skin}"/><path d="M68 142Q100 126 132 142L139 200Q100 212 61 200Z" fill="${outfit.top}" stroke="${line}" stroke-width="2"/>`;
  const details = {
    astronaut: `<rect x="83" y="158" width="34" height="24" rx="6" fill="#cfd6f2"/><circle cx="91" cy="166" r="3.5" fill="#ff6b57"/><circle cx="101" cy="166" r="3.5" fill="#ffc531"/><circle cx="111" cy="166" r="3.5" fill="#2fbf9b"/><rect x="89" y="173" width="22" height="4" rx="2" fill="#7b8cff"/><rect x="62" y="190" width="76" height="8" rx="4" fill="#7b8cff"/>`,
    pilot: `<path d="M86 137l14 20 14-20Z" fill="#fff"/><path d="M97 148h6l3 30-6 8-6-8Z" fill="#ff6b57"/><circle cx="84" cy="176" r="3" fill="#ffc531"/><circle cx="116" cy="176" r="3" fill="#ffc531"/><path d="M106 165h22M110 170h14" stroke="#ffc531" stroke-width="3" stroke-linecap="round"/>`,
    doctor: `<path d="M86 136l14 30 14-30Z" fill="#3fd0c0"/><path d="M86 136l14 30-18-8ZM114 136l-14 30 18-8Z" fill="#e6ebf5"/><path d="M84 138c-6 26 2 42 14 42s16-12 14-22M116 138c6 14 6 24-4 30" fill="none" stroke="#33406b" stroke-width="4" stroke-linecap="round"/><circle cx="111" cy="170" r="7" fill="#aab4d4" stroke="#33406b" stroke-width="3"/>`,
    vet: `<path d="M86 136l14 22 14-22Z" fill="${skin}"/><g fill="#fff"><ellipse cx="115" cy="176" rx="6" ry="5"/><circle cx="107" cy="168" r="2.6"/><circle cx="113" cy="164" r="2.6"/><circle cx="120" cy="164" r="2.6"/><circle cx="125" cy="169" r="2.6"/></g>`,
    teacher: `<path d="M100 138v40" stroke="#c97f00" stroke-width="3"/><circle cx="100" cy="148" r="2.5" fill="#fff"/><circle cx="100" cy="160" r="2.5" fill="#fff"/><circle cx="100" cy="172" r="2.5" fill="#fff"/>`,
    chef: `<path d="M86 137l14 16 14-16Z" fill="#ff5a4f"/><g fill="#c9cfe0"><circle cx="90" cy="164" r="3.5"/><circle cx="110" cy="164" r="3.5"/><circle cx="90" cy="180" r="3.5"/><circle cx="110" cy="180" r="3.5"/></g>`,
    scientist: `<path d="M86 136l14 34 14-34Z" fill="#2fbf9b"/><path d="M86 136l12 36M114 136l-12 36" stroke="#c9cfe0" stroke-width="3"/>`,
    footballer: `<text x="100" y="184" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="'Baloo 2',sans-serif">10</text><path d="M86 137q14 12 28 0" fill="none" stroke="#fff" stroke-width="5"/>`,
    casual: `<path d="M87 137q13 12 26 0" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="4"/>`,
    pyjama: `<g fill="#ffe28a">${star(82, 166, 6, '#ffe28a')}${star(116, 184, 6, '#ffe28a')}${star(112, 156, 4, '#ffe28a')}</g>`
  }[dream];
  body += details || '';

  // head
  let back = '', front = '';
  const cap = `<path d="M51 82C46 36 78 24 103 26C136 26 156 48 149 84C141 66 130 58 118 52C104 68 76 68 60 62C55 68 52 74 51 82Z" fill="${H}"/>`;
  if (hair === 'short') front = cap;
  if (hair === 'bob') { back = `<path d="M47 82C40 30 76 20 100 22C130 20 162 40 153 90L160 122Q142 136 126 122L74 122Q58 136 40 122Z" fill="${H}"/>`; front = cap; }
  if (hair === 'pigtails') { back = `<ellipse cx="40" cy="106" rx="17" ry="26" transform="rotate(20 40 106)" fill="${H}"/><ellipse cx="160" cy="106" rx="17" ry="26" transform="rotate(-20 160 106)" fill="${H}"/>`; front = cap + `<circle cx="48" cy="86" r="7" fill="#ff5a8a"/><circle cx="152" cy="86" r="7" fill="#ff5a8a"/>`; }
  if (hair === 'bun') { back = `<circle cx="100" cy="24" r="19" fill="${H}"/>`; front = cap + `<rect x="86" y="30" width="28" height="7" rx="3.5" fill="#ffc531"/>`; }
  if (hair === 'curly') {
    const dots = (a) => a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${H}"/>`).join('');
    back = dots([[54, 62, 20], [70, 40, 21], [100, 30, 23], [130, 40, 21], [147, 62, 20], [48, 86, 14], [152, 86, 14]]);
    front = dots([[66, 52, 14], [82, 42, 15], [101, 40, 15], [120, 43, 15], [135, 54, 13]]);
  }

  const pupils = eyes === 'happy'
    ? `<path d="M71 91q9-12 18 0M111 91q9-12 18 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`
    : `<g class="blink"><ellipse cx="80" cy="88" rx="10" ry="11" fill="#fff"/><ellipse cx="120" cy="88" rx="10" ry="11" fill="#fff"/><circle cx="${80 + lookX}" cy="${89 + lookY}" r="6.8" fill="${ink}"/><circle cx="${120 + lookX}" cy="${89 + lookY}" r="6.8" fill="${ink}"/><circle cx="${82.5 + lookX}" cy="${86.5 + lookY}" r="2.4" fill="#fff"/><circle cx="${122.5 + lookX}" cy="${86.5 + lookY}" r="2.4" fill="#fff"/></g>`;
  const mouths = {
    smile: `<path d="M87 109q13 13 26 0" fill="none" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/>`,
    open: `<path d="M84 107q16 30 32 0Z" fill="#6d2238"/><path d="M91 118q9-6 18 0-9 8-18 0Z" fill="#ff7d8c"/>`,
    wow: `<ellipse cx="100" cy="113" rx="8" ry="10" fill="#6d2238"/>`
  }[mouth];

  let head = `${back}<circle cx="51" cy="90" r="10" fill="${skin}"/><circle cx="149" cy="90" r="10" fill="${skin}"/><ellipse cx="100" cy="82" rx="50" ry="49" fill="${skin}"/>`
    + `<path d="M71 71q9-6 18-1M111 70q9-5 18 1" fill="none" stroke="${H}" stroke-width="3.4" stroke-linecap="round"/>`
    + pupils
    + `<circle cx="68" cy="105" r="8" fill="#ff6f7d" opacity=".35"/><circle cx="132" cy="105" r="8" fill="#ff6f7d" opacity=".35"/><path d="M97 100q3 3 6 0" fill="none" stroke="rgba(90,40,30,.45)" stroke-width="2.5" stroke-linecap="round"/>`
    + mouths
    + (moustache ? `<path d="M84 107q8-9 16-3 8-6 16 3-9 3-16-1-7 4-16 1Z" fill="${H}"/>` : '')
    + front;

  // headgear
  if (dream === 'astronaut') head += `<circle cx="100" cy="82" r="66" fill="rgba(190,225,255,.14)" stroke="#e6ebff" stroke-width="7"/><path d="M55 58q8-20 30-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/><rect x="66" y="139" width="68" height="12" rx="6" fill="#aab4e0"/>`;
  if (dream === 'pilot') head += `<path d="M56 50Q58 14 100 14T144 50Z" fill="#243a73"/><rect x="52" y="44" width="96" height="13" rx="6" fill="#14204a"/><path d="M62 57q38 14 76 0" fill="#14151f"/><path d="M78 33h16l6-5 6 5h16l-18 9h-8Z" fill="#ffc531"/>`;
  if (dream === 'chef') head += `<g fill="#fff" stroke="#d5daea" stroke-width="2"><circle cx="76" cy="18" r="19"/><circle cx="124" cy="18" r="19"/><circle cx="100" cy="6" r="23"/><rect x="66" y="22" width="68" height="28" rx="5"/></g>`;
  if (dream === 'scientist') head += `<g fill="rgba(160,220,255,.55)" stroke="#3a3d52" stroke-width="4"><circle cx="80" cy="54" r="12"/><circle cx="120" cy="54" r="12"/><path d="M92 54h16M68 54H52M132 54h16" fill="none"/></g>`;
  if (dream === 'teacher') head += `<g fill="none" stroke="#3a3d52" stroke-width="3"><circle cx="80" cy="89" r="15"/><circle cx="120" cy="89" r="15"/><path d="M95 89h10"/></g>`;

  // arms
  const arms = {
    stand: ['M72 149Q52 168 53 194', 53, 196, 'M128 149Q148 168 147 194', 147, 196],
    cheer: ['M72 149Q42 134 38 104', 38, 100, 'M128 149Q158 134 162 104', 162, 100],
    wave:  ['M72 149Q52 168 53 194', 53, 196, 'M128 149Q162 150 167 114', 168, 108],
    hold:  ['M72 149Q48 180 66 188', 68, 188, 'M128 149Q152 180 134 188', 132, 188]
  }[pose];
  const [lp, lx, ly, rp, rx, ry] = arms;
  const armPath = (d) => `<path d="${d}" fill="none" stroke="${line}" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${sleeve}" stroke-width="18" stroke-linecap="round"/>`;
  const hands = `<circle cx="${lx}" cy="${ly}" r="10" fill="${skin}"/><circle cx="${rx}" cy="${ry}" r="10" fill="${skin}"/>`;

  let prop = '';
  if (pose === 'hold') {
    prop = `<rect x="66" y="156" width="68" height="58" rx="5" fill="#ffc531" stroke="#c98d00" stroke-width="2"/><rect x="73" y="163" width="54" height="44" rx="3" fill="#2b3674"/>${star(100, 180, 12, '#fff')}<path d="M82 199h36" stroke="#ffc531" stroke-width="4" stroke-linecap="round"/>`;
  } else if (dream === 'footballer') {
    prop = `<circle cx="160" cy="232" r="19" fill="#fff" stroke="#14151f" stroke-width="3"/><path d="M160 223l9 7-3 10h-12l-3-10Z" fill="#14151f"/>`;
  } else if (dream === 'scientist') {
    prop = `<path d="M141 176h14v14l13 26q2 8-6 8h-28q-8 0-6-8l13-26Z" fill="rgba(220,240,255,.8)" stroke="#5a6488" stroke-width="3"/><path d="M135 208h28l5 9q1 5-5 5h-28q-6 0-4-5Z" fill="#7ee04f"/><circle cx="148" cy="162" r="5" fill="#7ee04f"/><circle cx="158" cy="148" r="3.5" fill="#7ee04f"/>`;
  } else if (dream === 'vet') {
    prop = `<g><ellipse cx="160" cy="232" rx="24" ry="17" fill="#d8914e"/><circle cx="170" cy="208" r="17" fill="#e6a662"/><ellipse cx="155" cy="203" rx="7" ry="13" fill="#9c5f2c" transform="rotate(25 155 203)"/><ellipse cx="186" cy="203" rx="7" ry="13" fill="#9c5f2c" transform="rotate(-25 186 203)"/><circle cx="164" cy="207" r="2.6" fill="${ink}"/><circle cx="176" cy="207" r="2.6" fill="${ink}"/><ellipse cx="170" cy="215" rx="4" ry="3" fill="${ink}"/></g>`;
  }

  const armsSvg = armPath(lp) + armPath(rp) + prop + hands;
  if (adult) head = `<g transform="translate(100 128) scale(.84) translate(-100 -128)">${head}</g>`;
  return `<g>${body}${head}${armsSvg}</g>`;
}

/* ---------- dream backdrops, 300 x 360 ---------- */
function scene(dream) {
  const sky = (c) => `<rect width="300" height="360" fill="${c}"/>`;
  const stars = (list) => list.map(([x, y, r], i) => star(x, y, r, '#fff', `twinkle t${i % 3}`)).join('');
  const s = {
    astronaut: () => sky('#1a2058') + stars([[30, 120, 7], [268, 108, 9], [52, 196, 5], [250, 210, 6], [22, 270, 6], [282, 280, 5]])
      + `<circle cx="248" cy="160" r="30" fill="#ff8a5c"/><ellipse cx="248" cy="160" rx="50" ry="11" fill="none" stroke="#ffc531" stroke-width="6" transform="rotate(-18 248 160)"/><circle cx="46" cy="156" r="22" fill="#e9ecff"/><circle cx="39" cy="150" r="5" fill="#c5cbee"/><ellipse cx="150" cy="388" rx="230" ry="66" fill="#c9cde8"/><circle cx="70" cy="340" r="12" fill="#adb3d6"/>`,
    pilot: () => sky('#7fd0ff') + cloud(20, 140, 1.1) + cloud(222, 210, .8) + cloud(10, 300, 1.4)
      + `<g transform="translate(232 132) rotate(-12)"><rect x="-38" y="-9" width="76" height="18" rx="9" fill="#fff"/><path d="M-6 0l-16 30h14l24-30ZM-6 0l-16-30h14l24 30ZM-34-6l-9-18h9l13 18Z" fill="#ff6b57"/></g><path d="M0 330q150-40 300 0v30H0Z" fill="#69c46d"/>`,
    doctor: () => sky('#c9f2ee') + `<rect x="18" y="112" width="74" height="86" rx="8" fill="#fff"/><path d="M55 112v86M18 155h74" stroke="#c9f2ee" stroke-width="6"/><rect x="208" y="120" width="76" height="58" rx="8" fill="#1d4b63"/><path d="M216 150h14l7-18 10 34 8-16h21" fill="none" stroke="#6dffb0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + heart(252, 232, 1.5) + heart(44, 246, 1) + `<rect y="312" width="300" height="48" fill="#8fd9d0"/>`,
    vet: () => sky('#bfe8ff') + cloud(30, 128, .9) + `<path d="M0 262q80-44 170 0t130-6v104H0Z" fill="#8fdb78"/><path d="M0 318q120-30 300 4v38H0Z" fill="#66c25d"/><g transform="translate(46 284)"><ellipse cx="0" cy="18" rx="17" ry="20" fill="#8a8fa8"/><circle r="15" fill="#9ca1ba"/><path d="M-14-6l2-17 11 9ZM14-6l-2-17-11 9Z" fill="#9ca1ba"/><circle cx="-5" cy="-1" r="2.4" fill="#222"/><circle cx="5" cy="-1" r="2.4" fill="#222"/></g>` + heart(256, 150, 1.3) + heart(234, 186, .8),
    teacher: () => sky('#ffe8b8') + `<rect x="18" y="104" width="264" height="150" rx="10" fill="#2f6b57" stroke="#a5713c" stroke-width="9"/><g fill="#fff" font-family="'Patrick Hand',cursive" font-size="34"><text x="36" y="148">A B C</text><text x="214" y="150">1 2 3</text><text x="40" y="232">2+2=4</text></g><g stroke="#ffe28a" stroke-width="3" fill="none"><circle cx="244" cy="214" r="12"/><ellipse cx="244" cy="214" rx="28" ry="9"/></g><rect y="306" width="300" height="54" fill="#d99a5b"/>`,
    chef: () => sky('#ffd9c2') + `<g stroke="#fff" stroke-width="3" opacity=".7"><path d="M0 130h300M0 180h300M0 230h300M60 100v170M150 100v170M240 100v170"/></g><rect x="14" y="250" width="70" height="46" rx="8" fill="#5a6488"/><rect x="6" y="246" width="86" height="10" rx="5" fill="#3f486b"/><path d="M34 232q-10-16 2-28M58 234q10-18-2-34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" class="steam"/><g transform="translate(252 262)"><path d="M-24 8h48l-7 32h-34Z" fill="#8a5cd6"/><circle cy="0" r="24" fill="#ff9ec4"/><circle cy="-16" r="15" fill="#ffb9d5"/><circle cy="-32" r="7" fill="#e8344e"/></g><rect y="296" width="300" height="64" fill="#b9754c"/>`,
    scientist: () => sky('#2b2266') + stars([[30, 130, 5], [270, 120, 6], [40, 240, 4]]) + `<g stroke="#8fe3ff" stroke-width="3" fill="none"><ellipse cx="244" cy="180" rx="38" ry="14"/><ellipse cx="244" cy="180" rx="38" ry="14" transform="rotate(60 244 180)"/><ellipse cx="244" cy="180" rx="38" ry="14" transform="rotate(120 244 180)"/></g><circle cx="244" cy="180" r="8" fill="#ff6b9d"/><rect x="12" y="196" width="80" height="8" rx="4" fill="#8d7ad6"/><path d="M24 196v-30h14v30Z" fill="#ff8a5c"/><path d="M50 196l8-32h10l8 32Z" fill="#6dffb0"/><rect y="306" width="300" height="54" fill="#4a3f94"/>`,
    footballer: () => sky('#23336e') + `<g fill="#ffe9a3">${[40, 260].map((x) => `<rect x="${x - 3}" y="124" width="6" height="90" fill="#8b93bd"/><rect x="${x - 22}" y="108" width="44" height="22" rx="5"/>`).join('')}</g><path d="M0 214h300v30H0Z" fill="#525c99"/><g fill="#ffd1d1">${Array.from({ length: 24 }, (_, i) => `<circle cx="${8 + i * 12.5}" cy="${i % 2 ? 222 : 232}" r="4"/>`).join('')}</g><rect y="244" width="300" height="116" fill="#3fae55"/><path d="M0 276h300v30H0Z" fill="#4cc064"/><path d="M62 312v-92h176v92" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/>`,
    night: () => sky('#232a68') + `<rect x="150" y="34" width="124" height="134" rx="12" fill="#10163f" stroke="#f4f1ea" stroke-width="9"/><path d="M212 34v134M150 101h124" stroke="#f4f1ea" stroke-width="5"/><circle cx="246" cy="66" r="17" fill="#ffe28a"/><circle cx="238" cy="60" r="15" fill="#10163f"/>` + stars([[176, 58, 7], [184, 136, 5], [250, 140, 6], [40, 60, 6], [86, 34, 4], [30, 140, 5]]) + `<rect y="270" width="300" height="90" fill="#4d55a0"/>`
  }[dream];
  return s();
}

function fitText(x, y, text, size, fill, max = 264) {
  const w = text.length * size * 0.54;
  const fit = w > max ? ` textLength="${max}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${size}" fill="${fill}" stroke="#1b1f3b" stroke-width="6" stroke-linejoin="round" paint-order="stroke"${fit}>${esc(text)}</text>`;
}

function wrap(text, max) {
  const lines = [''];
  text.split(/\s+/).forEach((w) => {
    const i = lines.length - 1;
    if ((lines[i] + ' ' + w).trim().length > max && lines[i]) lines.push(w);
    else lines[i] = (lines[i] + ' ' + w).trim();
  });
  return lines;
}

const svg = (vb, inner, label) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${inner}</svg>`;

function coverArt(c, dream = c.dream) {
  const d = DREAMS[dream];
  return svg('0 0 300 360',
    scene(dream)
    + `<g transform="translate(50 96) scale(1)">${kid({ ...c, dream, mouth: 'open' })}</g>`
    + fitText(150, 52, `${c.name}'s`, 40, '#ffc531')
    + fitText(150, 84, d.cover, 27, '#fff'),
    `${c.name}'s book cover: ${d.cover}`);
}

/* ---------- inside pages ---------- */
function caption(text) {
  const lines = wrap(text, 30);
  const h = 24 + lines.length * 21;
  const y = 350 - h;
  return `<rect x="12" y="${y}" width="276" height="${h}" rx="14" fill="#fff"/>`
    + lines.map((l, i) => `<text x="150" y="${y + 28 + i * 21}" text-anchor="middle" font-family="'Mukta',sans-serif" font-weight="600" font-size="17" fill="#1b1f3b">${esc(l)}</text>`).join('');
}
const fill = (t, n) => t.replace(/\{n\}/g, n);

function storyPages(c, words, age) {
  const d = DREAMS[c.dream];
  const paper = '<rect width="300" height="360" fill="#fdfbf4"/>';
  const hand = (lines, y, size, colour = '#2b3674', gap = 30) => lines.map((l, i) => `<text x="150" y="${y + i * gap}" text-anchor="middle" font-family="'Patrick Hand',cursive" font-size="${size}" fill="${colour}">${esc(l)}</text>`).join('');
  const pageSvg = (inner, label) => svg('0 0 300 360', inner, label);
  const art = (backdrop, k, text) => scene(backdrop) + `<g transform="translate(58 52) scale(.92)">${kid(k)}</g>` + caption(text);
  const night = fill(d.night, c.name), step = fill(d.step, c.name), brave = fill(d.brave, c.name);
  const meet = `Meet ${c.name}, the ${d.label}.`;
  return [
    { text: `${c.name}'s ${d.cover}`, art: coverArt(c) },
    { text: `For ${c.name}, with all our love.`, art: pageSvg(paper + heart(150, 116, 3.2) + hand(['This book belongs to'], 186, 24) + fitText(150, 232, c.name, 36, '#ffc531') + hand(['Dream big. We are watching,', 'and we are so proud.'], 278, 21, '#5a6488', 26), 'Dedication page') },
    { text: night, art: pageSvg(art('night', { ...c, dream: 'pyjama', lookX: 3, lookY: -4, mouth: 'wow' }, night), night) },
    { text: step, art: pageSvg(art(c.dream, { ...c, pose: 'wave' }, step), step) },
    { text: brave, art: pageSvg(art(c.dream, { ...c, pose: 'stand', lookY: -2 }, brave), brave) },
    { text: meet, art: pageSvg(art(c.dream, { ...c, pose: 'cheer', eyes: 'happy', mouth: 'open' }, meet), meet) },
    { text: `My dream, in my words: ${words}`, art: pageSvg(paper + hand(['My dream, in my words'], 52, 28, '#c2410c') + [118, 154, 190, 226].map((y) => `<path d="M30 ${y + 8}h240" stroke="#cfd8ee" stroke-width="2"/>`).join('') + hand(wrap(words, 24).slice(0, 4), 118, 24, '#1b1f3b', 36) + hand([`${c.name}, age ${age}`, '29 December 2026'], 288, 22, '#5a6488', 27), 'The child\'s own words') },
    { text: 'The end, and the beginning.', art: pageSvg('<rect width="300" height="360" fill="#2b3674"/>' + star(150, 130, 34, '#ffc531') + fitText(150, 222, 'The beginning.', 32, '#fff') + `<text x="150" y="330" text-anchor="middle" font-family="'Mukta',sans-serif" font-size="15" fill="#c9d2ff">My Dream Book</text>`, 'Back cover') }
  ];
}

/* ---------- hero: the book opens and the dream steps out ---------- */
function heroArt(c, dream) {
  const d = DREAMS[dream];
  const icons = [[150, 90], [500, 116], [512, 300], [168, 250]].map(([x, y], i) => `<g class="float f${i}">${i % 2 ? heart(x, y, 1.1, '#ff8fa3') : star(x, y, 15, '#ffc531')}</g>`).join('');
  const mini = `<g transform="translate(392 44) scale(.5)"><g class="float f1"><clipPath id="heroClip"><circle cx="150" cy="190" r="128"/></clipPath><g clip-path="url(#heroClip)">${scene(dream)}</g><circle cx="150" cy="190" r="128" fill="none" stroke="#fff" stroke-width="10"/></g></g>`;
  const left = 'M320 452Q244 412 150 436L126 500Q232 476 320 520Z';
  const right = 'M320 452Q396 412 490 436L514 500Q408 476 320 520Z';
  const lines = (dir) => [0, 1, 2].map((i) => `<path d="M${320 + dir * 34} ${458 + i * 13}q${dir * 56} ${-17} ${dir * 120} ${-8}" fill="none" stroke="#cdd4ee" stroke-width="4" stroke-linecap="round"/>`).join('');
  return svg('0 0 560 540',
    `<circle class="halo" cx="330" cy="230" r="178" fill="${d.tint}" opacity=".22"/><circle class="halo" cx="330" cy="230" r="128" fill="${d.tint}" opacity=".26"/>`
    + `<path class="beam" d="M236 458L150 96Q330 40 510 96L408 458Z" fill="#ffe9a3" opacity=".13"/>`
    + mini + icons
    + `<g class="rise" key="${dream}"><g class="bob" transform="translate(218 118)"><g transform="scale(1.34)">${kid({ ...c, dream, pose: 'cheer', mouth: 'open' })}</g></g></g>`
    + `<g class="openbook"><path d="M118 506Q232 480 320 528Q408 480 522 506L514 492Q408 470 320 514Q232 470 126 492Z" fill="#e0573f"/><path class="pageR" d="${right}" fill="#fdfbf4"/>${lines(1)}<g class="pageL"><path d="${left}" fill="#f1eee4"/>${lines(-1)}</g></g>`
    + `<g transform="translate(2 312) scale(.86)"><g class="reader">${kid({ skin: c.skin, hair: c.hair, hairColor: c.hairColor, dream: 'casual', shirt: '#ff6b57', pose: 'stand', mouth: 'wow', lookX: 4, lookY: -3 })}</g></g>`,
    `${c.name} watches a book open and sees ${c.name} as ${d.label.toLowerCase()}`);
}

/* ---------- the moments after it arrives ---------- */
function momentArt(c, which) {
  const floor = (col, f) => `<rect width="360" height="300" fill="${col}"/><rect y="244" width="360" height="56" fill="${f}"/>`;
  const me = { skin: c.skin, hair: c.hair, hairColor: c.hairColor };
  const at = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})">${kid(o)}</g>`;
  if (which === 'open') {
    return svg('0 0 360 300', floor('#ffe3a6', '#f0b765')
      + `<path class="beam" d="M148 196L70 20h220l-78 176Z" fill="#fff" opacity=".55"/>`
      + `<g class="hop">${at(80, 28, 1, { ...me, pose: 'hold', mouth: 'wow', lookY: 5 })}</g>`
      + `<g transform="translate(24 222)"><rect width="68" height="46" rx="5" fill="#c99562"/><path d="M0 0l-12-16h58l10 16Z" fill="#dbaa76"/><path d="M28 0h12v46H28Z" fill="#ff6b57"/></g>`
      + [[78, 80, 11], [282, 70, 14], [300, 162, 9], [60, 160, 8], [180, 20, 10]].map(([x, y, r], i) => star(x, y, r, '#ff8a3d', `twinkle t${i % 3}`)).join(''),
      `${c.name} opens the parcel and gasps at the book`);
  }
  if (which === 'parents') {
    return svg('0 0 360 300', floor('#ffd5dc', '#e58fa0')
      + at(-6, -50, 1.22, { skin: c.skin, hair: 'bun', hairColor: c.hairColor, shirt: '#8a5cd6', adult: true, eyes: 'happy', mouth: 'open', pose: 'stand' })
      + at(126, -50, 1.22, { skin: c.skin, hair: 'short', hairColor: c.hairColor, shirt: '#2fbf9b', adult: true, moustache: true, pose: 'stand', lookX: -4, lookY: 4 })
      + `<g class="hop">${at(104, 98, .76, { ...me, pose: 'hold', mouth: 'open', eyes: 'happy' })}</g>`
      + heart(176, 52, 1.6, '#ff4d67', 'float f0') + heart(48, 26, .9, '#ff4d67', 'float f2') + heart(312, 34, 1.1, '#ff4d67', 'float f1'),
      `${c.name} shows the book to proud parents`);
  }
  return svg('0 0 360 300', floor('#c8ecff', '#86cd7a') + cloud(30, 46, .8) + cloud(286, 62, .7)
    + at(2, 96, .74, { skin: SKINS[0], hair: 'pigtails', hairColor: HAIR_COLORS[1], shirt: '#ffb627', pose: 'cheer', mouth: 'open', lookX: 4 })
    + at(216, 96, .74, { skin: SKINS[3], hair: 'curly', hairColor: HAIR_COLORS[0], shirt: '#8a5cd6', pose: 'wave', mouth: 'wow', lookX: -4 })
    + `<g class="hop">${at(92, 48, .9, { ...me, pose: 'hold', mouth: 'open' })}</g>`
    + `<g class="float f1"><rect x="92" y="10" width="176" height="40" rx="20" fill="#fff"/><path d="M168 48l12 14 8-14Z" fill="#fff"/><text x="180" y="37" text-anchor="middle" font-family="'Patrick Hand',cursive" font-size="22" fill="#1b1f3b">Look, that's me!</text></g>`,
    `${c.name} shows the book to friends`);
}

/* ---------- four steps from name to doorstep ---------- */
function journeyArt(c, step) {
  const at = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})">${kid(o)}</g>`;
  const me = { skin: c.skin, hair: c.hair, hairColor: c.hairColor };
  if (step === 0) return svg('0 0 360 360', `<g transform="rotate(-5 180 180)"><rect x="72" y="38" width="216" height="270" rx="8" fill="#fff"/><rect x="86" y="52" width="188" height="206" fill="#bfe3ff"/><clipPath id="polClip"><rect x="86" y="52" width="188" height="206"/></clipPath><g clip-path="url(#polClip)">${at(80, 62, 1, { ...me, pose: 'wave', mouth: 'open' })}</g>` + `<text x="180" y="291" text-anchor="middle" font-family="'Patrick Hand',cursive" font-size="28" fill="#1b1f3b">${esc(c.name)}</text></g>`);
  if (step === 1) return svg('0 0 360 360', `<circle cx="180" cy="180" r="150" fill="${DREAMS[c.dream].tint}" opacity=".3"/>` + at(55, 25, 1.25, { ...me, dream: c.dream, pose: 'cheer', mouth: 'open' }) + star(56, 80, 16, '#ffc531', 'twinkle t0') + star(310, 120, 20, '#ffc531', 'twinkle t1') + star(296, 290, 12, '#ffc531', 'twinkle t2'));
  if (step === 2) return svg('0 0 360 360', `<ellipse cx="184" cy="332" rx="130" ry="16" fill="rgba(0,0,0,.18)"/><g transform="translate(84 40)"><rect x="12" y="8" width="200" height="270" rx="8" fill="#e6e1d3"/><clipPath id="bookClip"><rect width="200" height="270"/></clipPath><g clip-path="url(#bookClip)"><g transform="translate(-12.5 0) scale(.75)">${coverArt(c).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></g><rect width="12" height="270" fill="rgba(0,0,0,.18)"/></g>`);
  return svg('0 0 360 360', `<rect x="96" y="24" width="168" height="296" rx="6" fill="#2f6b9a"/><rect x="112" y="42" width="136" height="100" rx="4" fill="#3b82b8"/><rect x="112" y="158" width="136" height="140" rx="4" fill="#3b82b8"/><circle cx="240" cy="190" r="7" fill="#ffc531"/><rect y="320" width="360" height="40" fill="#b9754c"/><g class="hop"><rect x="122" y="238" width="140" height="92" rx="8" fill="#dbaa76"/><path d="M180 238h24v92h-24Z" fill="#ff6b57"/><rect x="134" y="270" width="112" height="34" rx="5" fill="#fff"/><text x="190" y="293" text-anchor="middle" font-family="'Patrick Hand',cursive" font-size="20" fill="#1b1f3b">For ${esc(c.name)}</text></g>` + heart(70, 150, 1.5, '#ff4d67', 'float f0') + heart(300, 210, 1.1, '#ff4d67', 'float f2'));
}
