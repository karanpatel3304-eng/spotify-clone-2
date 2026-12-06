/* =========================================================
   Spotify-style web player — learning project
   Audio: royalty-free SoundHelix demo tracks. Artists/titles are fictional.
   ========================================================= */

// ---------- Icons ----------
const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  logo: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#1ed760"/><path fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="M5.5 9.2c4.2-1.2 9.2-.8 13 1.4M6.4 12.6c3.4-.9 7-.6 10.2 1.1M7.2 15.8c2.6-.6 5.2-.4 7.6.8"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M12 2.7 2.5 10v11.3H9.6v-6.5h4.8v6.5h7.1V10L12 2.7z"/></svg>',
  search: `<svg viewBox="0 0 24 24"><g ${S}><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></g></svg>`,
  browse: `<svg viewBox="0 0 24 24"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h14V5H5zm3 2h8v2H8V7zm0 4h8v2H8v-2zm0 4h5v2H8v-2z"/></svg>`,
  library: '<svg viewBox="0 0 24 24"><path d="M3 3h2.2v18H3zM8.4 3h2.2v18H8.4zM14.2 4.4l2.1-.6 4.7 17-2.1.6z"/></svg>',
  plus: `<svg viewBox="0 0 24 24"><g ${S}><path d="M12 5v14M5 12h14"/></g></svg>`,
  back: `<svg viewBox="0 0 24 24"><g ${S}><path d="M15 5l-7 7 7 7"/></g></svg>`,
  forward: `<svg viewBox="0 0 24 24"><g ${S}><path d="M9 5l7 7-7 7"/></g></svg>`,
  play: '<svg viewBox="0 0 24 24"><path d="M7.5 4.6v14.8a1 1 0 0 0 1.5.9l12-7.4a1 1 0 0 0 0-1.8L9 3.7a1 1 0 0 0-1.5.9z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M5.5 3.5h4.2v17H5.5zM14.3 3.5h4.2v17h-4.2z"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M5 4.6v14.8a1 1 0 0 0 1.5.9l11-7.4a1 1 0 0 0 0-1.8l-11-7.4A1 1 0 0 0 5 4.6zM17.5 4h2.2v16h-2.2z"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M19 4.6v14.8a1 1 0 0 1-1.5.9l-11-7.4a1 1 0 0 1 0-1.8l11-7.4A1 1 0 0 1 19 4.6zM4.3 4h2.2v16H4.3z"/></svg>',
  shuffle: `<svg viewBox="0 0 24 24"><g ${S}><path d="M16 3h5v5M21 3 4 20M21 16v5h-5M15 15l6 6M4 4l5 5"/></g></svg>`,
  repeat: `<svg viewBox="0 0 24 24"><g ${S}><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></g></svg>`,
  repeat1: `<svg viewBox="0 0 24 24"><g ${S}><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3M11 10l1.5-1v6"/></g></svg>`,
  heart: `<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 20.5s-8.2-5.2-8.2-11A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.2 2.6c0 5.8-8.2 11-8.2 11z"/></svg>`,
  heartOn: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-8.2-5.2-8.2-11A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.2 2.6c0 5.8-8.2 11-8.2 11z"/></svg>',
  queue: `<svg viewBox="0 0 24 24"><g ${S}><path d="M3 6h13M3 12h9M3 18h7"/><path d="M15 14v6l5-3z" fill="currentColor"/></g></svg>`,
  npview: `<svg viewBox="0 0 24 24"><g ${S}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16"/></g></svg>`,
  volume: `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path ${S} d="M16 8.5a5 5 0 0 1 0 7M18.7 5.8a9 9 0 0 1 0 12.4"/></svg>`,
  volLow: `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path ${S} d="M16 8.5a5 5 0 0 1 0 7"/></svg>`,
  mute: `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path ${S} d="M16 9l5 6M21 9l-5 6"/></svg>`,
  fullscreen: `<svg viewBox="0 0 24 24"><g ${S}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></g></svg>`,
  dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  clock: `<svg viewBox="0 0 24 24"><g ${S}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></svg>`,
  verified: '<svg viewBox="0 0 24 24"><path d="M12 1.5l2.6 2 3.2-.2 1.1 3 2.7 1.8-1 3.1 1 3.1-2.7 1.8-1.1 3-3.2-.2-2.6 2-2.6-2-3.2.2-1.1-3L2.4 15l1-3.1-1-3.1L5.1 7l1.1-3 3.2.2z" fill="#4cb3ff"/><path d="M8 12.2l2.8 2.8L16.2 9.6" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: `<svg viewBox="0 0 24 24"><g ${S}><path d="M6 6l12 12M18 6 6 18"/></g></svg>`,
};
const ic = n => ICONS[n] || "";
document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = ic(el.dataset.icon));

// ---------- Data ----------
const SH = n => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`;
const LANG_LABEL = { en: "English", hi: "Hindi", mix: "Hindi + English" };

const ARTISTS = [
  { id: "a1", name: "Nova Lane",     lang: "en", hue: 285, listeners: 4812093, bio: "Nova Lane makes neon-soaked synth pop built for night drives and empty highways." },
  { id: "a2", name: "Echo Harbor",   lang: "en", hue: 35,  listeners: 3120455, bio: "Echo Harbor's warm, acoustic-leaning sound has soundtracked a thousand lazy Sundays." },
  { id: "a3", name: "Juniper Skies", lang: "en", hue: 190, listeners: 2210877, bio: "Dream-pop trio Juniper Skies layers hazy guitars over tidal rhythms." },
  { id: "a4", name: "Monsoon Raga",  lang: "hi", hue: 160, listeners: 5304112, bio: "बारिश और रागों से बना संगीत — Monsoon Raga blends classical ragas with modern production." },
  { id: "a5", name: "Surmayi",       lang: "hi", hue: 10,  listeners: 3890540, bio: "Surmayi writes late-night Hindi ballads about journeys, distance and coming home." },
  { id: "a6", name: "Dhun Express",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
{ id: "a7", name:"Zeeshan Ali,Yuvraj Tung ",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
{ id: "a8", name:"shaswat sachdev ",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
{ id: "a9", name:"Darshan Raval ",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
{ id: "a10", name:"Monali Thakur,Amit Trivedi ",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
{ id: "a11", name:"shanzy shawl ",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
{ id: "a12", name:"Lana Del Rey ",  lang: "hi", hue: 320, listeners: 2745300, bio: "Dhun Express is an upbeat Hindi pop collective known for catchy, feel-good hooks." },
];
const ALBUMS = [
  { id: "al1", title: "Night Drive",  artist: "a1", year: 2025, lang: "en", hue: 285, songs: [1, 2] },
  { id: "al2", title: "Sunday Light", artist: "a2", year: 2024, lang: "en", hue: 35,  songs: [3, 4] },
  { id: "al3", title: "Signal",       artist: "a3", year: 2026, lang: "en", hue: 190, songs: [5, 6] },
  { id: "al4", title: "Baarish",      artist: "a4", year: 2025, lang: "hi", hue: 160, songs: [7, 8] },
  { id: "al5", title: "Safarnama",    artist: "a5", year: 2024, lang: "hi", hue: 10,  songs: [9, 10] },
  { id: "al6", title: "Dil Ki Dhun",  artist: "a6", year: 2026, lang: "hi", hue: 320, songs: [11, 12] },
{ id: "al7", title: "Ishqa Ve",  artist: "a7", year: 2026, lang: "hi", hue: 320, songs: [13] },
{ id: "al8", title: "Dhurandhar",  artist: "a8", year: 2026, lang: "hi", hue: 320, songs: [14] },
{ id: "al9", title: "Mahiye Jinna Sohna",  artist: "a9", year: 2026, lang: "hi", hue: 320, songs: [15] },
{ id: "al10", title: "Sawar Loon",  artist: "a10", year: 2026, lang: "hi", hue: 320, songs: [16] },
{ id: "al11", title: "Chalre Chalre Waal",  artist: "a11", year: 2026, lang: "hi", hue: 320, songs: [17] },
{ id: "al12", title: "Say Yes to Heaven",  artist: "a12", year: 2026, lang: "en", hue: 320, songs: [18] },
];
const SONGS = [
  { id: 1, title: "Neon Skyline", artist: "a1", album: "al1", lang: "en", plays: 98234120, src: SH(1) },
  { id: 2, title: "Midnight Circuit", artist: "a1", album: "al1", lang: "en", plays: 45120331, src: SH(2) },
  { id: 3, title: "Golden Hour", artist: "a2", album: "al2", lang: "en", plays: 76310450, src: SH(3) },
  { id: 4, title: "Paper Planes", artist: "a2", album: "al2", lang: "en", plays: 31245002, src: SH(4) },
  { id: 5, title: "Static Bloom", artist: "a3", album: "al3", lang: "en", plays: 22984100, src: SH(5) },
  { id: 6, title: "Low Tide", artist: "a3", album: "al3", lang: "en", plays: 18340990, src: SH(6) },
  { id: 7, title: "Baarish Ki Shaam", artist: "a4", album: "al4", lang: "hi", plays: 120450980, src: SH(7) },
  { id: 8, title: "Chaand Tale", artist: "a4", album: "al4", lang: "hi", plays: 64321009, src: SH(8) },
  { id: 9, title: "Raat Ka Safar", artist: "a5", album: "al5", lang: "hi", plays: 88120540, src: SH(9) },
  { id: 10, title: "Ek Pal Ka Sapna", artist: "a5", album: "al5", lang: "hi", plays: 41990321, src: SH(10) },
  { id: 11, title: "Dil Ki Baat", artist: "a6", album: "al6", lang: "hi", plays: 70339800, src: SH(11) },
  { id: 12, title: "Sapno Ka Shehar", artist: "a6", album: "al6", lang: "hi", plays: 29008844, src: SH(12) },

  { id: 13, title: "Ishqa Ve", artist: "a7", album: "al7", lang: "hi", plays: 1000, src: "songs/song3.mp3", image: "assets/card3img.jpeg" },
  { id: 14, title: "Dhurandhar", artist: "a8", album: "al8", lang: "hi", plays: 1000, src: "songs/song2.mp3", image: "assets/card4img.jpeg" },
  { id: 15, title: "Mahiye Jinna Sohna", artist: "a9", album: "al9", lang: "hi", plays: 1000, src: "songs/song1.mp3", image: "assets/card2img.jpeg" },
  { id: 16, title: "Sawar Loon", artist: "a10", album: "al10", lang: "hi", plays: 1000, src: "songs/song4.mp3", image: "assets/card5img.jpeg" },
  { id: 17, title: "Chalre Chalre Waal", artist: "a11", album: "al11", lang: "hi", plays: 1000, src: "songs/song6.mp3", image: "assets/card6img.jpeg" },
  { id: 18, title: "Say Yes to Heaven", artist: "a12", album: "al12", lang: "en", plays: 1000, src: "songs/song7.mp3", image: "assets/card8img.jpeg" }
];
const PLAYLISTS = [
  { id: "liked",   name: "Liked Songs",    lang: "mix", hue: 255, dynamic: true, desc: "" },
  { id: "hinglish", name: "Hinglish Mix",  lang: "mix", hue: 330, desc: "Hindi and English, back to back.", songs: [1, 7, 3, 9, 5, 11, 2, 8, 4, 10, 6, 12] },
  { id: "hits_hi", name: "Hindi Hits",     lang: "hi",  hue: 12,  desc: "Today's top Hindi songs.", songs: [7, 9, 11, 8, 10, 12] },
  { id: "hits_en", name: "English Hits",   lang: "en",  hue: 215, desc: "Today's top English songs.", songs: [1, 3, 5, 2, 4, 6] },
  { id: "chill",   name: "Chill Vibes",    lang: "mix", hue: 190, desc: "Easy tempo for focus and calm — Hindi and English.", songs: [3, 4, 6, 9, 10] },
  { id: "night",   name: "After Dark",     lang: "mix", hue: 275, desc: "Neon lights, empty roads, two languages.", songs: [1, 2, 9, 12] },
  { id: "monsoon", name: "Monsoon Mood",   lang: "hi",  hue: 150, desc: "बारिश के गाने — rainy-day Hindi favourites.", songs: [7, 8, 10] },
  { id: "discover", name: "Discover Weekly", lang: "mix", hue: 45, desc: "Your weekly mixtape of fresh music.", songs: [5, 12, 4, 8, 6, 11] },
];

// ---------- Persistence & state ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const audio = document.getElementById("audio");
const state = {
  queue: [], index: -1, ctx: null,
  shuffle: false, repeat: "off",
  liked: load("sc_liked", [7, 1]),
  following: new Set(load("sc_following", ["a1", "a4"])),
  savedAlbums: new Set(load("sc_albums", ["al1", "al4"])),
  userPls: load("sc_userpls", []),
  recent: load("sc_recent", []),
  lang: "all",
  q: "",
  hist: [], pos: -1,
  right: false, rightMode: "np",
  selected: null,
  ctxStore: {},
  lastVol: 0.7,
  speed: 1, sleepOn: false, sleepMin: 0, sleepEnd: false, sleepT: null,
  sort: {}, filt: {},
};

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const artist = id => ARTISTS.find(a => a.id === id);
const album = id => ALBUMS.find(a => a.id === id);
const song = id => SONGS.find(s => s.id === id);
const userPl = id => state.userPls.find(p => p.id === id);
const isLiked = id => state.liked.includes(id);
const curId = () => state.queue[state.index];
const isPlaying = () => !audio.paused;
const inLang = l => state.lang === "all" || l === state.lang || l === "mix";
const num = n => n.toLocaleString("en-US");
const fmt = t => { if (!isFinite(t)) return "0:00"; const m = Math.floor(t / 60), s = Math.floor(t % 60); return `${m}:${String(s).padStart(2, "0")}`; };
const grad = h => `linear-gradient(135deg, hsl(${h},65%,48%), hsl(${(h + 45) % 360},70%,28%))`;
const dateAdded = id => new Date(2026, 10, 30 - id * 4).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// ---------- Generative artwork ----------
// Each album/playlist gets its own poster-style SVG cover, built in code (no images, works offline).
const STYLE = {
  "Night Drive": "grid", "Sunday Light": "sunset", "Signal": "rings", "Baarish": "rain", "Safarnama": "waves", "Dil Ki Dhun": "geo",
  "Hinglish Mix": "blobs", "Hindi Hits": "stripes", "English Hits": "geo", "Chill Vibes": "waves",
  "After Dark": "moon", "Monsoon Mood": "rain", "Discover Weekly": "rings",
};
const hashStr = str => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const artCache = new Map();

function artSVG(style, hue, label) {
  const r = rng(hashStr(label + style));
  const H = x => (hue + x + 360) % 360;
  const a = `hsl(${H(0)},80%,58%)`, b = `hsl(${H(35)},85%,38%)`, c = `hsl(${H(170)},75%,68%)`,
        d = `hsl(${H(0)},55%,11%)`, l = `hsl(${H(15)},95%,88%)`, m = `hsl(${H(300)},80%,55%)`;
  let g = "";
  const defs = [`<filter id="n" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`];
  switch (style) {
    case "grid": {
      defs.push(`<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${m}"/></linearGradient><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/><circle cx="100" cy="92" r="50" fill="url(#s)"/>`;
      for (let i = 0; i < 6; i++) g += `<rect x="40" y="${96 + i * 7}" width="120" height="${1 + i * .7}" fill="${d}"/>`;
      g += `<rect y="110" width="200" height="90" fill="${d}"/>`;
      for (let i = -9; i <= 9; i++) g += `<line x1="${100 + i * 6}" y1="110" x2="${100 + i * 46}" y2="200" stroke="${a}" stroke-width="1.2" opacity=".85"/>`;
      for (let i = 0; i < 7; i++) { const y = 110 + Math.pow(i / 6, 2) * 90; g += `<line x1="0" y1="${y}" x2="200" y2="${y}" stroke="${a}" stroke-width="1.2" opacity=".85"/>`; }
      break;
    }
    case "sunset": {
      defs.push(`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H(25) && `hsl(${H(25)},90%,72%)`}"/><stop offset=".7" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/><circle cx="100" cy="105" r="42" fill="${l}" opacity=".95"/>`;
      [[b, 135], [`hsl(${H(10)},60%,22%)`, 155], [d, 175]].forEach(([col, base], k) => {
        let pts = "0,200 "; for (let x = 0; x <= 200; x += 25) pts += `${x},${base - r() * (30 - k * 6)} `; g += `<polygon points="${pts}200,200" fill="${col}"/>`;
      });
      break;
    }
    case "rings": {
      g += `<rect width="200" height="200" fill="${d}"/>`;
      const cols = [a, l, b, m, c, d, a];
      const cx = 80 + r() * 40, cy = 80 + r() * 40;
      for (let i = 0; i < 7; i++) g += `<circle cx="${cx + i * 2}" cy="${cy - i * 2}" r="${125 - i * 17}" fill="${cols[i]}"/>`;
      break;
    }
    case "rain": {
      defs.push(`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="mo"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/><circle cx="145" cy="48" r="60" fill="url(#mo)" opacity=".5"/><circle cx="145" cy="48" r="22" fill="${l}"/><circle cx="154" cy="42" r="20" fill="${d}" opacity=".18"/>`;
      for (let i = 0; i < 46; i++) { const x = r() * 220 - 10, y = r() * 170, len = 10 + r() * 22; g += `<line x1="${x}" y1="${y}" x2="${x - len * .25}" y2="${y + len}" stroke="${c}" stroke-width="${.8 + r()}" opacity="${.25 + r() * .5}" stroke-linecap="round"/>`; }
      for (let i = 0; i < 4; i++) g += `<ellipse cx="${30 + r() * 140}" cy="${178 + r() * 14}" rx="${10 + r() * 18}" ry="${2 + r() * 3}" fill="none" stroke="${c}" stroke-width="1" opacity=".6"/>`;
      break;
    }
    case "waves": {
      defs.push(`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${c}"/></linearGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/><circle cx="${60 + r() * 80}" cy="55" r="26" fill="${m}" opacity=".9"/>`;
      const cols = [c, a, m, b, `hsl(${H(10)},60%,22%)`, d];
      for (let i = 0; i < 6; i++) { const y = 80 + i * 20, amp = 8 + r() * 14; g += `<path d="M0 ${y} Q 25 ${y - amp} 50 ${y} T 100 ${y} T 150 ${y} T 200 ${y} V200 H0Z" fill="${cols[i]}"/>`; }
      break;
    }
    case "geo": {
      g += `<rect width="200" height="200" fill="${l}"/>`;
      const shapes = [
        (x, y, col) => `<circle cx="${x + 50}" cy="${y + 50}" r="44" fill="${col}"/>`,
        (x, y, col) => `<path d="M${x} ${y + 100} A100 100 0 0 1 ${x + 100} ${y} V${y + 100}Z" fill="${col}"/>`,
        (x, y, col) => `<rect x="${x + 8}" y="${y + 8}" width="84" height="84" fill="${col}"/>`,
        (x, y, col) => `<path d="M${x} ${y + 100} L${x + 50} ${y + 6} L${x + 100} ${y + 100}Z" fill="${col}"/>`,
        (x, y, col) => `<path d="M${x} ${y + 50} A50 50 0 0 1 ${x + 100} ${y + 50}Z" fill="${col}"/>`,
      ];
      const cols = [a, b, m, c, d];
      [[0, 0], [100, 0], [0, 100], [100, 100]].forEach(([x, y], k) => {
        g += `<rect x="${x}" y="${y}" width="100" height="100" fill="${cols[(k + (r() * 5 | 0)) % 5]}" opacity=".35"/>`;
        g += shapes[r() * 5 | 0](x, y, cols[(k * 2 + (r() * 5 | 0)) % 5]);
      });
      break;
    }
    case "blobs": {
      defs.push(`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/>`;
      const cols = [a, c, m, l, b];
      for (let i = 0; i < 6; i++) g += `<circle cx="${r() * 200}" cy="${r() * 200}" r="${34 + r() * 50}" fill="${cols[i % 5]}" opacity=".55" style="mix-blend-mode:screen"/>`;
      g += `<circle cx="100" cy="100" r="70" fill="none" stroke="${l}" stroke-width="1" opacity=".5"/>`;
      break;
    }
    case "stripes": {
      g += `<rect width="200" height="200" fill="${a}"/><g transform="rotate(-35 100 100)">`;
      const cols = [b, c, l, m, d];
      for (let i = 0; i < 9; i++) g += `<rect x="-60" y="${-30 + i * 28}" width="320" height="${10 + r() * 14}" fill="${cols[i % 5]}"/>`;
      g += `</g><circle cx="${70 + r() * 60}" cy="${70 + r() * 60}" r="38" fill="${m}"/><circle cx="${70 + r() * 60}" cy="${70 + r() * 60}" r="18" fill="${l}"/>`;
      break;
    }
    case "moon": {
      defs.push(`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/>`;
      for (let i = 0; i < 40; i++) g += `<circle cx="${r() * 200}" cy="${r() * 150}" r="${.5 + r() * 1.3}" fill="#fff" opacity="${.3 + r() * .7}"/>`;
      g += `<circle cx="100" cy="100" r="46" fill="${l}"/><circle cx="118" cy="90" r="42" fill="${d}"/>`;
      g += `<path d="M0 170 Q50 140 100 165 T200 150 V200 H0Z" fill="${d}"/><path d="M0 185 Q60 165 120 182 T200 175 V200 H0Z" fill="#000" opacity=".5"/>`;
      break;
    }
    default: { // monogram (artists)
      defs.push(`<radialGradient id="bg" cx=".3" cy=".25" r="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${d}"/></radialGradient>`);
      g += `<rect width="200" height="200" fill="url(#bg)"/><circle cx="165" cy="40" r="55" fill="${m}" opacity=".35"/><circle cx="30" cy="170" r="60" fill="${c}" opacity=".25"/>`;
      g += `<text x="100" y="138" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="800" font-size="118" fill="#fff" opacity=".92">${esc((label || "?")[0].toUpperCase())}</text>`;
    }
  }
  if (style !== "monogram" && label) {
    const t = esc(label.toUpperCase().slice(0, 18));
    g += `<rect x="0" y="168" width="200" height="32" fill="#000" opacity=".28"/><text x="10" y="189" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="13" letter-spacing="1.5" fill="#fff">${t}</text>`;
  }
  g += `<rect width="200" height="200" filter="url(#n)" opacity=".22" style="mix-blend-mode:overlay"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><defs>${defs.join("")}</defs>${g}</svg>`;
}
function artURL(style, hue, label) {
  const k = `${style}|${hue}|${label}`;
  if (!artCache.has(k)) artCache.set(k, `url('data:image/svg+xml,${encodeURIComponent(artSVG(style, hue, label)).replace(/'/g, "%27")}')`);
  return artCache.get(k);
}
const styleFor = (label, round) => round ? "monogram" : (STYLE[label] || "blobs");
const songArt = (s, al) => s.image
  ? `url("${s.image}") center/cover`
  : `${artURL(styleFor(al.title), al.hue, al.title)} center/cover`;

function coverEl(cls, hue, label, opts = {}) {
  if (opts.liked) return `<div class="cover ${cls} liked-cover${opts.round ? " round" : ""}">${ic("heartOn")}</div>`;
  if (opts.image) return `<div class="cover ${cls}${opts.round ? " round" : ""}" style="background:url(&quot;${esc(opts.image)}&quot;) center/cover"></div>`;
  const st = styleFor(label, opts.round || cls.includes("round"));
  return `<div class="cover ${cls}${opts.round ? " round" : ""}" style="background:${artURL(st, hue, label)} center/cover"></div>`;
}

function setRange(el) { el.style.setProperty("--p", `${(el.value - el.min) / (el.max - el.min) * 100}%`); }

// Resolve a "collection" route to a common shape.
function col(route) {
  const [kind, id] = route.split(":");
  if (kind === "al") {
    const a = album(id);
    return { kind: "Album", route, title: a.title, hue: a.hue, ids: a.songs, artistId: a.artist, year: a.year, lang: a.lang, desc: "" };
  }
  if (kind === "pl") {
    if (id === "liked") return { kind: "Playlist", route, title: "Liked Songs", hue: 255, ids: [...state.liked], liked: true, owner: "You", desc: "" };
    const up = userPl(id);
    if (up) return { kind: "Playlist", route, title: up.name, hue: up.hue, ids: up.songs, owner: "You", desc: "", user: true };
    const p = PLAYLISTS.find(p => p.id === id);
    return { kind: "Playlist", route, title: p.name, hue: p.hue, ids: p.songs, owner: "Spotify Clone", desc: p.desc, lang: p.lang };
  }
  if (kind === "artist") {
    const a = artist(id);
    return { kind: "Artist", route, title: a.name, hue: a.hue, ids: SONGS.filter(s => s.artist === id).map(s => s.id) };
  }
}

// ---------- Router ----------
function go(route, push = true) {
  if (push) {
    if (state.hist[state.pos] === route) { /* same page */ }
    else { state.hist = state.hist.slice(0, state.pos + 1); state.hist.push(route); state.pos++; }
  }
  state.route = route;
  if (!route.startsWith("search")) { /* keep query but don't show */ }
  $("homeBtn").classList.toggle("active", route === "home");
  $("browseBtn").classList.toggle("active", route === "search");
  $("backBtn").classList.toggle("disabled", state.pos <= 0);
  $("fwdBtn").classList.toggle("disabled", state.pos >= state.hist.length - 1);
  renderView();
  $("main").scrollTop = 0;
  updateNavScroll();
  renderLibrary();
}
const back = () => { if (state.pos > 0) { state.pos--; go(state.hist[state.pos], false); } };
const fwd = () => { if (state.pos < state.hist.length - 1) { state.pos++; go(state.hist[state.pos], false); } };

function renderView() {
  const r = state.route || "home";
  const main = $("main");
  main.style.setProperty("--hdr", "#3a3a4a");
  $("navTitle").innerHTML = "";
  main.classList.remove("has-entity");
  const v = $("view");
  if (r === "home") v.innerHTML = homeHTML();
  else if (r === "search") v.innerHTML = searchHTML();
  else if (r === "queue") v.innerHTML = queuePageHTML();
  else if (r === "videos") v.innerHTML = videosHTML();
  else if (r.startsWith("artist:")) v.innerHTML = artistHTML(r);
  else { const sp = sitePage(r); v.innerHTML = sp !== null ? sp : collectionHTML(r); }
  syncUI();
}

function setHeader(hue, titleHTML) {
  const c = `hsl(${hue},45%,32%)`;
  $("main").style.setProperty("--hdr", c);
  $("main").style.setProperty("--navbg", c);
  $("navTitle").innerHTML = titleHTML || "";
  $("main").classList.toggle("has-entity", !!titleHTML);
}

// ---------- Shared pieces ----------
function langChips() {
  return `<div class="home-chips">` + [["all", "All"], ["en", "English"], ["hi", "Hindi"]]
    .map(([k, l]) => `<button class="chip ${state.lang === k ? "on" : ""}" data-lang="${k}">${l}</button>`).join("") + `</div>`;
}

function shelf(title, inner, more) {
  return `<section><div class="shelf-head"><h2>${title}</h2>${more ? `<a data-go="${more}">Show all</a>` : ""}</div>${inner}</section>`;
}

function collCard(route) {
  const c = col(route);
  const sub = c.kind === "Album" ? `${c.year} • ${artist(c.artistId).name}` : (c.desc || `By ${c.owner}`);
  return `<div class="card" data-go="${route}">
    <div class="cover-wrap">${coverEl("fill", c.hue, c.title, { liked: c.liked })}
      <button class="fab" data-playcol="${route}">${ic("play")}</button></div>
    <div class="c-title">${esc(c.title)}</div><div class="c-sub">${esc(sub)}</div></div>`;
}
function artistCard(a) {
  return `<div class="card artist" data-go="artist:${a.id}">
    <div class="cover-wrap">${coverEl("fill round", a.hue, a.name, { round: true })}
      <button class="fab" data-playcol="artist:${a.id}">${ic("play")}</button></div>
    <div class="c-title">${esc(a.name)}</div><div class="c-sub">Artist • ${LANG_LABEL[a.lang]}</div></div>`;
}

function trackTable(ids, ctx, o = {}) {
  const { albumCol = true, dateCol = true, head = true, compact = false } = o;
  state.ctxStore[ctx] = ids;
  const cls = `tracks${albumCol ? "" : " no-album"}${albumCol && !dateCol ? " no-date" : ""}`;
  let h = `<div class="${cls}">`;
  if (head) h += `<div class="t-row t-head"><span class="col-num">#</span><span>Title</span><span class="col-album">Album</span><span class="col-date">Date added</span><span class="col-dur">${ic("clock")}</span></div>`;
  h += ids.map((id, i) => {
    const s = song(id), a = artist(s.artist), al = album(s.album);
    return `<div class="t-row${compact ? " compact" : ""}" data-song="${id}" data-ctx="${ctx}">
      <span class="col-num"><span class="num">${i + 1}</span><span class="eq"><i></i><i></i><i></i><i></i></span><button class="pbtn" data-rowplay>${ic("play")}</button></span>
      <div class="col-title">${coverEl("s40", al.hue, al.title)}
        <div style="min-width:0"><div class="t-title">${esc(s.title)}</div>
        <div class="t-artist"><a data-go="artist:${a.id}">${esc(a.name)}</a></div></div></div>
      <span class="col-album"><a data-go="al:${al.id}">${esc(al.title)}</a></span>
      <span class="col-date">${dateAdded(id)}</span>
      <div class="col-dur"><button class="like ${isLiked(id) ? "on" : ""}" data-like="${id}">${ic(isLiked(id) ? "heartOn" : "heart")}</button>
        <span class="dur" data-dur="${id}">${s.dur ? fmt(s.dur) : "–:––"}</span>
        <button class="more" data-more="${id}">${ic("dots")}</button></div>
    </div>`;
  }).join("");
  return h + "</div>";
}

// ---------- Home ----------
function homeHTML() {
  const h = new Date().getHours();
  const greet = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const pls = PLAYLISTS.filter(p => !p.dynamic && inLang(p.lang)).map(p => "pl:" + p.id);
  const albs = ALBUMS.filter(a => inLang(a.lang)).map(a => "al:" + a.id);
  const arts = ARTISTS.filter(a => inLang(a.lang));
  const shortcuts = ["pl:liked", ...state.userPls.map(p => "pl:" + p.id), ...pls.slice(0, 4), ...albs.slice(0, 3)].slice(0, 8);
  const recent = state.recent.filter(r => { try { col(r); return true; } catch { return false; } }).slice(0, 7);
  const popular = SONGS.filter(s => inLang(s.lang)).sort((a, b) => b.plays - a.plays).slice(0, 5).map(s => s.id);

  return `<h1 class="page" style="margin-top:0;display:none">${greet}</h1>${langChips()}<div class="home-chips quick">${[["podcasts", "Podcasts"], ["radio", "Radio"], ["videos", "Videos"]].map(([r, l]) => `<a class="chip" data-go="${r}">${l}</a>`).join("")}</div>
    <div class="shortcuts">${shortcuts.map(r => {
      const c = col(r);
      return `<div class="shortcut" data-go="${r}">${coverEl("s56", c.hue, c.title, { liked: c.liked })}<span class="name">${esc(c.title)}</span><button class="fab" data-playcol="${r}">${ic("play")}</button></div>`;
    }).join("")}</div>
    ${recent.length ? shelf("Recently played", `<div class="cards one-row">${recent.map(r => r.startsWith("artist:") ? artistCard(artist(r.split(":")[1])) : collCard(r)).join("")}</div>`) : ""}
    ${shelf("Made for you", `<div class="cards one-row">${pls.map(collCard).join("")}</div>`)}
    ${shelf("Popular artists", `<div class="cards one-row">${arts.map(artistCard).join("")}</div>`)}
    ${shelf("Popular albums", `<div class="cards one-row">${albs.map(collCard).join("")}</div>`)}
    ${state.lang !== "en" ? shelf("Latest Hindi songs", `<div class="cards one-row">${LATEST_HINDI.map(videoCard).join("")}</div>`, "videos") : ""}
    ${shelf("Music videos", `<div class="cards one-row">${allVideos().filter(v => !v.latest && inLang(v.lang || "mix")).map(videoCard).join("")}</div>`, "videos")}
    ${shelf("Trending now", trackTable(popular, "home-trending", { head: false, albumCol: false }))}`;
}

// ---------- Search ----------
const CATS = [
  ["Hindi", "hindi", "#e8115b"], ["English", "english", "#1e3264"], ["Hinglish Mix", "pl:hinglish", "#8d67ab"],
  ["Chill", "pl:chill", "#477d95"], ["After Dark", "pl:night", "#7358ff"], ["Monsoon", "pl:monsoon", "#148a08"],
  ["Discover", "pl:discover", "#e1118c"], ["Pop", "pop", "#dc148c"], ["Indie", "indie", "#ba5d07"],
  ["Romance", "romance", "#e13300"], ["Focus", "focus", "#503750"], ["Workout", "workout", "#af2896"],
];
function searchHTML() {
  const q = state.q.trim().toLowerCase();
  if (!q) {
    return `<h2 style="font-size:24px;margin:12px 0 16px">Browse all</h2><div class="browse-grid">${CATS.map(([n, t, c]) =>
      `<div class="browse-tile" style="background:${c}" data-cat="${t}">${n}<div class="rot" style="background:${artURL(["geo","rings","waves","stripes","blobs"][hashStr(n) % 5], hashStr(n) % 360, "")} center/cover"></div></div>`).join("")}</div>`;
  }
  const hay = s => `${s.title} ${artist(s.artist).name} ${album(s.album).title} ${LANG_LABEL[s.lang]}`.toLowerCase();
  const songs = SONGS.filter(s => inLang(s.lang) && hay(s).includes(q));
  const arts = ARTISTS.filter(a => inLang(a.lang) && `${a.name} ${LANG_LABEL[a.lang]}`.toLowerCase().includes(q));
  const albs = ALBUMS.filter(a => inLang(a.lang) && `${a.title} ${artist(a.artist).name} ${LANG_LABEL[a.lang]}`.toLowerCase().includes(q));
  const pls = PLAYLISTS.filter(p => !p.dynamic && inLang(p.lang) && p.name.toLowerCase().includes(q)).map(p => "pl:" + p.id);
  if (!songs.length && !arts.length && !albs.length && !pls.length)
    return `${langChips()}<div class="empty-state"><h2>No results found for "${esc(state.q)}"</h2><p>Please make sure your words are spelled correctly, or use fewer or different keywords.</p></div>`;

  let top;
  if (arts.length) { const a = arts[0]; top = { route: `artist:${a.id}`, name: a.name, type: "Artist", hue: a.hue, round: true }; }
  else if (songs.length) { const s = songs[0]; top = { song: s.id, name: s.title, type: "Song", sub: artist(s.artist).name, hue: album(s.album).hue }; }
  else if (albs.length) { const a = albs[0]; top = { route: `al:${a.id}`, name: a.title, type: "Album", hue: a.hue }; }
  else { const c = col(pls[0]); top = { route: pls[0], name: c.title, type: "Playlist", hue: c.hue }; }

  const topCard = `<div class="top-card" ${top.song ? `data-song-top="${top.song}"` : `data-go="${top.route}"`}>
    ${coverEl("", top.hue, top.name, { round: top.round })}<div class="name">${esc(top.name)}</div>
    <div class="type">${top.sub ? esc(top.sub) + " • " : ""}<span>${top.type}</span></div>
    <button class="fab" ${top.song ? `data-song-top-play="${top.song}"` : `data-playcol="${top.route}"`}>${ic("play")}</button></div>`;

  return `${langChips()}<div class="top-grid"><div><div class="shelf-head" style="margin-top:0"><h2>Top result</h2></div>${topCard}</div>
    <div><div class="shelf-head" style="margin-top:0"><h2>Songs</h2></div>${songs.length ? trackTable(songs.slice(0, 4).map(s => s.id), "search", { head: false, albumCol: false, compact: true }) : '<p style="color:var(--muted)">No songs</p>'}</div></div>
    ${arts.length ? shelf("Artists", `<div class="cards one-row">${arts.map(artistCard).join("")}</div>`) : ""}
    ${albs.length ? shelf("Albums", `<div class="cards one-row">${albs.map(a => collCard("al:" + a.id)).join("")}</div>`) : ""}
    ${pls.length ? shelf("Playlists", `<div class="cards one-row">${pls.map(collCard).join("")}</div>`) : ""}`;
}

// ---------- Playlist / Album ----------
function tracksBody(c, route) {
  const f = (state.filt[route] || "").toLowerCase().trim(), so = state.sort[route] || "custom";
  let ids = c.ids.filter(id => { if (!f) return true; const s = song(id); return `${s.title} ${artist(s.artist).name} ${album(s.album).title}`.toLowerCase().includes(f); });
  const A = id => song(id);
  if (so === "title") ids = [...ids].sort((a, b) => A(a).title.localeCompare(A(b).title));
  else if (so === "artist") ids = [...ids].sort((a, b) => artist(A(a).artist).name.localeCompare(artist(A(b).artist).name));
  else if (so === "plays") ids = [...ids].sort((a, b) => A(b).plays - A(a).plays);
  else if (so === "dur") ids = [...ids].sort((a, b) => (A(b).dur || 0) - (A(a).dur || 0));
  if (!c.ids.length) return `<div class="empty-state"><h2>${c.liked ? "Songs you like will appear here" : "Let's find something for your playlist"}</h2><p>${c.liked ? "Save songs by tapping the heart icon." : "Use the ••• menu on any song and choose “Add to playlist”."}</p></div>`;
  if (!ids.length) { state.ctxStore[route] = []; return `<div class="empty-state"><h2>No matches for "${esc(f)}"</h2><p>Try a different filter.</p></div>`; }
  return trackTable(ids, route, { albumCol: c.kind !== "Album", dateCol: c.kind !== "Album" });
}
function updateTracks(route) { const w = $("trackWrap"); if (w) { w.innerHTML = tracksBody(col(route), route); syncUI(); } }

function collectionHTML(route) {
  const c = col(route);
  setHeader(c.hue, `<button class="fab" style="width:48px;height:48px;font-size:22px" data-playcol="${route}">${ic("play")}</button><span>${esc(c.title)}</span>`);
  const n = c.ids.length;
  const total = c.ids.reduce((t, id) => t + (song(id).dur || 0), 0);
  const totalTxt = total ? `, ${Math.round(total / 60)} min` : "";
  const sz = c.title.length > 24 ? "sm" : c.title.length > 12 ? "med" : "";
  let meta;
  if (c.kind === "Album") {
    const a = artist(c.artistId);
    meta = `${coverEl("s40", a.hue, a.name, { round: true }).replace("s40", "s40").replace('class="cover', 'style2 class="cover').replace("style2 ", "")}<b><a data-go="artist:${a.id}">${esc(a.name)}</a></b><span class="dim">• ${c.year} • ${n} songs${totalTxt}</span>`;
  } else {
    meta = `<b>${esc(c.owner)}</b><span class="dim">• ${n} song${n === 1 ? "" : "s"}${totalTxt}</span>`;
  }
  const saved = c.kind === "Album" && state.savedAlbums.has(route.split(":")[1]);
  const heartBtn = c.kind === "Album" ? `<button class="act ${saved ? "on" : ""}" data-savealbum="${route.split(":")[1]}" title="Save to Your Library">${ic(saved ? "heartOn" : "heart")}</button>` : "";
  const delBtn = c.user ? `<button class="btn-outline" data-delpl="${route.split(":")[1]}">Delete playlist</button>` : "";
  const langTag = c.lang ? `<span class="dim">• ${LANG_LABEL[c.lang]}</span>` : "";

  const body = tracksBody(c, route);
  const sortSel = state.sort[route] || "custom";
  const tools = n > 1 ? `<div class="tools"><input id="plFilter" data-route="${route}" placeholder="Filter in ${c.kind.toLowerCase()}" value="${esc(state.filt[route] || "")}" autocomplete="off">
    <select id="plSort" data-route="${route}">${[["custom", "Custom order"], ["title", "Title"], ["artist", "Artist"], ["plays", "Most played"], ["dur", "Duration"]]
      .map(([k, l]) => `<option value="${k}" ${sortSel === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>` : "";
  const renBtn = c.user ? `<button class="btn-outline" data-renamepl="${route.split(":")[1]}">Rename</button>` : "";
  return `<div class="entity-head">${c.liked ? coverEl("xl", 0, "", { liked: true }) : coverEl("xl", c.hue, c.title)}
      <div style="min-width:0"><div class="kind">${c.kind === "Playlist" ? (c.user || c.liked ? "Playlist" : "Public Playlist") : "Album"}</div>
      <h1 class="${sz}">${esc(c.title)}</h1>${c.desc ? `<div class="desc">${esc(c.desc)}</div>` : ""}
      <div class="meta">${meta}${langTag}</div></div></div>
    <div class="action-bar"><button class="fab" data-playcol="${route}">${ic("play")}</button>
      <button class="act shuf ${state.shuffle ? "on" : ""}" data-shuffle title="Shuffle">${ic("shuffle")}</button>${heartBtn}${renBtn}${delBtn}${tools}</div>
    <div id="trackWrap">${body}</div>`;
}

// ---------- Artist ----------
function artistHTML(route) {
  const a = artist(route.split(":")[1]);
  const ids = SONGS.filter(s => s.artist === a.id).sort((x, y) => y.plays - x.plays).map(s => s.id);
  const albs = ALBUMS.filter(x => x.artist === a.id);
  const f = state.following.has(a.id);
  setHeader(a.hue, `<button class="fab" style="width:48px;height:48px;font-size:22px" data-playcol="${route}">${ic("play")}</button><span>${esc(a.name)}</span>`);
  return `<div class="artist-hero" style="background:${artURL("blobs", a.hue, a.name + "hero")} center/cover">
      <div><div class="verified">${ic("verified")} Verified Artist</div>
      <h1 style="font-size:${a.name.length > 12 ? 72 : 96}px;font-weight:900;letter-spacing:-2px;line-height:1.05;margin:8px 0">${esc(a.name)}</h1>
      <div>${num(a.listeners)} monthly listeners • ${LANG_LABEL[a.lang]}</div></div></div>
    <div class="action-bar"><button class="fab" data-playcol="${route}">${ic("play")}</button>
      <button class="btn-outline" data-follow="${a.id}">${f ? "Following" : "Follow"}</button></div>
    <div class="shelf-head" style="margin-top:8px"><h2>Popular</h2></div>
    ${trackTable(ids, route, { head: false, albumCol: false })}
    ${shelf("Discography", `<div class="cards one-row">${albs.map(x => collCard("al:" + x.id)).join("")}</div>`)}
    <div class="shelf-head"><h2>About</h2></div>
    <div class="about"><div class="lis">${num(a.listeners)}<small>monthly listeners</small></div><p>${esc(a.bio)}</p></div>`;
}

// ---------- Queue page ----------
function queuePageHTML() {
  setHeader(220, "");
  const cur = curId();
  const next = state.queue.slice(state.index + 1);
  return `<h1 class="page" style="margin-top:12px">Queue</h1>
    <div class="shelf-head" style="margin-top:8px"><h2 style="font-size:18px">Now playing</h2></div>
    ${cur ? trackTable([cur], "q-now", { head: false, albumCol: false }) : '<p style="color:var(--muted)">Nothing playing.</p>'}
    <div class="shelf-head"><h2 style="font-size:18px">Next up</h2></div>
    ${next.length ? trackTable(next, "q-next", { head: false, albumCol: false }) : '<p style="color:var(--muted)">Your queue is empty.</p>'}`;
}

// ---------- Library ----------
function renderLibrary() {
  const f = state.libFilter;
  const items = [];
  const route = state.route;
  const add = (r, name, sub, hue, o = {}) => items.push({ r, name, sub, hue, ...o });
  if (!f || f === "playlists") {
    add("pl:liked", "Liked Songs", `Playlist • ${state.liked.length} songs`, 255, { liked: true });
    state.userPls.forEach(p => add("pl:" + p.id, p.name, "Playlist • You", p.hue));
    PLAYLISTS.filter(p => !p.dynamic).forEach(p => add("pl:" + p.id, p.name, `Playlist • ${LANG_LABEL[p.lang]}`, p.hue));
  }
  if (!f || f === "artists") ARTISTS.filter(a => state.following.has(a.id)).forEach(a => add("artist:" + a.id, a.name, `Artist • ${LANG_LABEL[a.lang]}`, a.hue, { round: true }));
  if (!f || f === "podcasts") PODCASTS.filter(p => state.pods.has(p.id)).forEach(p => add("podcast:" + p.id, p.name, `Podcast • ${p.host}`, p.hue));
  if (!f || f === "albums") ALBUMS.filter(a => state.savedAlbums.has(a.id)).forEach(a => add("al:" + a.id, a.title, `Album • ${artist(a.artist).name}`, a.hue));
  $("libList").innerHTML = items.length ? items.map(i => `
    <div class="lib-item ${route === i.r ? "active" : ""} ${state.ctx === i.r && isPlaying() ? "playing" : ""}" data-go="${i.r}">
      ${coverEl("s48", i.hue, i.name, { liked: i.liked, round: i.round })}
      <button class="lib-play" data-playcol="${i.r}">${ic("play")}</button>
      <div class="meta"><div class="name">${esc(i.name)}</div><div class="sub">${esc(i.sub)}</div></div></div>`).join("")
    : `<div class="lib-empty"><b>Nothing here yet</b><p>Follow artists or save albums to see them here.</p></div>`;
  document.querySelectorAll("#libChips .chip").forEach(c => c.classList.toggle("on", c.dataset.f === f));
  syncUI(true);
}

// ---------- Right panel ----------
function renderRight() {
  const el = $("right");
  const app = $("app");
  app.classList.toggle("right-open", state.right);
  $("npViewBtn").classList.toggle("on", state.right && state.rightMode === "np");
  $("queueBtn").classList.toggle("on", state.right && state.rightMode === "queue");
  if (!state.right) return;
  const id = curId();
  const next = state.queue.slice(state.index + 1, state.index + 6);
  if (state.rightMode === "queue") {
    el.innerHTML = `<div class="r-head"><span>Queue</span><button class="x" data-closeright>${ic("x")}</button></div><div class="r-body">
      ${id ? `<div class="q-sec">Now playing</div>${qItem(id, true)}` : '<p style="color:var(--muted)">Nothing playing.</p>'}
      ${next.length ? `<div class="q-sec">Next in queue</div>${next.map(n => qItem(n)).join("")}` : ""}</div>`;
    return;
  }
  if (!id) { el.innerHTML = `<div class="r-head"><span>Now playing</span><button class="x" data-closeright>${ic("x")}</button></div><div class="r-body"><p style="color:var(--muted)">Play a song to see it here.</p></div>`; return; }
  const s = song(id), a = artist(s.artist), al = album(s.album);
  el.innerHTML = `<div class="r-head"><span><a data-go="al:${al.id}">${esc(al.title)}</a></span><button class="x" data-closeright>${ic("x")}</button></div>
    <div class="r-body">${coverEl("", al.hue, al.title, { image: s.image })}
      <div class="r-title"><div style="min-width:0"><a data-go="al:${al.id}">${esc(s.title)}</a></div><button class="like ${isLiked(id) ? "on" : ""}" data-like="${id}">${ic(isLiked(id) ? "heartOn" : "heart")}</button></div>
      <div class="r-artist"><a data-go="artist:${a.id}">${esc(a.name)}</a> • ${LANG_LABEL[s.lang]}</div>
      <div class="r-card"><div class="r-card-top" style="background:${artURL("blobs", a.hue, a.name)} center/cover"><span class="big"></span><span>About the artist</span></div>
        <div class="r-card-body"><div class="row"><div><b><a data-go="artist:${a.id}">${esc(a.name)}</a></b><small>${num(a.listeners)} monthly listeners</small></div>
          <button class="btn-outline" data-follow="${a.id}">${state.following.has(a.id) ? "Following" : "Follow"}</button></div><p>${esc(a.bio)}</p></div></div>
      ${next.length ? `<div class="r-card r-next"><div class="hd"><span>Next in queue</span><a data-openqueue>Open queue</a></div>${qItem(next[0])}</div>` : ""}
    </div>`;
}
function qItem(id, cur) {
  const s = song(id), a = artist(s.artist), al = album(s.album);
  return `<div class="q-item ${cur ? "cur" : ""}" data-qplay="${id}">${coverEl("s48", al.hue, al.title, { image: s.image })}<div style="min-width:0"><div class="t">${esc(s.title)}</div><div class="a">${esc(a.name)}</div></div></div>`;
}

// ---------- Playback ----------
function playIds(ids, startIdx, ctx) {
  if (!ids.length) return;
  state.queue = [...ids]; state.index = startIdx; state.ctx = ctx || null;
  if (ctx && /^(pl|al|artist):/.test(ctx)) {
    state.recent = [ctx, ...state.recent.filter(r => r !== ctx)].slice(0, 10); save("sc_recent", state.recent);
  }
  if (!state.right && !state.rightOpened) { state.right = true; state.rightMode = "np"; state.rightOpened = true; }
  loadAndPlay();
}
function playRoute(route, forceShuffle) {
  if (state.ctx === route && !forceShuffle) return togglePlay();
  const ids = (state.route === route && state.ctxStore[route]) || col(route).ids;
  if (!ids.length) return toast("Nothing to play here yet");
  if (forceShuffle) { state.shuffle = true; $("shuffleBtn").classList.add("on"); }
  const start = state.shuffle ? Math.floor(Math.random() * ids.length) : 0;
  playIds(ids, start, route);
}
function loadAndPlay(autoplay = true) {
  const s = song(curId());
  if (!s) return;
  audio.src = s.src;
  audio.playbackRate = state.speed;
  if (autoplay) audio.play().catch(e => console.warn("Playback blocked:", e));
  const a = artist(s.artist), al = album(s.album);
  $("npCover").classList.remove("hidden"); $("likeBtn").classList.remove("hidden");
  $("npCover").style.background = songArt(s, al);
  $("npTitle").innerHTML = `<a data-go="al:${al.id}">${esc(s.title)}</a>`;
  $("npArtist").innerHTML = `<a data-go="artist:${a.id}">${esc(a.name)}</a>`;
  document.title = `${s.title} • ${a.name}`;
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: a.name, album: al.title });
  }
  updateLike(); renderRight(); renderFull();
  if (state.route === "queue") renderView();
}
function togglePlay() {
  if (state.index < 0) { playIds(SONGS.filter(s => inLang(s.lang)).map(s => s.id), 0, "pl:hinglish"); return; }
  audio.paused ? audio.play() : audio.pause();
}
function nextTrack(auto) {
  if (state.index < 0) return;
  if (auto && state.repeat === "one") { audio.currentTime = 0; audio.play(); return; }
  if (state.shuffle && state.queue.length > 1) {
    let n; do { n = Math.floor(Math.random() * state.queue.length); } while (n === state.index);
    state.index = n;
  } else if (state.index < state.queue.length - 1) state.index++;
  else if (state.ctx && state.ctx.startsWith("radio:")) { state.queue.push(...radioIds(state.ctx.slice(6))); state.index++; }
  else if (state.repeat === "all" || !auto) state.index = 0;
  else { audio.pause(); audio.currentTime = 0; return; }
  loadAndPlay();
}
function prevTrack() {
  if (state.index < 0) return;
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  state.index = state.index > 0 ? state.index - 1 : state.queue.length - 1;
  loadAndPlay();
}
function addToQueue(id) {
  if (state.index < 0) { playIds([id], 0, null); return; }
  state.queue.splice(state.index + 1, 0, id);
  toast("Added to queue"); renderRight();
  if (state.route === "queue") renderView();
}

// ---------- Likes / follow / playlists ----------
function toggleLike(id) {
  if (isLiked(id)) { state.liked = state.liked.filter(x => x !== id); toast("Removed from Liked Songs"); }
  else { state.liked.unshift(id); toast("Added to Liked Songs"); }
  save("sc_liked", state.liked);
  updateLike(); renderRight(); refreshView(); renderLibrary();
}
function updateLike() {
  const id = curId();
  const on = id && isLiked(id);
  $("likeBtn").innerHTML = ic(on ? "heartOn" : "heart");
  $("likeBtn").classList.toggle("on", !!on);
}
function refreshView() { const sc = $("main").scrollTop; renderView(); $("main").scrollTop = sc; }
function createPlaylist() {
  const n = state.userPls.length + 1;
  const p = { id: "u" + Date.now(), name: `My Playlist #${n}`, hue: Math.floor(Math.random() * 360), songs: [] };
  state.userPls.unshift(p); save("sc_userpls", state.userPls);
  toast("Created playlist"); go("pl:" + p.id);
}
function addToPlaylist(plId, songId) {
  const p = userPl(plId);
  if (p.songs.includes(songId)) return toast("Already in " + p.name);
  p.songs.push(songId); save("sc_userpls", state.userPls);
  toast(`Added to ${p.name}`); renderLibrary(); if (state.route === "pl:" + plId) refreshView();
}

// ---------- Menu / toast ----------
function openMenu(x, y, items, above) {
  const m = $("menu");
  m.innerHTML = items.map((it, i) => it === "sep" ? '<div class="sep"></div>' : `<div class="mi ${it.sub ? "sub" : ""}" data-mi="${i}">${esc(it.label)}</div>`).join("");
  m.classList.remove("hidden");
  const w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.min(x, innerWidth - w - 8) + "px";
  m.style.top = Math.max(8, Math.min(above ? y - h : y, innerHeight - h - 8)) + "px";
  m._items = items;
}
const closeMenu = () => $("menu").classList.add("hidden");
let toastTimer;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
}
function songMenu(id, x, y, ctx) {
  const s = song(id);
  const items = [
    { label: "Add to queue", fn: () => addToQueue(id) },
    { label: isLiked(id) ? "Remove from your Liked Songs" : "Save to your Liked Songs", fn: () => toggleLike(id) },
    "sep",
    ...state.userPls.map(p => ({ label: `Add to playlist: ${p.name}`, fn: () => addToPlaylist(p.id, id) })),
    { label: "+ Create new playlist & add", fn: () => { createPlaylist(); addToPlaylist(state.userPls[0].id, id); } },
    ...(ctx && ctx.startsWith("pl:") && userPl(ctx.slice(3)) ? [{ label: "Remove from this playlist", fn: () => {
      const p = userPl(ctx.slice(3)); p.songs = p.songs.filter(x => x !== id); save("sc_userpls", state.userPls);
      toast("Removed from playlist"); renderLibrary(); refreshView(); } }] : []),
    "sep",
    { label: "Go to artist", fn: () => go("artist:" + s.artist) },
    { label: "Go to album", fn: () => go("al:" + s.album) },
  ];
  openMenu(x, y, items);
}

// ---------- UI sync ----------
function syncUI() {
  const playing = isPlaying();
  $("playBtn").innerHTML = ic(playing ? "pause" : "play");
  $("playBtn").title = playing ? "Pause" : "Play";
  $("app").classList.toggle("paused", !playing);
  $("npfPlay").innerHTML = ic(playing ? "pause" : "play");
  const id = curId();
  document.querySelectorAll(".t-row[data-song]").forEach(el => {
    const on = +el.dataset.song === id && (el.dataset.ctx === state.ctx || !el.dataset.ctx.startsWith("pl:") || true);
    el.classList.toggle("playing", on);
    const p = el.querySelector(".pbtn");
    if (p) p.innerHTML = ic(on && playing ? "pause" : "play");
  });
  document.querySelectorAll("[data-playcol]").forEach(el => {
    const isCur = state.ctx === el.dataset.playcol && playing;
    el.innerHTML = ic(isCur ? "pause" : "play");
  });
  document.querySelectorAll(".lib-item").forEach(el => el.classList.toggle("playing", el.dataset.go === state.ctx && playing));
  document.querySelectorAll("[data-radiofab]").forEach(el => el.innerHTML = ic(state.ctx === "radio:" + el.dataset.radiofab && playing ? "pause" : "play"));
  const sh = document.querySelector(".act.shuf"); if (sh) sh.classList.toggle("on", state.shuffle);
}
function updateNavScroll() {
  const sc = $("main").scrollTop;
  const nav = $("mainNav");
  nav.classList.toggle("scrolled", sc > 20);
  nav.classList.toggle("show-title", sc > 260 && $("main").classList.contains("has-entity"));
}

// ---------- Events ----------
document.addEventListener("click", e => {
  const t = e.target;
  if (!t.closest("#menu")) closeMenu();

  const mi = t.closest("[data-mi]");
  if (mi) { const it = $("menu")._items[+mi.dataset.mi]; closeMenu(); if (it.fn) it.fn(); return; }

  const lang = t.closest("[data-lang]");
  if (lang) { state.lang = lang.dataset.lang; return refreshView(); }

  const like = t.closest("[data-like]"); if (like) return toggleLike(+like.dataset.like);
  const more = t.closest("[data-more]");
  if (more) { const r = more.getBoundingClientRect(); return songMenu(+more.dataset.more, r.left - 200, r.bottom + 4, more.closest(".t-row").dataset.ctx); }
  const pc = t.closest("[data-playcol]"); if (pc) { e.stopPropagation(); return playRoute(pc.dataset.playcol); }
  const stp = t.closest("[data-song-top-play]"); if (stp) { e.stopPropagation(); return playIds([+stp.dataset.songTopPlay], 0, null); }
  const stop = t.closest("[data-song-top]"); if (stop) return playIds([+stop.dataset.songTop], 0, null);
  const fol = t.closest("[data-follow]");
  if (fol) {
    const id = fol.dataset.follow;
    state.following.has(id) ? (state.following.delete(id), toast("Removed from Your Library")) : (state.following.add(id), toast("Added to Your Library"));
    save("sc_following", [...state.following]); renderLibrary(); renderRight(); return refreshView();
  }
  const sa = t.closest("[data-savealbum]");
  if (sa) {
    const id = sa.dataset.savealbum;
    state.savedAlbums.has(id) ? (state.savedAlbums.delete(id), toast("Removed from Your Library")) : (state.savedAlbums.add(id), toast("Added to Your Library"));
    save("sc_albums", [...state.savedAlbums]); renderLibrary(); return refreshView();
  }
  const dp = t.closest("[data-delpl]");
  if (dp) { state.userPls = state.userPls.filter(p => p.id !== dp.dataset.delpl); save("sc_userpls", state.userPls); toast("Playlist deleted"); return go("home"); }
  if (t.closest("[data-shuffle]")) { state.shuffle = !state.shuffle; $("shuffleBtn").classList.toggle("on", state.shuffle); return syncUI(); }
  if (t.closest("[data-closeright]")) { state.right = false; return renderRight(); }
  if (t.closest("[data-openqueue]")) return go("queue");
  const qp = t.closest("[data-qplay]");
  if (qp) { const i = state.queue.indexOf(+qp.dataset.qplay, state.index); if (i >= 0) { state.index = i; loadAndPlay(); } return; }
  const cat = t.closest("[data-cat]");
  if (cat) {
    const c = cat.dataset.cat;
    if (c.startsWith("pl:")) return go(c);
    state.q = c; $("searchInput").value = c; return refreshView();
  }
  const link = t.closest("[data-go]");
  if (link) return go(link.dataset.go);

  const row = t.closest(".t-row[data-song]");
  if (row) {
    if (t.closest("[data-rowplay]")) {
      const id = +row.dataset.song;
      if (id === curId() && state.ctx === row.dataset.ctx) return togglePlay();
      const ids = state.ctxStore[row.dataset.ctx] || [id];
      return playIds(ids, ids.indexOf(id), row.dataset.ctx);
    }
    document.querySelectorAll(".t-row.sel").forEach(r => r.classList.remove("sel"));
    row.classList.add("sel");
  }
});
document.addEventListener("dblclick", e => {
  const row = e.target.closest(".t-row[data-song]");
  if (!row || e.target.closest("button, a")) return;
  const id = +row.dataset.song, ids = state.ctxStore[row.dataset.ctx] || [id];
  playIds(ids, ids.indexOf(id), row.dataset.ctx);
});
document.addEventListener("contextmenu", e => {
  const row = e.target.closest(".t-row[data-song]");
  if (row) { e.preventDefault(); songMenu(+row.dataset.song, e.clientX, e.clientY, row.dataset.ctx); }
});

$("logo").onclick = $("homeBtn").onclick = () => go("home");
$("browseBtn").onclick = () => { state.q = ""; $("searchInput").value = ""; go("search"); };
$("backBtn").onclick = back; $("fwdBtn").onclick = fwd;
$("createPl").onclick = createPlaylist;
$("libToggle").onclick = () => { state.libFilter = null; renderLibrary(); };
document.querySelectorAll("#libChips .chip").forEach(c => c.onclick = () => { state.libFilter = state.libFilter === c.dataset.f ? null : c.dataset.f; renderLibrary(); });
$("searchInput").addEventListener("input", e => {
  state.q = e.target.value;
  if (state.route !== "search") go("search"); else renderView();
});
$("searchInput").addEventListener("focus", () => { if (state.route !== "search") go("search"); });
$("main").addEventListener("scroll", updateNavScroll);

$("playBtn").onclick = togglePlay;
$("nextBtn").onclick = () => nextTrack(false);
$("prevBtn").onclick = prevTrack;
$("likeBtn").onclick = () => { if (curId()) toggleLike(curId()); };
$("shuffleBtn").onclick = () => { state.shuffle = !state.shuffle; $("shuffleBtn").classList.toggle("on", state.shuffle); $("shuffleBtn").title = state.shuffle ? "Disable shuffle" : "Enable shuffle"; syncUI(); };
$("repeatBtn").onclick = () => {
  state.repeat = { off: "all", all: "one", one: "off" }[state.repeat];
  const b = $("repeatBtn"); b.classList.toggle("on", state.repeat !== "off");
  b.innerHTML = ic(state.repeat === "one" ? "repeat1" : "repeat");
  b.title = state.repeat === "off" ? "Enable repeat" : state.repeat === "all" ? "Enable repeat one" : "Disable repeat";
};
$("npViewBtn").onclick = () => { if (state.right && state.rightMode === "np") state.right = false; else { state.right = true; state.rightMode = "np"; } renderRight(); };
$("queueBtn").onclick = () => { if (state.right && state.rightMode === "queue") state.right = false; else { state.right = true; state.rightMode = "queue"; } renderRight(); };
$("npCover").onclick = () => { state.right = true; state.rightMode = "np"; renderRight(); };
$("fsBtn").onclick = () => openFull();

// volume & seek
const vol = $("volume");
function applyVol() {
  audio.volume = vol.value / 100; setRange(vol);
  $("muteBtn").innerHTML = ic(audio.volume === 0 ? "mute" : audio.volume < 0.5 ? "volLow" : "volume");
}
vol.addEventListener("input", () => { if (+vol.value > 0) state.lastVol = vol.value / 100; applyVol(); });
$("muteBtn").onclick = () => { if (+vol.value > 0) { state.lastVol = vol.value / 100; vol.value = 0; } else vol.value = state.lastVol * 100; applyVol(); };
const seek = $("seek");
let seeking = false;
seek.addEventListener("input", () => { seeking = true; setRange(seek); $("curTime").textContent = fmt(seek.value / 1000 * audio.duration); });
seek.addEventListener("change", () => { if (audio.duration) audio.currentTime = seek.value / 1000 * audio.duration; seeking = false; });

audio.addEventListener("play", () => { syncUI(); renderLibrary(); });
audio.addEventListener("pause", () => { syncUI(); });
audio.addEventListener("ended", () => {
  if (state.sleepEnd) { state.sleepEnd = false; state.sleepOn = false; updateSettingsBtn(); toast("Sleep timer: playback stopped"); return; }
  nextTrack(true);
});
audio.addEventListener("loadedmetadata", () => {
  $("durTime").textContent = fmt(audio.duration); $("npfDur").textContent = fmt(audio.duration);
  if (state.pendingSeek) { audio.currentTime = Math.min(state.pendingSeek, audio.duration - 1); state.pendingSeek = 0; }
});
audio.addEventListener("timeupdate", () => {
  if (!audio.duration || seeking) return;
  seek.value = audio.currentTime / audio.duration * 1000; setRange(seek);
  $("curTime").textContent = fmt(audio.currentTime);
  if (!state.fullOpen) return saveSessionThrottled();
  $("npfSeek").value = seek.value; setRange($("npfSeek")); $("npfCur").textContent = fmt(audio.currentTime);
  saveSessionThrottled();
});
audio.addEventListener("error", () => { if (audio.src) toast("Couldn't load audio — check your internet connection"); });

document.addEventListener("keydown", e => {
  const typing = ["INPUT", "TEXTAREA"].includes(e.target.tagName) && e.target.type !== "range";
  if (typing) return;
  if (e.code === "Space") { e.preventDefault(); togglePlay(); }
  else if (e.code === "ArrowRight" && e.shiftKey) nextTrack(false);
  else if (e.code === "ArrowLeft" && e.shiftKey) prevTrack();
  else if (e.key === "/") { e.preventDefault(); $("searchInput").focus(); }
});
if ("mediaSession" in navigator) {
  navigator.mediaSession.setActionHandler("play", () => audio.play());
  navigator.mediaSession.setActionHandler("pause", () => audio.pause());
  navigator.mediaSession.setActionHandler("nexttrack", () => nextTrack(false));
  navigator.mediaSession.setActionHandler("previoustrack", prevTrack);
}

// Preload real durations for the track lists
SONGS.forEach(s => {
  const a = new Audio(); a.preload = "metadata"; a.src = s.src;
  a.addEventListener("loadedmetadata", () => {
    s.dur = a.duration;
    document.querySelectorAll(`[data-dur="${s.id}"]`).forEach(el => el.textContent = fmt(a.duration));
  });
});

// ---------- YouTube videos ----------
// Titles/channels come from YouTube's oEmbed lookup; playback uses YouTube's official embedded player.
const LATEST_HINDI = [
  { id: "5s98HIarW8A", title: "Soniye (Heartless) - KK, Adhyayan Suman", channel: "T-Series", lang: "hi", latest: true },
  { id: "JA7yLAuVpJQ", title: "Husna - Manan Bhardwaj, Ismail Langa Group", channel: "T-Series", lang: "hi", latest: true },
  { id: "j6WWuFBCGsw", title: "Ya Baba - Nora Fatehi, Shilpa Rao", channel: "T-Series", lang: "hi", latest: true },
  { id: "sCH-maZdhc8", title: "Barsaat - Banjaare (Her Side of the Story)", channel: "Sony Music India", lang: "hi", latest: true },
  { id: "QTiqaxc-QEo", title: "Udd Chale - Last Minute India", channel: "T-Series", lang: "hi", latest: true },
  { id: "F2m4HPLvj-4", title: "Jaiye Sajana - Dhurandhar: The Revenge", channel: "T-Series", lang: "hi", latest: true },
  { id: "YyepU5ztLf4", title: "Shararat - Dhurandhar", channel: "Saregama Music", lang: "hi", latest: true },
  { id: "GX9x62kFsVU", title: "Gehra Hua - Dhurandhar (Arijit Singh)", channel: "Saregama Music", lang: "hi", latest: true },
  { id: "oafxkMv4xnc", title: "Bairan - Banjaare", channel: "Banjaare", lang: "hi", latest: true },
];
const BASE_VIDEOS = [
  ...LATEST_HINDI,
  { id: "JGwWNGJdvx8", title: "Ed Sheeran - Shape of You", channel: "Ed Sheeran", lang: "en" },
  { id: "60ItHLz5WEA", title: "Alan Walker - Faded", channel: "Alan Walker", lang: "en" },
  { id: "RgKAFK5djSk", title: "Wiz Khalifa - See You Again ft. Charlie Puth", channel: "Wiz Khalifa Music", lang: "en" },
  { id: "OPf0YbXqDm0", title: "Mark Ronson - Uptown Funk ft. Bruno Mars", channel: "MarkRonsonVEVO", lang: "en" },
  { id: "IJq0yyWug1k", title: "Tum Hi Ho (Aashiqui 2)", channel: "T-Series", lang: "hi" },
  { id: "284Ov7ysmfA", title: "Channa Mereya - ADHM", channel: "Sony Music India", lang: "hi" },
  { id: "BBAyRBTfsOU", title: "Vaaste Song - Dhvani Bhanushali, Tanishk Bagchi", channel: "T-Series", lang: "hi" },
  { id: "dQw4w9WgXcQ", title: "Rick Astley - Never Gonna Give You Up", channel: "Rick Astley", lang: "en" },
];
state.userVideos = load("sc_videos", []);
const allVideos = () => [...state.userVideos, ...BASE_VIDEOS];
const thumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const parseYT = s => { const m = String(s).trim().match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})|^([\w-]{11})$/); return m && (m[1] || m[2]); };

function videoCard(v) {
  return `<div class="card" data-video="${v.id}"><div class="cover-wrap"><img class="vthumb" loading="lazy" src="${thumb(v.id)}" alt="">
    <button class="fab">${ic("play")}</button></div>
    <div class="c-title">${esc(v.title)}</div><div class="c-sub">${v.latest ? "<b class=\"new-tag\">NEW</b> " : ""}${esc(v.channel)} • ${LANG_LABEL[v.lang] || "Video"}</div></div>`;
}
function videosHTML() {
  const vids = allVideos().filter(v => state.lang === "all" || v.lang === state.lang || !v.lang);
  return `<h1 class="page" style="margin-top:12px">Music Videos</h1>${langChips()}
    <div class="add-video"><input id="ytInput" placeholder="Paste any YouTube link to add a video…" autocomplete="off">
      <button class="btn-white" data-addvideo>Add</button></div>
    ${state.lang !== "en" ? shelf("Latest Hindi songs", `<div class="cards">${LATEST_HINDI.map(videoCard).join("")}</div>`) : ""}
    ${shelf("More videos", `<div class="cards">${vids.filter(v => !v.latest).map(videoCard).join("")}</div>`)}`;
}

let ytp = null, ytReady = null, curVideo = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise(res => {
    if (window.YT && YT.Player) return res();
    window.onYouTubeIframeAPIReady = res;
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s);
  });
  return ytReady;
}
function openVideo(id) {
  const v = videoMeta(id);
  curVideo = id;
  audio.pause();
  $("videoModal").classList.remove("hidden");
  $("vTitle").textContent = v.title; $("vChannel").textContent = v.channel;
  $("vLink").href = `https://www.youtube.com/watch?v=${id}`;
  $("vErr").classList.add("hidden");
  $("vNext").innerHTML = poolFor(id).filter(x => x.id !== id).slice(0, 8).map(x =>
    `<div class="q-item" data-video="${x.id}"><img src="${thumb(x.id)}" alt=""><div style="min-width:0"><div class="t">${esc(x.title)}</div><div class="a">${esc(x.channel)}</div></div></div>`).join("");
  loadYT().then(() => {
    if (ytp) { ytp.loadVideoById(id); return; }
    ytp = new YT.Player("ytPlayer", {
      videoId: id, width: "100%", height: "100%",
      playerVars: { autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1 },
      events: {
        onReady: e => e.target.playVideo(),
        onStateChange: e => { if (e.data === 1) audio.pause(); },
        onError: () => { $("vErr").textContent = "This video can't be played inside the page (the owner may have disabled embedding, or the page was opened as a file). Use “Open on YouTube”, and serve the folder over http://localhost — see the README note."; $("vErr").classList.remove("hidden"); },
      },
    });
  });
}
function closeVideo() {
  $("videoModal").classList.add("hidden");
  try { ytp && ytp.stopVideo(); } catch {}
  curVideo = null;
}
async function addVideo() {
  const id = parseYT($("ytInput").value);
  if (!id) return toast("That doesn't look like a YouTube link");
  if (allVideos().some(v => v.id === id)) return toast("Video already added");
  let title = `YouTube video (${id})`, channel = "YouTube";
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
    if (r.ok) { const d = await r.json(); title = d.title; channel = d.author_name; }
  } catch {}
  state.userVideos.unshift({ id, title, channel, lang: "" });
  save("sc_videos", state.userVideos); toast("Video added"); refreshView();
}
document.addEventListener("click", e => {
  const t = e.target;
  if (t.closest("[data-closevideo]") || t === $("videoModal")) return closeVideo();
  if (t.closest("[data-addvideo]")) return addVideo();
  const v = t.closest("[data-video]"); if (v) openVideo(v.dataset.video);
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && curVideo) closeVideo(); });
audio.addEventListener("play", () => { try { curVideo && ytp && ytp.pauseVideo(); } catch {} });
$("videosBtn").onclick = () => go("videos");

// ---------- Radio, podcasts, company pages, premium ----------
Object.assign(STYLE, {
  "Hindi Hits Radio": "stripes", "English Hits Radio": "geo", "Hinglish Radio": "blobs", "Chill Radio": "waves", "Night Radio": "moon",
  "Nova Lane Radio": "grid", "Echo Harbor Radio": "sunset", "Juniper Skies Radio": "rings", "Monsoon Raga Radio": "rain", "Surmayi Radio": "waves", "Dhun Express Radio": "geo",
  "TED Talks": "sunset", "Lex Fridman Podcast": "grid", "Huberman Lab": "rings", "The Ranveer Show": "stripes", "Figuring Out": "geo", "6 Minute English": "waves",
});
const shuffleArr = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
state.pods = new Set(load("sc_pods", []));
state.premium = load("sc_premium", null);

// ----- Radio -----
const RADIOS = [
  { id: "hi", name: "Hindi Hits Radio", desc: "Non-stop Hindi, picked for you.", hue: 12, lang: "hi", pick: s => s.lang === "hi" },
  { id: "en", name: "English Hits Radio", desc: "The best of English, on repeat.", hue: 215, lang: "en", pick: s => s.lang === "en" },
  { id: "mix", name: "Hinglish Radio", desc: "Hindi and English, back to back.", hue: 330, lang: "mix", pick: () => true },
  { id: "chill", name: "Chill Radio", desc: "Slow it down. Easy tempo, all day.", hue: 190, lang: "mix", pick: s => [3, 4, 6, 9, 10].includes(s.id) },
  { id: "night", name: "Night Radio", desc: "For after dark and empty roads.", hue: 275, lang: "mix", pick: s => [1, 2, 9, 12].includes(s.id) },
  ...ARTISTS.map(a => ({ id: a.id, name: `${a.name} Radio`, desc: `Songs inspired by ${a.name}.`, hue: a.hue, lang: a.lang, artist: true, pick: s => s.artist === a.id || s.lang === a.lang })),
];
function radioIds(id) {
  const r = RADIOS.find(x => x.id === id);
  const base = SONGS.filter(r.pick).map(s => s.id);
  return [...shuffleArr(base), ...shuffleArr(base)];
}
function playRadio(id) {
  if (state.ctx === "radio:" + id) return togglePlay();
  playIds(radioIds(id), 0, "radio:" + id);
  toast(`Playing ${RADIOS.find(r => r.id === id).name}`);
}
function radioCard(r) {
  return `<div class="card" data-radio="${r.id}"><div class="cover-wrap">${coverEl("fill", r.hue, r.name)}<span class="live-badge">LIVE</span>
    <button class="fab" data-radiofab="${r.id}">${ic("play")}</button></div><div class="c-title">${esc(r.name)}</div><div class="c-sub">${esc(r.desc)}</div></div>`;
}
function radioHTML() {
  setHeader(200, "");
  const rs = RADIOS.filter(r => inLang(r.lang));
  return `<h1 class="page" style="margin-top:12px">Radio</h1><p class="lead">Endless stations that keep playing. Pick one and just listen.</p>${langChips()}
    ${shelf("Language & mood stations", `<div class="cards">${rs.filter(r => !r.artist).map(radioCard).join("")}</div>`)}
    ${shelf("Artist radio", `<div class="cards">${rs.filter(r => r.artist).map(radioCard).join("")}</div>`)}`;
}

// ----- Podcasts (episodes play through YouTube's embedded player) -----
const PODCASTS = [
  { id: "ted", name: "TED Talks", host: "TED", lang: "en", hue: 5, cat: "Education", desc: "Ideas worth spreading: short, powerful talks from the world's most fascinating thinkers.",
    eps: [["eIho2S0ZahI", "How to Speak So That People Want to Listen"], ["xb0nLpdWttA", "Do You Talk to Yourself? Here's How to Harness Your Inner Voice"], ["gN07gbipMoY", "A Practical Guide to Taking Control of Your Life"], ["P6FORpg0KVo", "How to Make Learning as Addictive as Social Media"]] },
  { id: "lex", name: "Lex Fridman Podcast", host: "Lex Fridman", lang: "en", hue: 215, cat: "Technology", desc: "Long-form conversations about science, technology, history and the human condition.",
    eps: [["NYFGCESmikA", "DHH: Future of Programming, AI, Agentic Engineering & Linux (#501)"], ["pv1TUJSEM2k", "The Rise and Fall of the Roman and Byzantine Empires (#498)"], ["s7d2d8FhevU", "Psychiatry, Mental Illness, Freud & Jung (#502)"]] },
  { id: "huberman", name: "Huberman Lab", host: "Andrew Huberman", lang: "en", hue: 175, cat: "Health", desc: "Science-based tools for everyday life: sleep, focus, learning and health.",
    eps: [["Pmd6knanPKw", "Maximize Productivity, Physical & Mental Health With Daily Tools"], ["ddq8JIMhz7c", "Optimal Protocols for Studying & Learning"], ["4AwyVTHEU3s", "How to Focus to Change Your Brain"]] },
  { id: "bbc", name: "6 Minute English", host: "BBC Learning English", lang: "en", hue: 35, cat: "Education", desc: "Learn real English in six minutes: a fresh topic and new vocabulary in every episode.",
    eps: [["f2FlKi3GNvQ", "Ghosting hurts so much!"], ["Q0Cgk4kKDfQ", "Is Gen Z getting less intelligent?"], ["YAsDeXcYyTg", "Scared to speak English?"], ["FjU9qyTZ_OU", "Addicted to sugar"]] },
  { id: "ranveer", name: "The Ranveer Show", host: "Ranveer Allahbadia", lang: "hi", hue: 20, cat: "Spirituality", desc: "हिंदी में गहरी बातचीत: अध्यात्म, संस्कृति और जीवन के बड़े सवाल।",
    eps: [["MWxWitm-CWw", "Attract Vishnu's Blessings In Your Life, with Dushyant Sridhar"], ["ghlRhpL3FQ8", "How To Birth A 'Super Soul'"], ["ylIkj4NE1zw", "Understanding Shiva: Mahakal, Bhairava & Divine Mysticism"]] },
  { id: "figuring", name: "Figuring Out", host: "Raj Shamani", lang: "hi", hue: 280, cat: "Business", desc: "बिज़नेस, करियर और लाइफ पर बातचीत: हिंदी और अंग्रेज़ी में।",
    eps: [["i7l_wSgTOP0", "You Can Change Your Emotional Patterns In 30 Days"], ["BgeNDG5jD60", "Why People Ignore You: Communication Mistakes You Need To Fix"], ["4Vz6L8B73i4", "Neuroscientist's Guide To 10X Your Focus & Memory"], ["Uz-T7r3uFW8", "The 3 Voice Techniques That Make People Listen to You"]] },
].map(p => ({ ...p, eps: p.eps.map(([id, title]) => ({ id, title })) }));
const podOf = vid => PODCASTS.find(p => p.eps.some(e => e.id === vid));
function videoMeta(id) {
  const p = podOf(id);
  if (p) { const e = p.eps.find(x => x.id === id); return { id, title: e.title, channel: p.name }; }
  return allVideos().find(x => x.id === id) || { id, title: "YouTube video", channel: "" };
}
function poolFor(id) {
  const p = podOf(id);
  return p ? p.eps.map(e => ({ ...e, channel: p.name })) : allVideos();
}
function podcastCard(p) {
  return `<div class="card" data-go="podcast:${p.id}"><div class="cover-wrap">${coverEl("fill", p.hue, p.name)}</div>
    <div class="c-title">${esc(p.name)}</div><div class="c-sub">${esc(p.host)} • ${LANG_LABEL[p.lang]}</div></div>`;
}
function episodeRow(e, p) {
  return `<div class="ep-row" data-video="${e.id}"><img class="ep-thumb" loading="lazy" src="${thumb(e.id)}" alt="">
    <div class="ep-body"><div class="ep-title">${esc(e.title)}</div><div class="ep-meta">${esc(p.name)} • ${esc(p.host)}</div></div>
    <button class="fab sm">${ic("play")}</button></div>`;
}
function podcastsHTML() {
  setHeader(150, "");
  const ps = PODCASTS.filter(p => inLang(p.lang));
  const cats = [...new Set(ps.map(p => p.cat))];
  return `<h1 class="page" style="margin-top:12px">Podcasts</h1><p class="lead">Full episodes, right here. Hit play and the video opens in the player.</p>${langChips()}
    ${shelf("Popular shows", `<div class="cards">${ps.map(podcastCard).join("")}</div>`)}
    ${shelf("Newest episodes", `<div class="ep-list">${ps.map(p => episodeRow(p.eps[0], p)).join("")}</div>`)}
    ${shelf("Browse by category", `<div class="browse-grid">${cats.map((c, i) => `<div class="browse-tile" style="background:hsl(${(i * 67 + 20) % 360},55%,38%)" data-podcat="${c}">${c}</div>`).join("")}</div>`)}`;
}
function podcastHTML(route) {
  const p = PODCASTS.find(x => x.id === route.split(":")[1]);
  setHeader(p.hue, `<button class="fab" style="width:48px;height:48px;font-size:22px" data-video="${p.eps[0].id}">${ic("play")}</button><span>${esc(p.name)}</span>`);
  const f = state.pods.has(p.id);
  return `<div class="entity-head">${coverEl("xl", p.hue, p.name)}<div style="min-width:0"><div class="kind">Podcast</div>
      <h1 class="${p.name.length > 14 ? "med" : ""}">${esc(p.name)}</h1><div class="desc">${esc(p.desc)}</div>
      <div class="meta"><b>${esc(p.host)}</b><span class="dim">• ${p.eps.length} episodes • ${LANG_LABEL[p.lang]} • ${p.cat}</span></div></div></div>
    <div class="action-bar"><button class="fab" data-video="${p.eps[0].id}">${ic("play")}</button>
      <button class="btn-outline" data-followpod="${p.id}">${f ? "Following" : "Follow"}</button></div>
    <div class="shelf-head" style="margin-top:0"><h2>All episodes</h2></div><div class="ep-list">${p.eps.map(e => episodeRow(e, p)).join("")}</div>`;
}

// ----- Premium (demo only: nothing is charged and no personal details are collected) -----
const PLANS = [
  { id: "individual", name: "Individual", price: "$11.99", desc: "1 Premium account", hue: 265, perks: ["1 Premium account", "Ad-free music listening", "Download to listen offline", "Play songs in any order"] },
  { id: "duo", name: "Duo", price: "$16.99", desc: "2 Premium accounts", hue: 200, perks: ["2 Premium accounts for a couple", "Ad-free music listening", "Duo Mix playlist", "Play songs in any order"] },
  { id: "family", name: "Family", price: "$19.99", desc: "Up to 6 Premium accounts", hue: 150, perks: ["Up to 6 Premium accounts", "Block explicit music", "Ad-free music listening", "Download to listen offline"] },
  { id: "student", name: "Student", price: "$5.99", desc: "1 verified student account", hue: 20, perks: ["1 verified Premium account", "Discount for eligible students", "Ad-free music listening", "Download to listen offline"] },
];
const demoBanner = `<div class="demo-banner"><b>Demo page.</b> This is a practice project: no payment is taken and no personal or card details are collected. Prices are made up.</div>`;
function premiumHTML() {
  setHeader(265, "");
  const benefits = [["queue", "Ad-free music listening", "Enjoy uninterrupted music."], ["library", "Download to listen offline", "Save your favorites and go anywhere."], ["shuffle", "Play songs in any order", "No more forced shuffle."], ["volume", "High audio quality", "Crisp sound, from quiet to loud."], ["npview", "Listen with friends", "Join live sessions together."], ["heartOn", "Organize your listening", "Queue up and pick up where you left off."]];
  const rows = [["Ad-free music listening", 0], ["Download to listen offline", 0], ["Play songs in any order", 0], ["High audio quality", 0], ["Podcasts, radio and videos", 1], ["Create your own playlists", 1]];
  return `${demoBanner}
    <section class="prem-hero"><div class="kind">Premium</div><h1>Listen without limits.<br>Try 1 month of Premium free.</h1>
      <p>Individual plan only. $11.99/month after (demo). Cancel anytime.</p>
      <div class="hero-btns"><button class="btn-white lg" data-go="checkout:individual">Get Premium Individual</button><button class="btn-outline lg" data-scrollplans>View all plans</button></div></section>
    <h2 class="sec-title">Why join Premium?</h2>
    <div class="benefits">${benefits.map(([i, t, d]) => `<div class="benefit"><div class="b-ic">${ic(i)}</div><b>${t}</b><p>${d}</p></div>`).join("")}</div>
    <h2 class="sec-title" id="plansTop">Pick your Premium</h2>
    <div class="plans">${PLANS.map(p => `<div class="plan" style="--ph:${p.hue}"><div class="plan-top"><span class="tag">Premium</span><h3>${p.name}</h3><div class="price">${p.price}<small>/ month</small></div></div>
      <ul>${p.perks.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <button class="btn-white" data-go="checkout:${p.id}">${state.premium && state.premium.plan === p.id ? "Your current plan" : "Get Premium " + p.name}</button><p class="fine">Demo prices. Terms apply.</p></div>`).join("")}</div>
    <h2 class="sec-title">Compare plans</h2>
    <table class="compare"><thead><tr><th>What you get</th><th>Free</th><th>Premium</th></tr></thead><tbody>
      ${rows.map(([n, free]) => `<tr><td>${n}</td><td>${free ? "✓" : "—"}</td><td class="yes">✓</td></tr>`).join("")}</tbody></table>`;
}
function checkoutHTML(route) {
  const p = PLANS.find(x => x.id === route.split(":")[1]) || PLANS[0];
  setHeader(p.hue, "");
  return `${demoBanner}<div class="checkout"><div class="co-main"><h1 class="page" style="margin-top:8px">Confirm your plan</h1>
      <p class="lead">Step 1 of 1. There's no payment form here on purpose.</p>
      <div class="co-card"><div class="plan-top" style="--ph:${p.hue}"><span class="tag">Premium</span><h3>${p.name}</h3></div>
      <ul>${p.perks.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="hero-btns" style="margin-top:20px"><button class="btn-white lg" data-activate="${p.id}">Start demo Premium</button><button class="btn-outline lg" data-go="premium">Back to plans</button></div>
      <p class="fine" style="margin-top:14px">Clicking the button only saves a “Premium” flag in this browser so you can see how the app would look. No account, card, or personal information is requested or sent anywhere.</p></div>
    <aside class="co-sum"><h3>Order summary</h3><div class="row"><span>${p.name} (1 month free)</span><span>$0.00</span></div><div class="row"><span>Then per month (demo)</span><span>${p.price}</span></div><hr><div class="row total"><span>Due today</span><span>$0.00</span></div></aside></div>`;
}
function accountHTML() {
  setHeader(150, "");
  const pr = state.premium, plan = pr && PLANS.find(x => x.id === pr.plan);
  return `<h1 class="page" style="margin-top:12px">Account overview</h1>
    <div class="acct-grid">
      <div class="acct-card"><h3>Profile</h3><div class="acct-row"><div class="avatar big">R</div><div><b>You</b><br><span class="dim">Demo profile • stored only in this browser</span></div></div></div>
      <div class="acct-card ${pr ? "prem" : ""}"><h3>Your plan</h3>${pr ? `<div class="plan-name">Premium ${esc(plan.name)}</div><p class="dim">Started ${new Date(pr.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} • Demo plan, nothing is billed</p><button class="btn-outline" data-cancelprem>Cancel plan</button>`
        : `<div class="plan-name">Spotify Clone Free</div><p class="dim">Ad-supported listening (demo)</p><button class="btn-white" data-go="premium">Explore Premium</button>`}</div>
      <div class="acct-card"><h3>Your data</h3><p class="dim">Likes, playlists, follows and your last session are saved in this browser only. Nothing is uploaded.</p><button class="btn-outline" data-cleardata>Clear all my demo data</button></div>
    </div>`;
}

// ----- Company pages -----
function aboutHTML() {
  setHeader(150, "");
  return `<section class="about-hero"><div class="kind">About</div><h1>Music for everyone.<br>Built by one learner.</h1>
      <p>Spotify Clone is a hands-on learning project: a music, podcast and radio web app made with plain HTML, CSS and JavaScript. It exists to explore how a modern streaming player is put together.</p></section>
    <div class="stat-grid">${[[SONGS.length, "demo tracks"], [ARTISTS.length, "artists"], [RADIOS.length, "radio stations"], [PODCASTS.length, "podcasts"], [allVideos().length, "music videos"]].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
    <h2 class="sec-title">What this project is about</h2>
    <div class="benefits">${[["Play", "A real player", "Queue, shuffle, repeat, seek, volume, speed and sleep timer, all working in the browser."], ["Explore", "A real app shell", "Library, search, artist and album pages, podcasts, radio and a full-screen player."], ["Learn", "No frameworks", "Everything is hand-written in three files, so you can read all of it."], ["Respect", "Honest by design", "No real catalog, no real payments, no tracking. Audio comes from royalty-free demo tracks."]].map(([i, t, d]) => `<div class="benefit"><div class="b-ic txt">${i}</div><b>${t}</b><p>${d}</p></div>`).join("")}</div>
    <h2 class="sec-title">Timeline</h2>
    <div class="timeline">${[["Step 1", "A simple player that plays songs."], ["Step 2", "A full app layout with library, search and pages."], ["Step 3", "Hindi and English music, YouTube videos and generated artwork."], ["Step 4", "Radio, podcasts, Premium demo and company pages."]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>
    <div class="hero-btns" style="margin-top:28px"><button class="btn-white" data-go="contact">Contact us</button><button class="btn-outline" data-go="help">Visit Support</button></div>`;
}
function contactHTML() {
  setHeader(215, "");
  return `<h1 class="page" style="margin-top:12px">Contact us</h1><p class="lead">Questions, feedback or ideas? Send a note. (Demo form: nothing leaves your browser.)</p>
    <div class="contact-wrap"><form id="contactForm" class="contact-form" novalidate>
      <label>Your name<input name="name" autocomplete="off" required></label>
      <label>Email address<input name="email" type="email" autocomplete="off" required></label>
      <label>Topic<select name="topic"><option>Feedback</option><option>Account help</option><option>Premium question</option><option>Report a problem</option><option>Something else</option></select></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <div id="formErr" class="form-err hidden"></div>
      <button class="btn-white lg" type="submit">Send message</button></form>
      <aside class="contact-side"><div class="co-card"><h3>Other ways to reach us</h3>
        <p><b>Support:</b> help@spotify-clone.example</p><p><b>Press:</b> press@spotify-clone.example</p><p><b>Partnerships:</b> hello@spotify-clone.example</p>
        <p class="fine">These are placeholder addresses on a reserved example domain. They don't receive mail.</p></div>
        <div class="co-card"><h3>Looking for answers?</h3><p>Our Support page has quick answers about playing music, podcasts, radio and Premium.</p><button class="btn-outline" data-go="help">Go to Support</button></div></aside></div>`;
}
const FAQ = [
  ["Playing music", "How do I play a song?", "Open any playlist, album or artist and press the green play button, or double-click a track. You can also use the search bar."],
  ["Playing music", "Why do the songs sound the same?", "This is a learning project. Songs are royalty-free demo tracks from SoundHelix; their titles and artists are fictional."],
  ["Playing music", "How do I change playback speed or set a sleep timer?", "Use the clock icon in the player bar. Speeds run from 0.75x to 2x, and the timer can pause music after 5 to 60 minutes or at the end of the track."],
  ["Playing music", "Does it remember where I stopped?", "Yes. Your last song, position, volume, shuffle and repeat are saved in this browser and restored when you come back."],
  ["Podcasts & radio", "How do podcasts and videos play?", "They use YouTube's own embedded player, so you may see YouTube controls. If an owner has disabled embedding, use “Open on YouTube”."],
  ["Podcasts & radio", "What is Radio?", "Stations are endless queues built from the catalog. Pick one and it keeps going until you stop it."],
  ["Premium", "Is Premium real?", "No. Premium here is a demo. Nothing is charged, and no card or personal details are collected."],
  ["Premium", "How do I cancel the demo Premium plan?", "Open Account and choose “Cancel plan”."],
  ["Account", "Where is my data stored?", "Only in your browser's local storage. Use “Clear all my demo data” on the Account page to remove it."],
  ["Troubleshooting", "A video or song won't play.", "Check your internet connection. For videos, serve the app over http://localhost instead of opening the file directly."],
];
function helpHTML() {
  setHeader(260, "");
  const cats = [...new Set(FAQ.map(f => f[0]))];
  return `<h1 class="page" style="margin-top:12px">Support</h1><p class="lead">How can we help?</p>
    <div class="searchbar help-search"><span class="s-icon">${ic("search")}</span><input id="helpSearch" placeholder="Search for answers" autocomplete="off"></div>
    <div class="home-chips" style="margin-top:16px"><button class="chip on" data-faqcat="">All</button>${cats.map(c => `<button class="chip" data-faqcat="${c}">${c}</button>`).join("")}</div>
    <div id="faqList" class="faq">${faqItems("", "")}</div>
    <div class="co-card" style="margin-top:28px;max-width:640px"><h3>Still need help?</h3><p>Send us a message and we'll get back to you. (Demo)</p><button class="btn-white" data-go="contact">Contact us</button></div>`;
}
function faqItems(q, cat) {
  const items = FAQ.filter(([c, qq, a]) => (!cat || c === cat) && (!q || (qq + a).toLowerCase().includes(q)));
  return items.length ? items.map(([c, qq, a]) => `<details><summary>${esc(qq)}</summary><p>${esc(a)}</p></details>`).join("") : `<p class="dim" style="padding:20px 0">No answers match. Try different words, or contact us.</p>`;
}
const INFO = {
  jobs: ["Jobs", "There are no open roles: this is a learning project with one contributor. If you'd like to contribute ideas or code, use the Contact page."],
  record: ["For the Record", "A place for news and updates about this project. Latest: radio, podcasts, a Premium demo and company pages were added."],
  artists: ["For Artists", "Imagine a dashboard where artists see their listeners, upload music and promote shows. In this demo, artist pages show how that data could look."],
  developers: ["Developers", "The whole app is three files: index.html, style.css and script.js. Read them, change the SONGS array, and make it your own."],
  advertising: ["Advertising", "This demo has no ads and no tracking. In a real service, this page would explain how brands reach listeners."],
  investors: ["Investors", "Nothing to invest in here! This is a learning project, not a company."],
  vendors: ["Vendors", "A placeholder page for suppliers and partners. It has no content in this demo."],
  privacy: ["Privacy Policy", "This demo collects nothing. Likes, playlists and your last session are kept in your browser's local storage and never uploaded. YouTube videos you open are loaded from YouTube and are covered by YouTube's own terms."],
  terms: ["Terms of Use", "This is a learning project provided as is. Demo audio is by SoundHelix; videos belong to their owners and play through YouTube's embedded player. It is not affiliated with Spotify."],
  cookies: ["Cookies", "The app itself sets no cookies. It uses local storage for your likes, follows and session. Embedded YouTube players may set their own cookies."],
  accessibility: ["Accessibility", "The app supports full keyboard control (press ? for shortcuts). Contrast and screen-reader labels are still being improved. Tell us what would help."],
};
function infoHTML(slug) {
  const [t, body] = INFO[slug] || ["Not found", "This page doesn't exist."];
  setHeader(200, "");
  return `<div class="info"><div class="kind">Spotify Clone</div><h1 class="page">${t}</h1><p>${body}</p><button class="btn-outline" data-go="home">Back to Home</button></div>`;
}

function sitePage(r) {
  if (r === "radio") return radioHTML();
  if (r === "podcasts") return podcastsHTML();
  if (r.startsWith("podcast:")) return podcastHTML(r);
  if (r === "premium") return premiumHTML();
  if (r.startsWith("checkout:")) return checkoutHTML(r);
  if (r === "account") return accountHTML();
  if (r === "about") return aboutHTML();
  if (r === "contact") return contactHTML();
  if (r === "help") return helpHTML();
  if (r.startsWith("info:")) return infoHTML(r.slice(5));
  return null;
}

// top bar: premium state + avatar menu
function updateTop() {
  $("premiumBtn").classList.toggle("hidden", !!state.premium);
  $("avatarBtn").classList.toggle("is-premium", !!state.premium);
  $("avatarBtn").title = state.premium ? "Premium account" : "Profile";
}
$("avatarBtn").onclick = e => {
  const r = $("avatarBtn").getBoundingClientRect();
  openMenu(r.right - 220, r.bottom + 6, [
    { label: "Account", fn: () => go("account") },
    ...(state.premium ? [] : [{ label: "Upgrade to Premium", fn: () => go("premium") }]),
    { label: "Support", fn: () => go("help") },
    { label: "Contact us", fn: () => go("contact") },
    "sep", { label: "Log out (demo)", fn: () => toast("This demo has no login. Nothing to log out of.") },
  ]);
  e.stopPropagation();
};
updateTop();

// events for the new pages
document.addEventListener("click", e => {
  const t = e.target;
  const rf = t.closest("[data-radiofab]"); if (rf) { e.stopPropagation(); return playRadio(rf.dataset.radiofab); }
  const rc = t.closest("[data-radio]"); if (rc) return playRadio(rc.dataset.radio);
  const fp = t.closest("[data-followpod]");
  if (fp) {
    const id = fp.dataset.followpod;
    state.pods.has(id) ? (state.pods.delete(id), toast("Removed from Your Library")) : (state.pods.add(id), toast("Added to Your Library"));
    save("sc_pods", [...state.pods]); renderLibrary(); return refreshView();
  }
  const act = t.closest("[data-activate]");
  if (act) { state.premium = { plan: act.dataset.activate, date: Date.now() }; save("sc_premium", state.premium); updateTop(); toast("Demo Premium activated. Enjoy!"); return go("account"); }
  if (t.closest("[data-cancelprem]")) { state.premium = null; save("sc_premium", null); updateTop(); toast("Demo Premium cancelled"); return refreshView(); }
  if (t.closest("[data-cleardata]")) {
    if (confirm("Clear all demo data (likes, playlists, follows, session) from this browser?")) {
      ["sc_liked", "sc_following", "sc_albums", "sc_userpls", "sc_recent", "sc_session", "sc_videos", "sc_pods", "sc_premium"].forEach(k => { try { localStorage.removeItem(k); } catch {} });
      location.reload();
    }
    return;
  }
  if (t.closest("[data-scrollplans]")) { const el = $("plansTop"); if (el) $("main").scrollTo({ top: el.offsetTop - 80, behavior: "smooth" }); return; }
  if (t.closest("[data-social]")) return toast("Social links are placeholders in this demo");
  const pc = t.closest("[data-podcat]");
  if (pc) { const first = PODCASTS.find(p => p.cat === pc.dataset.podcat); return go("podcast:" + first.id); }
  const fc = t.closest("[data-faqcat]");
  if (fc) { document.querySelectorAll("[data-faqcat]").forEach(c => c.classList.toggle("on", c === fc)); state.faqCat = fc.dataset.faqcat; return $("faqList").innerHTML = faqItems(($("helpSearch").value || "").toLowerCase(), state.faqCat); }
});
document.addEventListener("input", e => { if (e.target.id === "helpSearch") $("faqList").innerHTML = faqItems(e.target.value.toLowerCase(), state.faqCat || ""); });
document.addEventListener("submit", e => {
  if (e.target.id !== "contactForm") return;
  e.preventDefault();
  const f = new FormData(e.target), err = $("formErr");
  const name = (f.get("name") || "").trim(), email = (f.get("email") || "").trim(), msg = (f.get("message") || "").trim();
  if (!name || !msg) { err.textContent = "Please fill in your name and a message."; return err.classList.remove("hidden"); }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = "Please enter a valid email address."; return err.classList.remove("hidden"); }
  e.target.outerHTML = `<div class="co-card sent"><h3>Thanks, ${esc(name)}!</h3><p>This is a demo form, so your message was <b>not</b> sent anywhere. In a real app, we'd reply to ${esc(email)}.</p><button class="btn-outline" data-go="home">Back to Home</button></div>`;
});

// ---------- Extra features ----------
// Full-screen now playing
function renderFull() {
  const id = curId(); if (!id) return;
  const s = song(id), a = artist(s.artist), al = album(s.album);
  const bg = songArt(s, al);
  $("npfArt").style.background = bg; $("npfBg").style.background = bg;
  $("npfTitle").textContent = s.title; $("npfArtist").textContent = `${a.name} • ${al.title}`;
  $("npfLike").innerHTML = ic(isLiked(id) ? "heartOn" : "heart"); $("npfLike").classList.toggle("on", isLiked(id));
  $("npfDur").textContent = fmt(audio.duration);
}
function openFull() { if (!curId()) return toast("Play a song first"); state.fullOpen = true; $("npFull").classList.remove("hidden"); renderFull(); syncUI(); }
function closeFull() { state.fullOpen = false; $("npFull").classList.add("hidden"); }
$("npfPlay").onclick = togglePlay;
$("npfNext").onclick = () => nextTrack(false);
$("npfPrev").onclick = prevTrack;
$("npfShuffle").onclick = () => $("shuffleBtn").click();
$("npfRepeat").onclick = () => $("repeatBtn").click();
$("npfLike").onclick = () => $("likeBtn").click();
$("npfSeek").addEventListener("input", e => { seeking = true; setRange(e.target); $("npfCur").textContent = fmt(e.target.value / 1000 * audio.duration); });
$("npfSeek").addEventListener("change", e => { if (audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; seeking = false; });
function syncModes() {
  $("shuffleBtn").classList.toggle("on", state.shuffle); $("npfShuffle").classList.toggle("on", state.shuffle);
  const r = $("repeatBtn"), rf = $("npfRepeat");
  [r, rf].forEach(b => { b.classList.toggle("on", state.repeat !== "off"); b.innerHTML = ic(state.repeat === "one" ? "repeat1" : "repeat"); });
  renderFull();
}
["shuffleBtn", "repeatBtn", "likeBtn"].forEach(id => $(id).addEventListener("click", () => setTimeout(syncModes)));
document.addEventListener("click", e => { if (e.target.closest("[data-like]")) setTimeout(renderFull); });

// Playback speed & sleep timer
function updateSettingsBtn() {
  $("settingsBtn").classList.toggle("on", state.speed !== 1 || state.sleepOn);
  $("settingsBtn").title = `Speed ${state.speed}x${state.sleepOn ? " • sleep timer on" : ""}`;
}
function setSpeed(v) { state.speed = v; audio.playbackRate = v; audio.defaultPlaybackRate = v; toast(`Playback speed ${v}x`); updateSettingsBtn(); }
function setSleep(m) {
  clearTimeout(state.sleepT); state.sleepOn = false; state.sleepMin = 0; state.sleepEnd = false;
  if (m > 0) {
    state.sleepOn = true; state.sleepMin = m;
    state.sleepT = setTimeout(() => { audio.pause(); state.sleepOn = false; state.sleepMin = 0; updateSettingsBtn(); toast("Sleep timer: playback paused"); }, m * 60000);
    toast(`Sleep timer set for ${m} minutes`);
  } else if (m === -1) { state.sleepOn = true; state.sleepEnd = true; toast("Playback will stop after this track"); }
  else toast("Sleep timer off");
  updateSettingsBtn();
}
$("settingsBtn").onclick = e => {
  const r = $("settingsBtn").getBoundingClientRect(), tick = c => c ? "✓  " : "      ";
  openMenu(r.right - 220, r.top - 8, [
    { label: "Playback speed", sub: true },
    ...[0.75, 1, 1.25, 1.5, 2].map(v => ({ label: `${tick(state.speed === v)}${v}x${v === 1 ? " (normal)" : ""}`, fn: () => setSpeed(v) })),
    "sep", { label: "Sleep timer", sub: true },
    { label: `${tick(!state.sleepOn)}Off`, fn: () => setSleep(0) },
    ...[5, 15, 30, 60].map(m => ({ label: `${tick(state.sleepMin === m)}${m} minutes`, fn: () => setSleep(m) })),
    { label: `${tick(state.sleepEnd)}End of current track`, fn: () => setSleep(-1) },
  ], true);
  e.stopPropagation();
};

// Rename playlist, filter/sort, shortcuts modal
document.addEventListener("click", e => {
  const t = e.target;
  const rn = t.closest("[data-renamepl]");
  if (rn) {
    const p = userPl(rn.dataset.renamepl); const name = (prompt("Rename playlist", p.name) || "").trim();
    if (name) { p.name = name; save("sc_userpls", state.userPls); renderLibrary(); refreshView(); }
    return;
  }
  if (t.closest("[data-closefull]")) return closeFull();
  if (t.closest("[data-openkb]")) return $("kbModal").classList.remove("hidden");
  if (t.closest("[data-closekb]") || t === $("kbModal")) return $("kbModal").classList.add("hidden");
});
document.addEventListener("input", e => {
  if (e.target.id === "plFilter") { state.filt[e.target.dataset.route] = e.target.value; updateTracks(e.target.dataset.route); }
});
document.addEventListener("change", e => {
  if (e.target.id === "plSort") { state.sort[e.target.dataset.route] = e.target.value; updateTracks(e.target.dataset.route); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeFull(); $("kbModal").classList.add("hidden"); closeMenu(); return; }
  if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (e.key === "?") $("kbModal").classList.toggle("hidden");
  else if (k === "m") $("muteBtn").click();
  else if (k === "s") $("shuffleBtn").click();
  else if (k === "r") $("repeatBtn").click();
  else if (k === "l") $("likeBtn").click();
  else if (k === "f") state.fullOpen ? closeFull() : openFull();
  else if (e.key === "ArrowUp") { e.preventDefault(); vol.value = Math.min(100, +vol.value + 5); applyVol(); }
  else if (e.key === "ArrowDown") { e.preventDefault(); vol.value = Math.max(0, +vol.value - 5); applyVol(); }
  else if (!e.shiftKey && e.key === "ArrowRight" && audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
  else if (!e.shiftKey && e.key === "ArrowLeft") audio.currentTime = Math.max(0, audio.currentTime - 5);
});

// Resume last session
let lastSave = 0;
function saveSession() {
  if (state.index < 0) return;
  save("sc_session", { queue: state.queue, index: state.index, ctx: state.ctx, t: audio.currentTime || 0, shuffle: state.shuffle, repeat: state.repeat, vol: audio.volume, speed: state.speed });
}
function saveSessionThrottled() { const n = Date.now(); if (n - lastSave > 2000) { lastSave = n; saveSession(); } }
window.addEventListener("beforeunload", saveSession);
audio.addEventListener("pause", saveSession);
function restoreSession() {
  const ses = load("sc_session", null);
  if (!ses || !Array.isArray(ses.queue) || !ses.queue.length || !ses.queue.every(id => song(id)) || !song(ses.queue[ses.index])) return;
  state.queue = ses.queue; state.index = ses.index; state.ctx = ses.ctx || null;
  state.shuffle = !!ses.shuffle; state.repeat = ses.repeat || "off"; state.speed = ses.speed || 1;
  vol.value = Math.round((ses.vol ?? 0.7) * 100); applyVol(); if (+vol.value > 0) state.lastVol = vol.value / 100;
  state.pendingSeek = ses.t || 0;
  loadAndPlay(false); syncModes(); updateSettingsBtn();
}

// ---------- Init ----------
audio.volume = 0.7; setRange(vol); setRange(seek);
state.libFilter = null;
// Deep links: index.html#premium, #radio, #podcast:lex, #pl:hinglish ...
function initialRoute() {
  const r = decodeURIComponent(location.hash.slice(1));
  if (!/^(home|search|radio|podcasts|videos|premium|about|contact|help|account|queue|(podcast|info|pl|al|artist|checkout):\w+)$/.test(r)) return "home";
  try { if (/^(pl|al|artist):/.test(r)) col(r); if (r.startsWith("podcast:") && !PODCASTS.some(p => "podcast:" + p.id === r)) return "home"; if (r.startsWith("info:") && !INFO[r.slice(5)]) return "home"; } catch { return "home"; }
  return r;
}
go(initialRoute());
restoreSession();
function playcard(index) {
  const customSongs = [14, 13, 15, 16, 17, 18];
  const startIndex = index - 1;
  if (startIndex >= 0 && startIndex < customSongs.length) {
    playIds(customSongs, startIndex, null);
  }
}
