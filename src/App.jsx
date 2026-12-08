import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useCollection } from "./useFirestore";

/* ─── ICONS ──────────────────────────────────────────────────────────────── */
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18"/><path d="M8 2v4M16 2v4"/></>,
    pen: <><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    chevronL: <><polyline points="15 18 9 12 15 6"/></>,
    chevronR: <><polyline points="9 18 15 12 9 6"/></>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></>,
    facebook: <><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></>,
    tiktok: <><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    bell: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    lock: <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
    user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    type: <><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    sliders: <><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></>,
    tag: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
    hash: <><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></>,
    messageCircle: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
    euro: <><path d="M4 10h12M4 14h12M19 6a7 7 0 1 0 0 12"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    trendUp: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    trendDown: <><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></>,
    receipt: <><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="14" y2="16"/></>,
    repeat: <><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></>,
    arrowUp: <><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></>,
    arrowDown: <><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></>,
    fileText: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,
    palette: <><circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

/* ─── FONTS ──────────────────────────────────────────────────────────────── */
const FONT_OPTIONS = [
  { id: "outfit",    label: "Outfit",      import: "Outfit:wght@300;400;500;600;700" },
  { id: "inter",     label: "Inter",       import: "Inter:wght@300;400;500;600;700" },
  { id: "dm-sans",   label: "DM Sans",     import: "DM+Sans:wght@300;400;500;600;700" },
  { id: "nunito",    label: "Nunito",      import: "Nunito:wght@300;400;500;600;700" },
  { id: "poppins",   label: "Poppins",     import: "Poppins:wght@300;400;500;600;700" },
  { id: "raleway",   label: "Raleway",     import: "Raleway:wght@300;400;500;600;700" },
  { id: "lato",      label: "Lato",        import: "Lato:wght@300;400;700" },
  { id: "manrope",   label: "Manrope",     import: "Manrope:wght@300;400;500;600;700" },
];
const FONT_SIZES = [
  { id: "xs",  label: "Molto piccolo", base: 12 },
  { id: "sm",  label: "Piccolo",       base: 13 },
  { id: "md",  label: "Normale",       base: 14 },
  { id: "lg",  label: "Grande",        base: 15 },
  { id: "xl",  label: "Molto grande",  base: 17 },
];

/* ─── CONSTANTS ──────────────────────────────────────────────────────────── */
const PLATFORMS = ["Instagram", "Facebook", "TikTok", "Tutte"];
const POST_STATUSES = ["Da Girare", "Da Editare", "Pronto", "Programmato", "Pubblicato"];
const STATUS_COLORS = {
  "Da Girare":   { bg: "#F0A22B", light: "#FCEFD5", text: "#6A4308" },
  "Da Editare":  { bg: "#E5484D", light: "#FCE4E5", text: "#7A1F22" },
  "Pronto":      { bg: "#2FB673", light: "#DDF5E7", text: "#14532D" },
  "Programmato": { bg: "#6C63FF", light: "#E8E6FF", text: "#2E2A8A" },
  "Pubblicato":  { bg: "#2AA7E0", light: "#DDF1FB", text: "#0D4A6B" },
};
const PALETTE = ["#e74c3c","#e91e63","#9c27b0","#673ab7","#3f51b5","#2196f3","#03a9f4","#00bcd4","#009688","#4caf50","#8bc34a","#cddc39","#ffeb3b","#ffc107","#ff9800","#ff5722","#795548","#607d8b","#f06292","#ba68c8","#81d4fa","#80cbc4","#a5d6a7","#ffcc02","#ff7043","#26c6da","#66bb6a","#ab47bc","#5c6bc0","#ec407a"];
const DAYS_IT   = ["Dom","Lun","Mar","Mer","Gio","Ven","Sab"];
const MONTHS_IT = ["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
const PICONS    = { "Instagram": "instagram", "Facebook": "facebook", "TikTok": "tiktok", "Tutte": "globe" };

function genId() { return "id_" + Math.random().toString(36).slice(2, 9); }
function fmtDate(d) { if (!d) return ""; const dt = typeof d === "string" ? new Date(d + "T00:00:00") : d; return `${String(dt.getDate()).padStart(2,"0")}/${String(dt.getMonth()+1).padStart(2,"0")}/${dt.getFullYear()}`; }
function isoDate(y, m, d) { return `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`; }
function today() { const n = new Date(); return isoDate(n.getFullYear(), n.getMonth(), n.getDate()); }
function useLS(key, init) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV];
}

/* ─── HASHTAG UTILITIES ──────────────────────────────────────────────────── */
// Extract #hashtags exactly as typed — no splitting, no re-casing. The
// person catalogs and capitalizes hashtags themselves; this only reads
// what's already on the page.
function extractHashtags(text) {
  if (!text) return [];
  const matches = text.match(/#[\p{L}0-9_]+/gu) || [];
  // De-duplicate case-insensitively but keep the first-seen casing
  const seen = new Map();
  for (const m of matches) {
    const key = m.toLowerCase();
    if (!seen.has(key)) seen.set(key, m);
  }
  return [...seen.values()];
}

// The date the "clean" hashtag catalog starts from. Older posts may still
// contain hashtags mangled by an earlier, since-removed auto-splitting
// migration; those are excluded from the catalog/dropdowns going forward
// rather than trying to guess/repair them. Set once, at the point this fix
// shipped, so counting is stable across reloads.
const HASHTAG_CATALOG_START_DATE = "2026-08-17";

// Given all posts, build a map: clientId -> [{tag, count, lastUsed}] sorted by count desc.
// Only counts posts on/after HASHTAG_CATALOG_START_DATE.
function buildHashtagIndex(posts) {
  const byClient = {};
  for (const p of posts) {
    if (!p.clientId) continue;
    if (!p.date || p.date < HASHTAG_CATALOG_START_DATE) continue;
    const tags = new Set([
      ...extractHashtags(p.caption || ""),
      ...extractHashtags(p.hashtags || ""),
    ]);
    if (tags.size === 0) continue;
    if (!byClient[p.clientId]) byClient[p.clientId] = {};
    for (const tag of tags) {
      if (!byClient[p.clientId][tag]) byClient[p.clientId][tag] = { tag, count: 0, lastUsed: p.date || "" };
      byClient[p.clientId][tag].count += 1;
      if ((p.date || "") > byClient[p.clientId][tag].lastUsed) byClient[p.clientId][tag].lastUsed = p.date || "";
    }
  }
  const result = {};
  for (const clientId in byClient) {
    result[clientId] = Object.values(byClient[clientId]);
  }
  return result;
}

// Remove a hashtag (case-insensitive, whole-token match) from a post's
// caption and hashtags fields, cleaning up extra whitespace left behind.
function removeHashtagFromText(text, tag) {
  if (!text) return text;
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(escaped + "(?![\\p{L}0-9_])", "giu");
  return text.replace(re, "").replace(/[ \t]{2,}/g, " ").replace(/\s+$/gm, "").trim();
}

// ── Caption <-> hashtag cells helpers ───────────────────────────────────────
function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

// Is this hashtag present in the text as a whole token (case-insensitive)?
function textHasHashtag(text, tag) {
  if (!text || !tag) return false;
  const key = tag.toLowerCase();
  return (text.match(/#[\p{L}0-9_]+/gu) || []).some(m => m.toLowerCase() === key);
}

// Replace the first whole-token occurrence of `oldTag` with `newTag`.
// Returns { text, cursor } or null when oldTag isn't in the text.
function replaceHashtagInText(text, oldTag, newTag) {
  const re = new RegExp("#[\\p{L}0-9_]+", "gu");
  let m;
  while ((m = re.exec(text))) {
    if (m[0].toLowerCase() === oldTag.toLowerCase()) {
      const out = text.slice(0, m.index) + newTag + text.slice(m.index + m[0].length);
      return { text: out, cursor: m.index + newTag.length };
    }
  }
  return null;
}

// Remove the first whole-token occurrence of `tag`, tidying the spaces around it.
function cutHashtagFromText(text, tag) {
  const re = new RegExp("#[\\p{L}0-9_]+", "gu");
  let m;
  while ((m = re.exec(text))) {
    if (m[0].toLowerCase() === tag.toLowerCase()) {
      let before = text.slice(0, m.index), after = text.slice(m.index + m[0].length);
      // keep exactly one space between the neighbours if both sides have text on the same line
      before = before.replace(/[ \t]+$/, "");
      after = after.replace(/^[ \t]+/, "");
      const sep = (before && !before.endsWith("\n") && after && !after.startsWith("\n")) ? " " : "";
      return { text: before + sep + after, cursor: before.length + sep.length };
    }
  }
  return null;
}

// Insert a hashtag at `pos`, always separated from its neighbours by one space.
function insertHashtagInText(text, tag, pos) {
  const p = (pos == null || pos > text.length) ? text.length : pos;
  let before = text.slice(0, p).replace(/[ \t]+$/, "");
  let after = text.slice(p).replace(/^[ \t]+/, "");
  const lead = (before === "" || before.endsWith("\n")) ? "" : " ";
  const trail = (after === "" || after.startsWith("\n")) ? "" : " ";
  const head = before + lead + tag + trail;
  return { text: head + after, cursor: head.length };
}

// Overlay click-to-close that only fires when the press STARTED and ENDED on
// the dark overlay itself. A text selection dragged out of a panel ends with a
// click on the overlay, which used to close the panel and lose the edits.
let _overlayPressedOnSelf = false;
function overlayClose(fn) {
  return {
    onPointerDown: e => { _overlayPressedOnSelf = e.target === e.currentTarget; },
    onClick: e => {
      const ok = _overlayPressedOnSelf && e.target === e.currentTarget;
      _overlayPressedOnSelf = false;
      if (ok) fn();
    },
  };
}

// ── Risultati (insight) di un post pubblicato ─────────────────────────────
// Campi: [chiave, etichetta, tipo]  tipo: "int" (numero intero) | "sec" (secondi) | "pct" (0-100)
const INS_MAIN = [
  ["views","Visualizzazioni","int"], ["reach","Account raggiunti","int"],
  ["avgWatch","Tempo medio di visualizzazione (sec)","sec"], ["duration","Durata del reel (sec)","sec"],
  ["saves","Salvataggi","int"], ["shares","Condivisioni (invii)","int"],
  ["comments","Commenti","int"], ["follows","Nuovi follower dal reel","int"],
  ["nonFollowerPct","Visualizzazioni da non follower (%)","pct"], ["dms","DM ricevuti (parola chiave)","int"],
];
const INS_CURVE = [
  ["ret3","Ancora a guardare dopo 3 sec (%)","pct"], ["retMid","Ancora a guardare a metà reel (%)","pct"],
  ["retEnd","Ancora a guardare alla fine (%)","pct"],
];
function cleanInsInput(raw, type) {
  let v = String(raw ?? "");
  if (type === "int") return v.replace(/\D/g, "");
  v = v.replace(",", ".").replace(/[^0-9.]/g, "");
  const i = v.indexOf(".");
  if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, "");
  if (type === "pct" && v !== "" && parseFloat(v) > 100) v = "100";
  return v;
}
// Converte in numeri al salvataggio; restituisce null se non c'è nessun dato.
function finalizeIns(ins, prevReadAt) {
  const out = {};
  for (const [k] of [...INS_MAIN, ...INS_CURVE]) {
    const raw = ins?.[k];
    if (raw === "" || raw == null) continue;
    const n = Number(raw);
    if (Number.isFinite(n)) out[k] = n;
  }
  if (!Object.keys(out).length) return null;
  out.readAt = prevReadAt || today();
  return out;
}

// Textarea that grows with its content (paste, typing, reopening a saved post).
function AutoTextarea({ value, onChange, minHeight = 52, innerRef, ...rest }) {
  const localRef = useRef(null);
  const ref = innerRef || localRef;
  function fit() {
    const el = ref.current;
    if (!el) return;
    const scroller = el.closest(".modal");
    const st = scroller ? scroller.scrollTop : 0;
    el.style.height = "auto";
    el.style.height = Math.max(minHeight, el.scrollHeight + 2) + "px";
    if (scroller) scroller.scrollTop = st;
  }
  useLayoutEffect(fit, [value]);
  useEffect(() => {
    window.addEventListener("resize", fit);
    const t = setTimeout(fit, 120); // after fonts/animation settle
    return () => { window.removeEventListener("resize", fit); clearTimeout(t); };
  }, []);
  return <textarea ref={ref} className="input" value={value} onChange={onChange}
    style={{ minHeight, resize:"none", overflow:"hidden" }} {...rest}/>;
}

/* ─── GLOBAL CSS ─────────────────────────────────────────────────────────── */
function buildCSS(fontFamily, fontSize) {
  return `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #F4F5F7; --surface: #FFFFFF; --surface2: #F8F9FB; --surface3: #EEF0F3;
      --border: #EEF0F3; --border2: #E2E5EA;
      --text: #1C1C1E; --text2: #6F7075; --text3: #A1A1A6;
      --accent: #1F7A5C; --accent2: #186349; --accentbg: #DCF1E7;
      --danger: #E5484D; --dangerbg: #FCE4E5;
      --warn: #F0A22B; --warnbg: #FCEFD5;
      --shadow: 0 1px 2px rgba(20,20,30,.04), 0 8px 24px rgba(20,20,30,.05);
      --shadow2: 0 24px 64px rgba(20,20,30,.16);
      --radius: 20px; --radius2: 14px; --pill: 999px;
      --font: '${fontFamily}', system-ui, sans-serif;
      --fs: ${fontSize}px;
      --fs-sm: ${fontSize - 1.5}px; --fs-xs: ${fontSize - 2.5}px;
      --fs-lg: ${fontSize + 2}px; --fs-xl: ${fontSize + 8}px;
      --fs-2xl: ${fontSize + 14}px;
      --transition: all .16s cubic-bezier(.4,0,.2,1);
    }
    body { font-family: var(--font); background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased; font-size: var(--fs); }
    input, select, textarea, button { font-family: var(--font); font-size: var(--fs); }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: calc(var(--fs) * .65) calc(var(--fs) * 1.15); border-radius: var(--pill); border: none; cursor: pointer; font-size: var(--fs-sm); font-weight: 500; font-family: var(--font); transition: var(--transition); user-select: none; white-space: nowrap; line-height: 1.4; }
    .btn:active { transform: scale(.97); }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: var(--accent2); }
    .btn-primary:disabled { opacity: .45; cursor: not-allowed; transform: none; }
    .btn-ghost { background: var(--surface); color: var(--text); box-shadow: var(--shadow); }
    .btn-ghost:hover { background: var(--surface2); }
    .btn-danger { background: var(--dangerbg); color: #7A1F22; }
    .btn-danger:hover { background: var(--danger); color: #fff; }
    .btn-sm { padding: calc(var(--fs-sm) * .5) calc(var(--fs-sm) * .95); font-size: var(--fs-xs); }
    .btn-icon { padding: calc(var(--fs) * .5); border-radius: 12px; width: calc(var(--fs) * 2.3); height: calc(var(--fs) * 2.3); }

    .input { width: 100%; padding: calc(var(--fs) * .72) calc(var(--fs) * .95); border-radius: var(--radius2); background: var(--surface2); border: 1.5px solid transparent; color: var(--text); font-size: var(--fs); font-family: var(--font); transition: var(--transition); outline: none; }
    .input:focus { background: var(--surface); border-color: var(--accent); box-shadow: 0 0 0 4px var(--accentbg); }
    .input::placeholder { color: var(--text3); }

    .card { background: var(--surface); border-radius: var(--radius); border: none; box-shadow: var(--shadow); }
    .nav-item { display: flex; align-items: center; gap: 11px; width: 100%; padding: calc(var(--fs) * .7) calc(var(--fs) * .95); border: none; cursor: pointer; font-size: var(--fs-sm); font-weight: 500; font-family: var(--font); border-radius: var(--radius2); transition: var(--transition); background: transparent; color: var(--text2); text-align: left; }
    .nav-item:hover { background: rgba(0,0,0,.035); color: var(--text); }
    .nav-item.active { background: var(--surface); color: var(--accent); box-shadow: var(--shadow); }

    .stat-card { background: var(--surface); border: none; border-radius: var(--radius); padding: calc(var(--fs) * 1.4) calc(var(--fs) * 1.5); cursor: pointer; transition: var(--transition); box-shadow: var(--shadow); }
    .stat-card:hover { transform: translateY(-2px); }
    .stat-card.active { box-shadow: 0 0 0 2px var(--accent), var(--shadow); }

    .post-row { display: flex; align-items: center; gap: 12px; padding: calc(var(--fs) * .78) calc(var(--fs) * .8); border-radius: var(--radius2); background: transparent; border: none; transition: var(--transition); cursor: pointer; }
    .post-row:hover { background: var(--surface2); }

    .dash-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
    @media (max-width: 768px) { .dash-two { grid-template-columns: minmax(0, 1fr); } }
    .rw-row { display: grid; grid-template-columns: 130px 1fr 190px; gap: 12px; align-items: center; padding: 10px 0; border-top: 1px solid var(--border); }
    .rw-card { display: flex; gap: 22px; align-items: center; padding: 14px 16px; background: var(--surface); border-radius: var(--radius); box-shadow: var(--shadow); }
    .rw-card .rw-left { display: flex; gap: 14px; align-items: center; width: 290px; flex-shrink: 0; }
    .rw-card .rw-strip { flex: 1; min-width: 0; }
    .rw-cells { display: grid; grid-template-columns: repeat(30, minmax(0, 1fr)); gap: 3px; }
    @media (max-width: 768px) {
      .rw-row { grid-template-columns: minmax(0,1fr) auto; row-gap: 6px; }
      .rw-row .rw-track { grid-column: 1 / -1; order: 3; }
      .rw-card { flex-direction: column; align-items: stretch; gap: 12px; }
      .rw-card .rw-left { width: auto; }
      .rw-cells { grid-template-columns: repeat(15, minmax(0, 1fr)); gap: 4px; }
    }
    .modal .input, .modal select, .modal textarea { min-width: 0; max-width: 100%; }
    .post-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .post-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    @media (max-width: 480px) { .post-grid3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } .post-grid3 > :first-child { grid-column: 1 / -1; } }
    .modal-overlay { position: fixed; inset: 0; background: rgba(20,20,30,.28); backdrop-filter: blur(6px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .modal { background: var(--surface); border-radius: 24px; border: none; box-shadow: var(--shadow2); width: 100%; max-width: 640px; max-height: 92vh; overflow-y: auto; overflow-x: hidden; animation: slideUp .22s cubic-bezier(.4,0,.2,1); }
    @keyframes slideUp { from { opacity:0; transform: translateY(14px); } to { opacity:1; transform: translateY(0); } }

    .cal-cell { background: var(--surface); min-height: 96px; padding: 6px; border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); cursor: pointer; transition: background .12s; }
    .cal-cell:hover { background: var(--surface2); }
    .cal-cell.today { background: var(--accentbg); }
    .cal-cell.other-month { background: var(--surface2); }
    .cal-cell.other-month .cal-day-num { color: var(--text3); }

    .cal-tag { font-size: var(--fs-xs); padding: 3px 7px; border-radius: 8px; margin-bottom: 3px; cursor: pointer; transition: var(--transition); display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden; }
    .cal-tag:hover { filter: brightness(.95); }

    .tooltip { position: fixed; z-index: 9999; pointer-events: none; background: #1C1C1E; color: #fff; border-radius: 14px; padding: 10px 14px; font-size: var(--fs-xs); max-width: 240px; box-shadow: var(--shadow2); animation: fadeIn .12s ease; }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }

    .pill-tabs { display: inline-flex; background: var(--surface3); border-radius: var(--pill); padding: 4px; gap: 2px; border: none; }
    .pill-tab { padding: calc(var(--fs-sm) * .55) calc(var(--fs-sm) * 1.15); border-radius: var(--pill); border: none; cursor: pointer; font-size: var(--fs-sm); font-weight: 500; font-family: var(--font); transition: var(--transition); background: transparent; color: var(--text2); }
    @media (max-width: 768px) { .settings-tabs { max-width: 100%; } .settings-tabs .pill-tab { padding: 8px 10px; } }
    @media (max-width: 440px) { .settings-tabs .pill-tab svg { display: none; } }
    .pill-tab.active { background: var(--surface); color: var(--text); box-shadow: var(--shadow); }
    .pill-tab:hover:not(.active) { color: var(--text); }

    .chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px; border-radius: var(--pill); font-size: var(--fs-xs); font-weight: 500; border: none; }
    .label { font-size: var(--fs-xs); font-weight: 500; color: var(--text2); margin-bottom: 6px; display: block; }
    .field { display: flex; flex-direction: column; }
    .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: calc(var(--fs) * 1.5); flex-wrap: wrap; gap: 12px; }
    .page-title { font-size: var(--fs-xl); font-weight: 600; color: var(--text); letter-spacing: -.01em; }
    .empty-state { text-align: center; padding: calc(var(--fs) * 3) 20px; color: var(--text3); }
    .title-tt { display: none !important; }
    div:hover > div > .title-tt { display: block !important; }
    .vert-title-cell:hover .title-tt { display: block !important; }
    .empty-state svg { margin-bottom: 12px; opacity: .4; }
    .empty-state p { font-size: var(--fs); }

    .ctag { flex: none; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px;
      font-size: 9.5px; font-weight: 700; letter-spacing: .02em; line-height: 1; box-sizing: border-box; }
    .cal-filter { display: flex; flex-wrap: wrap; gap: 6px; margin: -6px 0 14px; }
    .cf-chip { border: 1.5px solid var(--border); background: var(--surface); font: inherit; font-size: var(--fs-xs);
      padding: 5px 11px 5px 9px; border-radius: 99px; cursor: pointer; color: var(--text); display: inline-flex;
      align-items: center; gap: 6px; white-space: nowrap; max-width: 100%; transition: var(--transition); }
    .cf-chip.on { font-weight: 600; }
    .cf-chip.all.on { background: var(--text); border-color: var(--text); color: var(--surface); }
    .cf-dot { width: 9px; height: 9px; border-radius: 50%; flex: none; }
    .cal-fbanner { display: flex; align-items: center; gap: 8px; font-size: var(--fs-xs); padding: 7px 12px;
      border-radius: 10px; margin: -6px 0 14px; color: var(--text); background: var(--surface); border: 1.5px solid var(--border); }
    .cal-fbanner button { margin-left: auto; border: none; background: none; font: inherit; font-weight: 600;
      color: var(--accent); text-decoration: underline; cursor: pointer; padding: 0; white-space: nowrap; }
    @media (max-width: 768px) { .cal-filter, .cal-fbanner { margin: 0 14px 10px; } }
    .cal-month { display: grid; grid-template-columns: var(--msw, 30px) minmax(0, 1fr); }
    #cal-scroll-body-mobile { --msw: 28px; }
    .cal-mstrip { min-width: 0; }
    .cal-mlab { position: sticky; top: 6px; writing-mode: vertical-rl; transform: rotate(180deg);
      text-transform: uppercase; font-weight: 700; font-size: 15px; letter-spacing: .2em; white-space: nowrap;
      width: 100%; padding: 10px 0; line-height: 1; text-align: left; pointer-events: none; user-select: none; }
    #cal-scroll-body-mobile .cal-mlab { font-size: 14px; }
    .cal-mdays { min-width: 0; }
    #cal-scroll-body, #cal-scroll-body-mobile {
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
    }

    /* ── RESPONSIVE MOBILE ── */
    @media (max-width: 768px) {
      .sidebar { display: none !important; }
      .mob-nav-bar { display: flex !important; }
      .main-content { padding-bottom: 84px !important; }
      .section-header { flex-direction: column; align-items: flex-start; gap: 10px; }
      .page-title { font-size: var(--fs-lg) !important; }
      .stat-grid { grid-template-columns: 1fr 1fr !important; }
      .clients-grid { grid-template-columns: 1fr !important; }
      .modal { max-width: 100% !important; margin: 0 !important; border-radius: 24px 24px 0 0 !important; max-height: 92vh !important; }
      .modal-overlay { align-items: flex-end !important; padding: 0 !important; }
      .post-row { flex-wrap: wrap; }
      .cal-desktop { display: none !important; }
      .cal-mobile  { display: block !important; }
      .cal-page    { padding: 0 !important; height: 100%; }
    }
    @media (min-width: 769px) {
      .mob-nav-bar  { display: none !important; }
      .sidebar      { display: flex !important; }
      .cal-desktop  { display: block !important; }
      .cal-mobile   { display: none !important; }
    }
  `;
}

/* ─── APP ────────────────────────────────────────────────────────────────── */
export default function App() {
  // Firestore collections — synced across all devices
  const usersCol   = useCollection("users");
  const clientsCol = useCollection("clients");
  const postsCol   = useCollection("posts");
  const labelsCol  = useCollection("labels");
  const memoryCol  = useCollection("memory");
  const financeCol = useCollection("finance");

  // Local-only state (per device)
  const [currentUser, setCurrentUser] = useLS("scm_current", null);
  const [fontId,      setFontId]      = useLS("scm_font",    "poppins");
  const [fontSizeId,  setFontSizeId]  = useLS("scm_fsize",   "lg");
  const [section, setSection] = useState("dashboard");
  const [calFocus, setCalFocus] = useState(null); // {date, postId?} — dal Dashboard al Calendario

  // Loading state
  const loading = !usersCol.ready || !clientsCol.ready || !postsCol.ready;

  // Derived data
  const users   = usersCol.data   || [];
  const clients = clientsCol.data || [];
  const posts   = postsCol.data   || [];

  // Labels: stored as single doc "config" in labels collection
  const labelsDoc = (labelsCol.data || []).find(d => d.id === "config") || {};
  function lbl(key, fb) { return labelsDoc[key] ?? fb; }
  async function setLbl(key, val) {
    await labelsCol.save({ ...labelsDoc, id: "config", [key]: val });
  }

  // Memory: stored as single doc "config" in memory collection
  const memoryDoc = (memoryCol.data || []).find(d => d.id === "config") || { id:"config", captions:[], hashtags:[], firstComments:[] };
  async function addMemory(type, val) {
    if (!val?.trim()) return;
    const updated = { ...memoryDoc, [type]: [...new Set([val, ...(memoryDoc[type] || [])])].slice(0, 30) };
    await memoryCol.save(updated);
  }

  const finance = financeCol.data || [];

  // Esporta tutti i dati in un solo file (le password degli utenti NON vengono incluse).
  function buildExport() {
    const stripUser = ({ password, pw, ...u }) => u;
    const byDate = (a, b) => String(a.date || "").localeCompare(String(b.date || ""));
    const out = {
      app: "SocialCal",
      exportedAt: new Date().toISOString(),
      clients: clients,
      posts: [...posts].sort(byDate),
      finance: finance,
      labels: labelsCol.data || [],
      memory: memoryCol.data || [],
      users: users.map(stripUser),
    };
    out.counts = { clients: out.clients.length, posts: out.posts.length, finance: out.finance.length, users: out.users.length };
    return out;
  }
  async function saveFinanceDoc(doc)   { await financeCol.save(doc); }
  async function deleteFinanceDoc(id)  { await financeCol.remove(id); }

  // Finance memory: descriptions, categories stored in a single doc
  const finMemDoc = (financeCol.data || []).find(d => d.id === "__mem__") || { id:"__mem__", descriptions:[], categories:[] };
  async function addFinMemory(type, val) {
    if (!val?.trim()) return;
    const updated = { ...finMemDoc, [type]: [...new Set([val, ...(finMemDoc[type] || [])])].slice(0, 50) };
    await financeCol.save(updated);
  }

  // Wrapped setters that sync to Firestore
  async function saveUser(u)   { await usersCol.save(u); }
  async function saveUsers(us) { for (const u of us) await usersCol.save(u); }
  async function deleteUser(id){ await usersCol.remove(id); }

  async function saveClient(c)  { await clientsCol.save(c); }
  async function deleteClient(id){ await clientsCol.remove(id); }

  async function savePost(p)   { await postsCol.save(p); }
  async function deletePost(id){ await postsCol.remove(id); }


  const fontObj     = FONT_OPTIONS.find(f => f.id === fontId) || FONT_OPTIONS[0];
  const fontSizeObj = FONT_SIZES.find(f => f.id === fontSizeId) || FONT_SIZES[2];

  useEffect(() => {
    let link = document.getElementById("scm-font-link");
    if (!link) { link = document.createElement("link"); link.id = "scm-font-link"; link.rel = "stylesheet"; document.head.appendChild(link); }
    link.href = `https://fonts.googleapis.com/css2?family=${fontObj.import}&display=swap`;
  }, [fontObj]);

  useEffect(() => {
    let style = document.getElementById("scm-style");
    if (!style) { style = document.createElement("style"); style.id = "scm-style"; document.head.appendChild(style); }
    style.textContent = buildCSS(fontObj.label, fontSizeObj.base);
  }, [fontObj, fontSizeObj]);

  if (loading) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", background:"var(--bg)", flexDirection:"column", gap:16 }}>
      <div style={{ width:40, height:40, border:"3px solid var(--border)", borderTop:"3px solid var(--accent)", borderRadius:"50%", animation:"spin 0.8s linear infinite" }}/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ fontSize:"var(--fs-sm)", color:"var(--text3)" }}>Caricamento...</div>
    </div>
  );

  const user    = users.find(u => u.id === currentUser);
  const isAdmin = user?.role === "admin";

  if (users.length === 0) return (
    <SetupAdmin onDone={async u => { await saveUser(u); setCurrentUser(u.id); }} />
  );
  if (!user) return <Login users={users} onLogin={id => setCurrentUser(id)} />;

  const nav = [
    { id: "dashboard", icon: "grid",     label: lbl("nav_dashboard", "Dashboard") },
    { id: "calendar",  icon: "calendar", label: lbl("nav_calendar",  "Calendario") },
    { id: "posts",     icon: "pen",      label: lbl("nav_posts",     "Post") },
    { id: "clients",   icon: "users",    label: lbl("nav_clients",   "Clienti") },
    { id: "finance",   icon: "euro",     label: lbl("nav_finance",   "Gestionale") },
    { id: "hashtags",  icon: "hash",     label: lbl("nav_hashtags",  "Hashtag") },
    ...(isAdmin ? [{ id: "settings", icon: "settings", label: lbl("nav_settings", "Impostazioni") }] : []),
  ];

  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden" }}>
      <aside className="sidebar" style={{ width:232, flexShrink:0, background:"transparent", display:"flex", flexDirection:"column", overflowY:"auto", padding:"20px 14px" }}>
        <div style={{ padding:"8px 10px 22px" }}>
          <div style={{ fontSize:"var(--fs-lg)", fontWeight:600, color:"var(--text)", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ background:"var(--accent)", borderRadius:12, width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name="bell" size={18} color="#fff" />
            </div>
            <div>
              <div>{lbl("app_name", "SocialCal")}</div>
              <div style={{ fontSize:"var(--fs-xs)", color:"var(--text2)", fontWeight:400 }}>Editorial manager</div>
            </div>
          </div>
        </div>
        <nav style={{ flex:1, display:"flex", flexDirection:"column", gap:6 }}>
          {nav.map(n => (
            <button key={n.id} className={"nav-item" + (section===n.id ? " active" : "")} onClick={() => { setCalFocus(null); setSection(n.id); }}>
              <Icon name={n.icon} size={15} color={section===n.id ? "var(--accent)" : "var(--text3)"} />
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
        <div style={{ padding:12, background:"var(--surface)", borderRadius:"var(--radius2)", boxShadow:"var(--shadow)", marginTop:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:9 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:"var(--accentbg)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:600, color:"#0F4A37", fontSize:"var(--fs-sm)", flexShrink:0 }}>
              {user.name?.[0]?.toUpperCase()}
            </div>
            <div style={{ minWidth:0 }}>
              <div style={{ fontSize:"var(--fs-sm)", fontWeight:600, color:"var(--text)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{user.name}</div>
              <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)" }}>{isAdmin ? "Admin" : user.role}</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ width:"100%" }} onClick={() => setCurrentUser(null)}>
            <Icon name="logout" size={13} /> Esci
          </button>
        </div>
      </aside>

      <main className="main-content" style={{ flex:1, overflowY:"auto", background:"var(--bg)", position:"relative" }}>
        {section==="dashboard" && <Dashboard posts={posts} clients={clients}
          onDeletePost={deletePost} onSavePost={savePost} lbl={lbl}
          onOpenCalendar={f => { setCalFocus(f); setSection("calendar"); }} />}
        {section==="calendar"  && <CalendarView focus={calFocus} posts={posts} clients={clients}
          onSavePost={savePost} onDeletePost={deletePost} lbl={lbl} memory={memoryDoc} addMemory={addMemory} />}
        {section==="posts"     && <PostsSection posts={posts} clients={clients}
          onSavePost={savePost} onDeletePost={deletePost} lbl={lbl} memory={memoryDoc} addMemory={addMemory} user={user} />}
        {section==="clients"   && <ClientsSection clients={clients}
          onSaveClient={saveClient} onDeleteClient={deleteClient} posts={posts} lbl={lbl} />}
        {section==="finance"   && <FinanceSection clients={clients} finance={finance} saveFinanceDoc={saveFinanceDoc} deleteFinanceDoc={deleteFinanceDoc} finMemDoc={finMemDoc} addFinMemory={addFinMemory} lbl={lbl}/>}
        {section==="hashtags"  && <HashtagSection posts={posts} clients={clients} onSavePost={savePost} lbl={lbl}/>}
        {section==="settings"  && isAdmin && (
          <Settings users={users} onSaveUser={saveUser} onDeleteUser={deleteUser}
            lbl={lbl} setLbl={setLbl} currentUser={currentUser}
            fontId={fontId} setFontId={setFontId} fontSizeId={fontSizeId} setFontSizeId={setFontSizeId}
            buildExport={buildExport} />
        )}
      </main>

      {/* Mobile bottom nav */}
      <nav className="mob-nav-bar" style={{
        position:"fixed", bottom:"calc(12px + env(safe-area-inset-bottom,0px))", left:12, right:12, zIndex:200,
        background:"var(--surface)", borderRadius:"var(--pill)", padding:6,
        boxShadow:"0 8px 28px rgba(20,20,30,.14)", display:"flex", gap:2
      }}>
        {nav.map(n => (
          <button key={n.id} onClick={()=>{ setCalFocus(null); setSection(n.id); }}
            style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
              padding:"11px 4px", border:"none", cursor:"pointer", borderRadius:"var(--pill)",
              background: section===n.id ? "var(--accent)" : "transparent",
              color: section===n.id ? "#fff" : "var(--text3)", transition:"var(--transition)" }}
            aria-label={n.label}>
            <Icon name={n.icon} size={20} color={section===n.id?"#fff":"var(--text3)"}/>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ─── SETUP ──────────────────────────────────────────────────────────────── */
function SetupAdmin({ onDone }) {
  const [f, setF] = useState({ name:"", email:"", pw:"", pw2:"" });
  const [err, setErr] = useState("");
  function submit() {
    if (!f.name || !f.email || !f.pw) return setErr("Compila tutti i campi");
    if (f.pw !== f.pw2) return setErr("Le password non coincidono");
    if (f.pw.length < 6) return setErr("Minimo 6 caratteri");
    onDone({ id:genId(), name:f.name, email:f.email, password:f.pw, role:"admin", avatar:f.name[0].toUpperCase() });
  }
  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ width:"100%", maxWidth:420 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ width:56, height:56, background:"var(--accentbg)", borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px" }}>
            <Icon name="bell" size={26} color="var(--accent)" />
          </div>
          <h1 style={{ fontSize:"var(--fs-2xl)", fontWeight:700, color:"var(--text)" }}>Benvenuto in SocialCal</h1>
          <p style={{ color:"var(--text2)", fontSize:"var(--fs-sm)", marginTop:8 }}>Crea il tuo account amministratore per iniziare</p>
        </div>
        <div className="card" style={{ padding:26 }}>
          <div style={{ background:"var(--accentbg)", borderRadius:8, padding:"9px 13px", marginBottom:18, fontSize:"var(--fs-sm)", color:"var(--accent)", fontWeight:500, display:"flex", gap:7, alignItems:"center" }}>
            <Icon name="lock" size={13} color="var(--accent)" /> Questo sarà l'unico account amministratore
          </div>
          {err && <Alert type="danger">{err}</Alert>}
          <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
            <MField label="Nome completo"><input className="input" placeholder="es. Giuseppe Rossi" value={f.name} onChange={e=>setF(x=>({...x,name:e.target.value}))}/></MField>
            <MField label="Email"><input className="input" type="email" placeholder="tuaemail@esempio.com" value={f.email} onChange={e=>setF(x=>({...x,email:e.target.value}))}/></MField>
            <MField label="Password"><input className="input" type="password" placeholder="Minimo 6 caratteri" value={f.pw} onChange={e=>setF(x=>({...x,pw:e.target.value}))}/></MField>
            <MField label="Conferma Password"><input className="input" type="password" placeholder="Ripeti la password" value={f.pw2} onChange={e=>setF(x=>({...x,pw2:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&submit()}/></MField>
            <button className="btn btn-primary" style={{ width:"100%", marginTop:4 }} onClick={submit}>
              Crea Account e Inizia <Icon name="chevronR" size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── LOGIN ──────────────────────────────────────────────────────────────── */
function Login({ users, onLogin }) {
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  function login() { const u = users.find(u => u.email===email && u.password===pw); if (u) onLogin(u.id); else setErr("Email o password non corretti"); }
  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ width:"100%", maxWidth:370 }}>
        <div style={{ textAlign:"center", marginBottom:26 }}>
          <div style={{ width:52, height:52, background:"var(--accentbg)", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
            <Icon name="bell" size={24} color="var(--accent)" />
          </div>
          <h1 style={{ fontSize:"var(--fs-xl)", fontWeight:700, color:"var(--text)" }}>SocialCal</h1>
          <p style={{ color:"var(--text2)", fontSize:"var(--fs-sm)", marginTop:5 }}>Accedi per continuare</p>
        </div>
        <div className="card" style={{ padding:24 }}>
          {err && <Alert type="danger" style={{ marginBottom:13 }}>{err}</Alert>}
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <MField label="Email"><input className="input" type="email" placeholder="tuaemail@esempio.com" value={email} onChange={e=>setEmail(e.target.value)}/></MField>
            <MField label="Password"><input className="input" type="password" placeholder="••••••••" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()}/></MField>
            <button className="btn btn-primary" style={{ width:"100%", marginTop:2 }} onClick={login}>Accedi</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── DASHBOARD ──────────────────────────────────────────────────────────── */
/* ─── AUTONOMIA CONTENUTI (quanto durano i contenuti per cliente) ─────────── */
const SHORT_DAYS_IT   = ["dom","lun","mar","mer","gio","ven","sab"];
const SHORT_MONTHS_IT = ["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"];
function dayDiff(a, b) { return Math.round((new Date(a+"T00:00:00") - new Date(b+"T00:00:00")) / 86400000); }
function addDaysISO(ds, n) { const d = new Date(ds+"T00:00:00"); d.setDate(d.getDate()+n); return isoDate(d.getFullYear(), d.getMonth(), d.getDate()); }
function fmtShortDate(ds) { const d = new Date(ds+"T00:00:00"); return `${SHORT_DAYS_IT[d.getDay()]} ${d.getDate()} ${SHORT_MONTHS_IT[d.getMonth()]}`; }
const RUNWAY_COLORS = {
  red:    { bar:"#E5484D", bg:"#FCE4E5", text:"#9B1C22", label:"Muoviti ora" },
  yellow: { bar:"#E8A317", bg:"#FCEFD5", text:"#7A4B05", label:"Pensaci presto" },
  green:  { bar:"#1F9D6B", bg:"#DCF1E7", text:"#14633F", label:"Tutto ok" },
};

// Per un cliente: quanti giorni di contenuti restano (fino all'ultimo post in programma),
// quando iniziare a scrivere, buchi nei giorni di pubblicazione e post ancora da girare.
function computeRunway(client, posts) {
  const t = today();
  const lead = parseInt(client.leadDays) > 0 ? parseInt(client.leadDays) : 15;
  const future = posts.filter(p => p.clientId===client.id && p.date && p.date >= t)
                      .sort((a,b) => a.date.localeCompare(b.date));
  const last = future.length ? future[future.length-1].date : null;
  const remaining = last ? dayDiff(last, t) : 0;
  const level = remaining <= lead ? "red" : remaining <= lead + 15 ? "yellow" : "green";
  const startBy = last ? addDaysISO(last, -lead) : t;
  const lateDays = Math.max(0, dayDiff(t, startBy));
  const toShoot = future.filter(p => p.status === "Da Girare");
  const sched = client.scheduleDays || [];
  const byDate = {};
  future.forEach(p => { (byDate[p.date] = byDate[p.date] || []).push(p); });
  // buchi = giorni di pubblicazione senza post PRIMA dell'ultimo post in programma
  let holes = 0;
  for (let i = 0; i < remaining; i++) {
    const ds = addDaysISO(t, i);
    if (sched.includes(new Date(ds+"T00:00:00").getDay()) && !byDate[ds]) holes++;
  }
  const cells = [];
  for (let i = 0; i < 30; i++) {
    const ds = addDaysISO(t, i);
    const dow = new Date(ds+"T00:00:00").getDay();
    const ps = byDate[ds] || [];
    let kind = "none";
    if (ps.length) kind = ps.some(p => p.status === "Da Girare") ? "shoot" : "post";
    else if (sched.includes(dow)) kind = (last && ds < last) ? "hole" : "free";
    cells.push({ ds, day: new Date(ds+"T00:00:00").getDate(), kind, posts: ps, isToday: i === 0 });
  }
  return { lead, last, remaining, level, startBy, lateDays, toShoot, holes, cells };
}

function RunwayStrip({ client, r, onOpenCalendar }) {
  const col = client.color || "#6366f1";
  return (
    <div>
      <div className="rw-cells">
        {r.cells.map(c => {
          let st = { height:28, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:9.5, fontWeight:600, userSelect:"none", position:"relative" };
          if (c.kind === "post")  st = { ...st, background:col, color:"#fff", cursor:"pointer" };
          if (c.kind === "shoot") st = { ...st, background:`repeating-linear-gradient(135deg, ${col} 0 4px, ${col}66 4px 8px)`, color:"#fff", cursor:"pointer", textShadow:"0 0 3px rgba(0,0,0,.55)" };
          if (c.kind === "hole")  st = { ...st, border:"1.5px dashed var(--danger)", background:"var(--dangerbg)", color:"var(--danger)", cursor:"pointer" };
          if (c.kind === "free")  st = { ...st, border:"1.5px dashed #C7CBD3", background:"var(--surface)", color:"var(--text3)", cursor:"pointer" };
          if (c.kind === "none")  st = { ...st, background:"var(--surface2)", color:"var(--text3)" };
          if (c.isToday) st = { ...st, boxShadow:"0 0 0 2px var(--text)" };
          const clickable = c.kind !== "none";
          const title = `${fmtShortDate(c.ds)}` + (c.posts.length
            ? " — " + c.posts.map(p => `${p.title||"Post"} (${p.status})`).join(", ")
            : c.kind === "hole" ? " — giorno di pubblicazione senza post"
            : c.kind === "free" ? " — giorno previsto, ancora libero" : "");
          return (
            <div key={c.ds} style={st} title={title}
              onClick={clickable ? () => onOpenCalendar && onOpenCalendar({ date:c.ds, postId:c.posts[0]?.id }) : undefined}>
              {c.day}
              {c.posts.length > 1 && <span style={{ position:"absolute", top:-4, right:-3, background:"var(--text)", color:"#fff", borderRadius:99, fontSize:8, padding:"0 4px", lineHeight:"12px" }}>{c.posts.length}</span>}
            </div>
          );
        })}
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:"4px 14px", fontSize:10.5, color:"var(--text3)", marginTop:7 }}>
        <span><span style={{ display:"inline-block", width:12, height:9, borderRadius:3, background:col, marginRight:5 }}/>post in calendario</span>
        <span><span style={{ display:"inline-block", width:12, height:9, borderRadius:3, background:`repeating-linear-gradient(135deg, ${col} 0 3px, ${col}66 3px 6px)`, marginRight:5 }}/>da girare</span>
        <span><span style={{ display:"inline-block", width:12, height:9, borderRadius:3, border:"1.5px dashed var(--danger)", background:"var(--dangerbg)", marginRight:5, verticalAlign:"-1px" }}/>buco</span>
        <span><span style={{ display:"inline-block", width:12, height:9, borderRadius:3, border:"1.5px dashed #C7CBD3", marginRight:5, verticalAlign:"-1px" }}/>giorno previsto libero</span>
      </div>
    </div>
  );
}

function AutonomyBlock({ posts, clients, onOpenCalendar }) {
  if (!clients || clients.length === 0) return null;
  const rows = clients.map(c => ({ c, r: computeRunway(c, posts) })).sort((a,b) => a.r.remaining - b.r.remaining);
  const reds = rows.filter(x => x.r.level === "red");
  const worst = reds[0];
  function whenText(r) {
    if (!r.last) return "non hai nessun contenuto in programma";
    if (r.remaining === 0) return "i contenuti finiscono oggi";
    if (r.remaining === 1) return "i contenuti finiscono domani";
    return `i contenuti finiscono tra ${r.remaining} giorni`;
  }
  function startText(r) {
    if (!r.last) return "Inizia subito a scrivere e girare";
    if (r.lateDays > 0) return `Dovevi iniziare a scrivere ${r.lateDays} ${r.lateDays===1?"giorno":"giorni"} fa`;
    return `Inizia a scrivere entro ${fmtShortDate(r.startBy)}`;
  }
  return (
    <div style={{ marginBottom:26 }}>
      <div style={{ fontWeight:700, fontSize:"var(--fs-lg)", marginBottom:4 }}>Autonomia contenuti</div>
      <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginBottom:14 }}>Quanti giorni di contenuti hai ancora in calendario, cliente per cliente.</div>

      {worst && (
        <div style={{ background:"var(--dangerbg)", borderRadius:"var(--radius)", padding:"14px 18px", display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
          <div style={{ width:34, height:34, borderRadius:"50%", background:"var(--danger)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, flexShrink:0 }}>!</div>
          <div style={{ minWidth:0 }}>
            <div style={{ fontWeight:700, color:"#9B1C22", fontSize:"var(--fs-sm)" }}>{worst.c.name}: {whenText(worst.r)}</div>
            <div style={{ fontSize:"var(--fs-xs)", color:"var(--text2)" }}>
              {startText(worst.r)}{reds.length > 1 ? ` · e altri ${reds.length-1} ${reds.length-1===1?"cliente":"clienti"} in rosso` : ""}
            </div>
          </div>
        </div>
      )}

      {/* A — barre di autonomia */}
      <div className="card" style={{ padding:"8px 20px 12px", marginBottom:14 }}>
        {rows.map(({ c, r }) => {
          const col = RUNWAY_COLORS[r.level];
          const scale = r.lead + 30;
          return (
            <div key={c.id} className="rw-row">
              <div style={{ fontSize:"var(--fs-sm)", fontWeight:600, display:"flex", alignItems:"center", minWidth:0 }}>
                <i style={{ display:"inline-block", width:9, height:9, borderRadius:"50%", background:c.color, marginRight:8, flexShrink:0 }}/>
                <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.name}</span>
              </div>
              <div className="rw-track" style={{ height:14, background:"var(--surface3)", borderRadius:99, position:"relative" }}
                title={`Devi iniziare quando restano ${r.lead} giorni`}>
                <div style={{ height:"100%", width:Math.max(r.remaining ? Math.min(r.remaining/scale,1)*100 : 0, r.remaining ? 2 : 0)+"%", background:col.bar, borderRadius:99 }}/>
                <div style={{ position:"absolute", top:-4, bottom:-4, left:(r.lead/scale*100)+"%", borderLeft:"2px dashed var(--text3)" }}>
                  <span style={{ position:"absolute", top:-14, left:-12, fontSize:9, color:"var(--text3)", whiteSpace:"nowrap" }}>{r.lead}g</span>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontWeight:700, fontSize:"var(--fs-sm)", color:col.bar }}>{r.last ? `${r.remaining} ${r.remaining===1?"giorno":"giorni"}` : "nessun contenuto"}</div>
                <div style={{ fontSize:10.5, color:"var(--text3)" }}>{r.last ? `fino a ${fmtShortDate(r.last)}` : "in programma"}</div>
                {(r.holes > 0 || r.toShoot.length > 0) && (
                  <div style={{ fontSize:10.5, marginTop:2, display:"flex", gap:8, justifyContent:"flex-end", flexWrap:"wrap" }}>
                    {r.toShoot.length > 0 && <span style={{ color:"#7A4B05", background:"#FCEFD5", borderRadius:99, padding:"0 7px", fontWeight:600 }}>{r.toShoot.length} da girare</span>}
                    {r.holes > 0 && <span style={{ color:"var(--danger)", fontWeight:600 }}>{r.holes} {r.holes===1?"buco":"buchi"}</span>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div style={{ fontSize:10.5, color:"var(--text3)", marginTop:8 }}>La linea tratteggiata è il tuo anticipo: sotto quella linea è ora di scrivere e girare.</div>
      </div>

      {/* C + B — una carta per cliente con "quando iniziare" e la striscia dei 30 giorni */}
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {rows.map(({ c, r }) => {
          const col = RUNWAY_COLORS[r.level];
          const pct = Math.min(r.remaining / (r.lead + 30), 1) * 100;
          return (
            <div key={c.id} className="rw-card">
              <div className="rw-left">
                <div style={{ width:76, height:76, borderRadius:"50%", background:`conic-gradient(${col.bar} ${pct}%, var(--surface3) 0)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <div style={{ width:58, height:58, borderRadius:"50%", background:"var(--surface)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", lineHeight:1 }}>
                    <b style={{ fontSize:20 }}>{r.remaining}</b>
                    <small style={{ fontSize:9, color:"var(--text3)" }}>{r.remaining===1?"giorno":"giorni"}</small>
                  </div>
                </div>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:"var(--fs-sm)", display:"flex", alignItems:"center", marginBottom:5 }}>
                    <i style={{ display:"inline-block", width:9, height:9, borderRadius:"50%", background:c.color, marginRight:8, flexShrink:0 }}/>
                    <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.name}</span>
                  </div>
                  <span className="chip" style={{ background:col.bg, color:col.text, borderColor:"transparent", fontSize:11, fontWeight:600 }}>{col.label}</span>
                  <div style={{ fontSize:"var(--fs-xs)", color:"var(--text2)", marginTop:6 }}>{startText(r)}</div>
                  {r.toShoot.length > 0 && (
                    <div style={{ fontSize:"var(--fs-xs)", color:"#7A4B05", marginTop:3, fontWeight:600 }}>
                      {r.toShoot.length} post ancora da girare · il primo per {fmtShortDate(r.toShoot[0].date)}
                    </div>
                  )}
                </div>
              </div>
              <div className="rw-strip"><RunwayStrip client={c} r={r} onOpenCalendar={onOpenCalendar}/></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Dashboard({ posts, clients, onDeletePost, onSavePost, lbl, onOpenCalendar }) {
  const now = new Date();
  const mk  = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}`;
  const thisMonth  = posts.filter(p => p.date?.startsWith(mk));
  const byStatus   = s => posts.filter(p => p.status === s);
  const inProgress = byStatus("Da Editare");
  const upcoming   = posts.filter(p => p.date >= today()).sort((a,b) => a.date.localeCompare(b.date)).slice(0, 10);
  const [filter, setFilter] = useState(null);

  const filtered =
    filter==="thisMonth"  ? thisMonth :
    filter==="clients"    ? posts :
    filter==="scheduled"  ? byStatus("Programmato") :
    filter==="inprogress" ? inProgress :
    filter               ? byStatus(filter) : null;

  const stats = [
    { key:"clients",    icon:"users",    label:"Clienti Attivi",   value:clients.length,                color:"#6366f1" },
    { key:"thisMonth",  icon:"calendar", label:"Post Questo Mese", value:thisMonth.length,               color:"var(--accent)" },
    { key:"scheduled",  icon:"bell",     label:"Da Pubblicare",    value:byStatus("Programmato").length, color:"var(--warn)" },
    { key:"inprogress", icon:"sliders",  label:"Da Editare",       value:inProgress.length,              color:"var(--danger)" },
  ];

  return (
    <div style={{ padding:"clamp(14px,4vw,32px)" }}>
      <div className="section-header">
        <h1 className="page-title">{lbl("dash_title","Dashboard")}</h1>
        <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)" }}>{DAYS_IT[now.getDay()]}, {fmtDate(today())}</div>
      </div>

      <div className="stat-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:26 }}>
        {stats.map(s => (
          <div key={s.key} className={"stat-card"+(filter===s.key?" active":"")} onClick={()=>setFilter(filter===s.key?null:s.key)}>
            <div style={{ marginBottom:10 }}><Icon name={s.icon} size={20} color={s.color} /></div>
            <div style={{ fontSize:"var(--fs-2xl)", fontWeight:700, color:s.color, lineHeight:1 }}>{s.value}</div>
            <div style={{ fontSize:"var(--fs-xs)", color:"var(--text2)", marginTop:5, fontWeight:500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <AutonomyBlock posts={posts} clients={clients} onOpenCalendar={onOpenCalendar}/>

      {filtered && (
        <div className="card" style={{ padding:20, marginBottom:22 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:13 }}>
            <div style={{ fontWeight:600, fontSize:"var(--fs)" }}>
              {filter==="clients"?"Tutti i Post":filter==="thisMonth"?"Post questo mese":filter==="scheduled"?"Programmati":filter==="inprogress"?"Da Editare":`Stato: ${filter}`}
              <span style={{ marginLeft:7, fontSize:"var(--fs-xs)", color:"var(--text3)", fontWeight:400 }}>({filtered.length})</span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={()=>setFilter(null)}><Icon name="x" size={12}/> Chiudi</button>
          </div>
          {filtered.length===0
            ? <EmptyState icon="fileText" text="Nessun post trovato"/>
            : <div style={{display:"flex",flexDirection:"column",gap:6}}>{filtered.map(p=><PostRowComp key={p.id} post={p} clients={clients} onDeletePost={onDeletePost}/>)}</div>}
        </div>
      )}

      <div className="dash-two">
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontWeight:600, fontSize:"var(--fs)", marginBottom:13 }}>Stato Post</div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {POST_STATUSES.map(s => {
              const cnt = byStatus(s).length; const sc = STATUS_COLORS[s];
              return (
                <button key={s} onClick={()=>setFilter(filter===s?null:s)}
                  style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 11px", borderRadius:8, border:"1.5px solid", borderColor:filter===s?sc.bg:"transparent", background:filter===s?sc.light:"var(--surface2)", cursor:"pointer", transition:"var(--transition)" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:sc.bg }}/>
                    <span style={{ fontSize:"var(--fs-sm)", fontWeight:500 }}>{s}</span>
                  </div>
                  <span style={{ fontSize:"var(--fs-sm)", fontWeight:700, color:sc.bg }}>{cnt}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontWeight:600, fontSize:"var(--fs)", marginBottom:13 }}>Prossimi Post</div>
          {upcoming.length===0
            ? <EmptyState icon="calendar" text="Nessun post in programma"/>
            : <div style={{display:"flex",flexDirection:"column",gap:6}}>{upcoming.map(p=><PostRowComp key={p.id} post={p} clients={clients} onDeletePost={onDeletePost} compact/>)}</div>}
        </div>
      </div>
    </div>
  );
}

function PostRowComp({ post, clients, onDeletePost, compact }) {
  const sc = STATUS_COLORS[post.status] || STATUS_COLORS["Da Editare"];
  const cl = clients?.find(c => c.id === post.clientId);

  const socTimes = [
    post.igStatus && post.igStatus!=="—" && post.igStatusTime ? `IG ${post.igStatusTime}` : null,
    post.fbStatus && post.fbStatus!=="—" && post.fbStatusTime ? `FB ${post.fbStatusTime}` : null,
    post.ttStatus && post.ttStatus!=="—" && post.ttStatusTime ? `TT ${post.ttStatusTime}` : null,
  ].filter(Boolean);

  return (
    <div className="post-row">
      {cl && <div style={{ width:4, height:32, borderRadius:3, background:cl.color, flexShrink:0 }}/>}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:"var(--fs-sm)", fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
          {post.title||"Post senza titolo"}
        </div>
        <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginTop:1 }}>
          {compact
            ? <>{fmtDate(post.date)}{socTimes.length>0&&<span style={{marginLeft:6}}>{socTimes.join(" · ")}</span>}</>
            : <>{post.clientName||"—"} · {fmtDate(post.date)} · {post.platform||"—"}{socTimes.length>0&&<span style={{marginLeft:6}}>{socTimes.join(" · ")}</span>}</>
          }
        </div>
      </div>
      <span className="chip" style={{ background:sc.light, color:sc.text, borderColor:sc.bg+"44", flexShrink:0, whiteSpace:"nowrap" }}>
        {post.status}
      </span>
      <button className="btn btn-icon btn-danger" style={{ flexShrink:0, opacity:.65 }}
        onClick={e => { e.stopPropagation(); onDeletePost(post.id); }}>
        <Icon name="trash" size={13}/>
      </button>
    </div>
  );
}
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

// ── Sigla del cliente (2-3 lettere) ──────────────────────────────────────────
function autoSigla(name) {
  const clean = String(name || "").replace(/[^A-Za-z\u00C0-\u00FF0-9\s]/g, "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (!words.length) return "?";
  if (/^[A-Z0-9]{2,3}$/.test(words[0])) return words[0];
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return words[0].slice(0, 2).toUpperCase();
}
// Sigla per ogni cliente: quella scritta nella scheda cliente, altrimenti automatica
// (se due automatiche coincidono, la seconda viene cambiata).
function clientSiglas(clients) {
  const out = {}, used = new Set();
  for (const c of clients) {
    const own = String(c.sigla || "").trim().toUpperCase();
    if (own) { out[c.id] = own; used.add(own); }
  }
  for (const c of clients) {
    if (out[c.id]) continue;
    const base = autoSigla(c.name);
    let sig = base;
    if (used.has(sig)) {
      const letters = String(c.name || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
      sig = null;
      for (let i = 1; i < letters.length && !sig; i++) { const t = base[0] + letters[i]; if (!used.has(t)) sig = t; }
      for (let n = 2; !sig; n++) { const t = base.slice(0, 2) + n; if (!used.has(t)) sig = t; }
    }
    out[c.id] = sig; used.add(sig);
  }
  return out;
}
// Testo chiaro o scuro, a seconda di quanto è chiaro il colore di fondo.
function textOn(hex) {
  const m = /^#?([0-9a-f]{6})/i.exec(String(hex || ""));
  if (!m) return "#fff";
  const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.68 ? "#1c2a24" : "#fff";
}
// Versione più scura di un colore (per scritte su sfondo chiaro quando il colore è molto chiaro).
function darken(hex, f = 0.6) {
  const m = /^#?([0-9a-f]{6})/i.exec(String(hex || ""));
  if (!m) return hex;
  const n = parseInt(m[1], 16), ch = v => Math.round(v * f).toString(16).padStart(2, "0");
  return "#" + ch(n >> 16) + ch((n >> 8) & 255) + ch(n & 255);
}
function ClientTag({ color, sigla, dashed, size = 22, fs }) {
  const c = color || "#94a3b8";
  const ink = textOn(c) === "#fff" ? c : darken(c);   // colore chiaro: sigla tratteggiata più scura
  return (
    <span className="ctag" style={dashed
      ? { width:size, height:size, border:`1.5px dashed ${ink}`, color:ink, fontSize:fs }
      : { width:size, height:size, background:c, color:textOn(c), fontSize:fs }}>{sigla}</span>
  );
}
// Sfondo leggero del colore del cliente sopra lo sfondo normale della riga.
const clientTint = (color, base) => `linear-gradient(${color}12, ${color}12), ${base}`;

// ── Striscia del mese (calendario Verticale) ────────────────────────────────
// Colore di fondo e colore della scritta per ogni mese (gen → dic).
const MONTH_TINTS = [
  ["#f1e6f5","rgba(130,60,150,.55)"], ["#fbe7ee","rgba(190,40,90,.5)"],  ["#e6f4e1","rgba(60,130,50,.55)"],
  ["#fbf3d6","rgba(160,120,0,.55)"],  ["#dff3f2","rgba(20,120,120,.55)"], ["#fdebdc","rgba(190,90,20,.55)"],
  ["#e1effb","rgba(30,100,170,.55)"], ["#fde4e1","rgba(190,60,50,.5)"],  ["#eef2dc","rgba(110,120,30,.6)"],
  ["#fdf1dc","rgba(176,110,10,.55)"], ["#e2f3ec","rgba(31,122,92,.55)"], ["#e5eafb","rgba(63,81,181,.55)"],
];
// Raggruppa i giorni consecutivi dello stesso mese: [{ key:"2026-11", m:10, days:[...] }]
function groupByMonth(days) {
  const out = [];
  for (const ds of days) {
    const key = ds.slice(0, 7), last = out[out.length - 1];
    if (last && last.key === key) last.days.push(ds);
    else out.push({ key, m: Number(ds.slice(5, 7)) - 1, days: [ds] });
  }
  return out;
}
// Il nome del mese resta fermo sul lato sinistro mentre i giorni scorrono;
// al cambio mese il nuovo nome spinge via il vecchio (position: sticky).
function MonthStrip({ m, children }) {
  const [bg, fg] = MONTH_TINTS[m] || MONTH_TINTS[0];
  return (
    <div className="cal-month">
      <div className="cal-mstrip" style={{ background:bg }}>
        <div className="cal-mlab" style={{ color:fg }}>{MONTHS_IT[m]}</div>
      </div>
      <div className="cal-mdays">{children}</div>
    </div>
  );
}

function CalendarView({ focus, posts, clients, onSavePost, onDeletePost, lbl, memory, addMemory }) {
  const winW = useWindowWidth();
  const [view,        setView]        = useState("vertical");
  const [year,        setYear]        = useState(new Date().getFullYear());
  const [month,       setMonth]       = useState(new Date().getMonth());
  const [weekStart,   setWeekStart]   = useState(() => { const d=new Date(); d.setDate(d.getDate()-d.getDay()); return d; });
  const [editPost,    setEditPost]    = useState(null);
  const [newPostData, setNewPostData] = useState(null); // {date, clientId?, clientName?}
  // Filtro per cliente: null = tutti. Riparte sempre da "Tutti" quando apri il calendario.
  const [clientFilter, setClientFilter] = useState(null);
  const fClient = clientFilter ? clients.find(c => c.id === clientFilter) || null : null;
  const cf = fClient ? fClient.id : null;
  const newBase = fClient ? { clientId: fClient.id, clientName: fClient.name } : {};
  const SIG = clientSiglas(clients);
  const filterKeepRef = useRef(null);
  // Altezza di pulsanti filtro + avviso: il calendario del telefono si accorcia di altrettanto
  const filterBoxRef = useRef(null);
  const [filterH, setFilterH] = useState(0);
  useEffect(() => {
    const el = filterBoxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setFilterH(el.offsetHeight));
    ro.observe(el); setFilterH(el.offsetHeight);
    return () => ro.disconnect();
  }, []);
  function pickFilter(id) {
    // Se hai già scorso, resta sullo stesso giorno quando cambi filtro
    if (!anchoredRef.current) {
      const keep = [];
      for (const c of [desktopScrollRef.current, mobileScrollRef.current]) {
        if (!c || c.clientHeight === 0) continue;
        const cr = c.getBoundingClientRect();
        const el = [...c.querySelectorAll("[data-date]")].find(e => e.getBoundingClientRect().bottom > cr.top + 1);
        if (el) keep.push({ c, ds: el.dataset.date, off: el.getBoundingClientRect().top - cr.top });
      }
      filterKeepRef.current = keep;
    }
    setClientFilter(id);
  }
  const [tooltip,     setTooltip]     = useState(null);
  const [editingTitle,setEditingTitle]= useState(null);
  const [openMenu,    setOpenMenu]    = useState(null); // {id, field, x, y}
  const desktopScrollRef = useRef(null);
  const mobileScrollRef = useRef(null);
  const prevScrollHeightRef = useRef({ desktop: 0, mobile: 0 });
  const anchoredRef = useRef(true);            // true until the person scrolls by hand
  const releaseAnchor = () => { anchoredRef.current = false; };
  // Se arrivo dal Dashboard (clic su un quadratino) il calendario si apre su quel giorno/post
  const focusDiff = focus?.date ? Math.round((new Date(focus.date+"T00:00:00") - new Date(today()+"T00:00:00"))/86400000) : 0;
  const [pastDays, setPastDays] = useState(Math.max(14, -focusDiff + 30));
  const [futureDays, setFutureDays] = useState(Math.max(90, focusDiff + 30));
  const anchorSelRef = useRef(focus?.date ? `[data-date="${focus.date}"]` : "[data-today]");
  const [hl, setHl] = useState(focus?.date ? { date: focus.date, postId: focus.postId || null } : null);
  useEffect(() => {
    if (!hl) return;
    const t = setTimeout(() => setHl(null), 4500);
    return () => clearTimeout(t);
  }, []);

  // FIX: scroll to today inside the correct scrollable container instead of
  // calling scrollIntoView on the document (that only ever worked by luck on
  // desktop, where the browser's own page scroll happened to line up — it
  // never worked inside a nested scroll container like the mobile one).
  //
  // FIX: retry with rAF instead of a single fixed setTimeout. Rows for
  // hundreds of days are rendered on mount; a flat 300ms delay sometimes
  // fired before "[data-today]" existed in the DOM yet (slower devices,
  // React concurrent rendering, etc.), which is why "today" wasn't always
  // reached even on desktop. This retries every frame for up to ~2s.
  function scrollToTodayIn(container, attempt = 0) {
    if (!container || container.clientHeight === 0) return; // hidden (other layout)
    const target = container.querySelector(anchorSelRef.current);
    if (!target) {
      if (attempt < 120) requestAnimationFrame(() => scrollToTodayIn(container, attempt + 1));
      return;
    }
    const targetRect = target.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    container.scrollTop += targetRect.top - containerRect.top - container.clientHeight / 3;
  }

  // FIX: desktop wasn't reliably landing on "today" on mount even though the
  // button worked — a single rAF pass could fire before layout had fully
  // settled (fonts loading, CSS injected async via buildCSS's <style> tag,
  // grid columns recalculating from useWindowWidth). Fire the scroll attempt
  // at multiple delays to catch it after layout stabilizes, using the same
  // rAF-retry helper each time so it's a no-op once already scrolled.
  useEffect(() => {
    const scrollBoth = () => {
      if (!anchoredRef.current) return;
      scrollToTodayIn(desktopScrollRef.current);
      scrollToTodayIn(mobileScrollRef.current);
    };
    requestAnimationFrame(scrollBoth);
    const t1 = setTimeout(scrollBoth, 150);
    const t2 = setTimeout(scrollBoth, 500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Posts/clients load asynchronously and change row heights (days with posts
  // are taller). While the person hasn't scrolled yet, keep today in place so
  // the calendar always opens on the current day.
  useLayoutEffect(() => {
    if (!anchoredRef.current) return;
    for (const c of [desktopScrollRef.current, mobileScrollRef.current]) {
      if (!c || c.clientHeight === 0) continue;
      const t = c.querySelector(anchorSelRef.current);
      if (!t) continue;
      c.scrollTop += t.getBoundingClientRect().top - c.getBoundingClientRect().top - c.clientHeight / 3;
    }
  }, [posts, clients, view, winW]);

  // Cambio filtro cliente: tieni la posizione (o "oggi" se non hai ancora scorso)
  useLayoutEffect(() => {
    if (anchoredRef.current) {
      for (const c of [desktopScrollRef.current, mobileScrollRef.current]) {
        if (!c || c.clientHeight === 0) continue;
        const t = c.querySelector(anchorSelRef.current);
        if (t) c.scrollTop += t.getBoundingClientRect().top - c.getBoundingClientRect().top - c.clientHeight / 3;
      }
    } else if (filterKeepRef.current) {
      for (const k of filterKeepRef.current) {
        const el = k.c.querySelector(`[data-date="${k.ds}"]`);
        if (el) k.c.scrollTop += el.getBoundingClientRect().top - k.c.getBoundingClientRect().top - k.off;
      }
    }
    filterKeepRef.current = null;
  }, [clientFilter]);

  useEffect(() => {
    function handleClick() { setOpenMenu(null); }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useLayoutEffect(() => {
    const d = desktopScrollRef.current;
    if (d && prevScrollHeightRef.current.desktop) {
      d.scrollTop += d.scrollHeight - prevScrollHeightRef.current.desktop;
      prevScrollHeightRef.current.desktop = 0;
    }
    const m = mobileScrollRef.current;
    if (m && prevScrollHeightRef.current.mobile) {
      m.scrollTop += m.scrollHeight - prevScrollHeightRef.current.mobile;
      prevScrollHeightRef.current.mobile = 0;
    }
  }, [pastDays]);

  function handleScroll(el, which) {
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight - scrollTop - clientHeight < 600) {
      setFutureDays(f => f + 60);
    }
    if (scrollTop < 600) {
      prevScrollHeightRef.current[which] = scrollHeight;
      setPastDays(p => p + 60);
    }
  }

  function prev() {
    if (view==="week") { const d=new Date(weekStart); d.setDate(d.getDate()-7); setWeekStart(d); }
    else { month===0?(setMonth(11),setYear(y=>y-1)):setMonth(m=>m-1); }
  }
  function next() {
    if (view==="week") { const d=new Date(weekStart); d.setDate(d.getDate()+7); setWeekStart(d); }
    else { month===11?(setMonth(0),setYear(y=>y+1)):setMonth(m=>m+1); }
  }

  // FIX: goToday scrolls inside the correct container per view, using the
  // same rAF-retry helper as the initial mount scroll.
  function goToday() {
    const n=new Date(); setYear(n.getFullYear()); setMonth(n.getMonth());
    const w=new Date(); w.setDate(w.getDate()-w.getDay()); setWeekStart(w);   // week view too
    anchoredRef.current = true;
    anchorSelRef.current = "[data-today]";
    setHl(null);
    requestAnimationFrame(() => {
      scrollToTodayIn(desktopScrollRef.current);
      scrollToTodayIn(mobileScrollRef.current);
    });
  }

  function postsFor(ds) { return posts.filter(p=>p.date===ds&&(!cf||p.clientId===cf)); }
  function slotsFor(ds) {
    const d=new Date(ds+"T00:00:00"), dow=d.getDay();
    return clients.filter(c=>(!cf||c.id===cf)&&c.scheduleDays?.includes(dow)&&!posts.find(p=>p.date===ds&&p.clientId===c.id));
  }

  async function changeStatus(post, newStatus) { await onSavePost({...post, status:newStatus}); }
  async function changeSocial(post, field, val) { await onSavePost({...post, [field]:val}); }
  async function saveTitle(post, title) { await onSavePost({...post, title}); setEditingTitle(null); }

  function clientBorderColor(post) {
    const active=[post.igStatus,post.fbStatus,post.ttStatus].filter(s=>s&&s!=="—");
    if (active.length>0 && active.every(s=>s==="Pubblicato")) return STATUS_COLORS["Pubblicato"].bg;
    if (active.some(s=>s==="Programmato")) return STATUS_COLORS["Programmato"].bg;
    if (post.status==="Da Girare")  return STATUS_COLORS["Da Girare"].bg;
    if (post.status==="Da Editare") return STATUS_COLORS["Da Editare"].bg;
    return STATUS_COLORS["Pronto"].bg;
  }


  // ── Dropdown pill ────────────────────────────────────────────────────────
  function PillDropdown({ postId, field, value, options, colorMap, small }) {
    const sc = colorMap[value] || null;
    const menuId = `${postId}_${field}`;
    const isOpen = openMenu?.id === menuId;
    const isTimeOpen = openMenu?.id === `${postId}_${field}_time`;
    const post = posts.find(p=>p.id===postId);
    const timeField = field + "Time";
    const timeVal = post?.[timeField] || "";
    const isSocial = ["igStatus","fbStatus","ttStatus"].includes(field);
    const showTime = isSocial && (value==="Programmato" || value==="Pubblicato");
    const isPublished = value==="Pubblicato";
    const [timePick, setTimePick] = useState({ h:"09", m:"00" });
    const HOURS = Array.from({length:24},(_,i)=>String(i).padStart(2,"0"));
    const MINS  = ["00","15","30","45"];

    function openIt(e) {
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      setOpenMenu(isOpen ? null : { id:menuId, x:rect.left, y:rect.bottom+4, width:rect.width });
    }

    function openTime(e) {
      e.stopPropagation();
      if (isPublished) return;
      if (timeVal) { const [h,m]=timeVal.split(":"); setTimePick({h,m}); }
      const rect = e.currentTarget.getBoundingClientRect();
      setOpenMenu(isTimeOpen ? null : { id:`${postId}_${field}_time`, x:rect.left, y:rect.bottom+4, width:Math.max(rect.width,170) });
    }

    async function confirmTime(e) {
      e.stopPropagation();
      if (post) await changeSocial(post, timeField, `${timePick.h}:${timePick.m}`);
      setOpenMenu(null);
    }

    return (
      <div style={{display:"flex",flexDirection:"column",gap:3,width:"100%",position:"relative"}}>
        {/* Status pill */}
        <div onClick={openIt}
          style={{ display:"flex", alignItems:"center", justifyContent:"center",
            padding:small?"3px 6px":"4px 8px", borderRadius:small?6:7,
            fontSize:small?"var(--fs-xs)":"var(--fs-sm)", fontWeight:600, cursor:"pointer",
            border:`1.5px solid ${sc?sc.bg+"55":"var(--border2)"}`,
            background:sc?sc.light:"transparent", color:sc?sc.text:"var(--text3)",
            transition:"var(--transition)", userSelect:"none", width:"100%",
            whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis",
            minWidth:0, boxSizing:"border-box" }}>
          <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{value}</span>
        </div>

        {/* Time row */}
        {showTime && (
          <div style={{ display:"flex", alignItems:"center", gap:3 }}>
            <div onClick={openTime}
              style={{ display:"flex", alignItems:"center", gap:4, padding:"2px 7px",
                borderRadius:6, background:"var(--surface2)", border:"1.5px solid var(--border)",
                cursor:isPublished?"default":"pointer", opacity:isPublished?.65:1,
                transition:"var(--transition)", flex:1 }}
              onMouseEnter={e=>!isPublished&&(e.currentTarget.style.borderColor="var(--accent)")}
              onMouseLeave={e=>!isPublished&&(e.currentTarget.style.borderColor="var(--border)")}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{opacity:.4,flexShrink:0}}>
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span style={{ fontSize:"var(--fs-xs)", fontWeight:timeVal?600:400, flex:1,
                color:timeVal?"var(--text)":"var(--text3)" }}>
                {timeVal || (isPublished?"—":"+ imposta orario")}
              </span>
              {!isPublished && timeVal && (
                <span style={{fontSize:9,color:"var(--text3)"}}>✎</span>
              )}
            </div>
            {!isPublished && timeVal && (
              <div onClick={async e=>{e.stopPropagation();if(post)await changeSocial(post,timeField,"");}}
                style={{width:18,height:18,borderRadius:5,display:"flex",alignItems:"center",
                  justifyContent:"center",cursor:"pointer",flexShrink:0,
                  color:"var(--text3)",transition:"var(--transition)"}}
                onMouseEnter={e=>{e.currentTarget.style.background="var(--dangerbg)";e.currentTarget.style.color="var(--danger)";}}
                onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="var(--text3)";}}>
                <Icon name="x" size={10}/>
              </div>
            )}
          </div>
        )}

        {/* Status dropdown */}
        {isOpen && (
          <div style={{ position:"fixed", left:openMenu.x, top:openMenu.y, zIndex:9999,
            background:"var(--surface)", border:"1.5px solid var(--border)",
            borderRadius:10, boxShadow:"var(--shadow2)", overflow:"hidden",
            minWidth:Math.max(openMenu.width,130), animation:"fadeIn .1s ease" }}
            onClick={e=>e.stopPropagation()}>
            {options.map(opt => {
              const osc = colorMap[opt];
              const isActive = opt === value;
              return (
                <div key={opt}
                  onClick={e=>{e.stopPropagation(); setOpenMenu(null);
                    if (field==="status") changeStatus(post, opt);
                    else changeSocial(post, field, opt);
                  }}
                  style={{ padding:"8px 12px", display:"flex", alignItems:"center", gap:8,
                    cursor:"pointer", fontSize:"var(--fs-sm)", fontWeight:600,
                    background:isActive?"var(--surface2)":"transparent", transition:"background .1s" }}
                  onMouseEnter={e=>!isActive&&(e.currentTarget.style.background="var(--surface2)")}
                  onMouseLeave={e=>!isActive&&(e.currentTarget.style.background="transparent")}>
                  {osc
                    ? <><div style={{width:8,height:8,borderRadius:"50%",background:osc.bg,flexShrink:0}}/><span style={{color:osc.text}}>{opt}</span></>
                    : <span style={{color:"var(--text3)"}}>{opt}</span>
                  }
                  {isActive && <div style={{marginLeft:"auto",width:6,height:6,borderRadius:"50%",background:"var(--accent)"}}/>}
                </div>
              );
            })}
          </div>
        )}

        {/* Time picker popup */}
        {isTimeOpen && (
          <div style={{ position:"fixed", left:openMenu.x, top:openMenu.y, zIndex:9999,
            background:"var(--surface)", border:"1.5px solid var(--border)",
            borderRadius:12, boxShadow:"var(--shadow2)", padding:14, minWidth:180,
            animation:"fadeIn .1s ease" }}
            onClick={e=>e.stopPropagation()}>
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text3)",fontWeight:600,
              letterSpacing:".04em",textTransform:"uppercase",marginBottom:10}}>
              Orario programmazione
            </div>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}>
              <select value={timePick.h} onChange={e=>setTimePick(t=>({...t,h:e.target.value}))}
                style={{flex:1,padding:"6px 6px",borderRadius:7,fontSize:"var(--fs-sm)",
                  border:"1.5px solid var(--border)",background:"var(--surface2)",
                  color:"var(--text)",fontFamily:"var(--font)"}}>
                {HOURS.map(h=><option key={h}>{h}</option>)}
              </select>
              <span style={{fontSize:18,fontWeight:600,color:"var(--text2)"}}>:</span>
              <select value={timePick.m} onChange={e=>setTimePick(t=>({...t,m:e.target.value}))}
                style={{flex:1,padding:"6px 6px",borderRadius:7,fontSize:"var(--fs-sm)",
                  border:"1.5px solid var(--border)",background:"var(--surface2)",
                  color:"var(--text)",fontFamily:"var(--font)"}}>
                {MINS.map(m=><option key={m}>{m}</option>)}
              </select>
            </div>
            <button onClick={confirmTime}
              style={{width:"100%",padding:"8px",borderRadius:8,background:"var(--accent)",
                color:"#fff",border:"none",cursor:"pointer",fontSize:"var(--fs-sm)",
                fontWeight:600,fontFamily:"var(--font)"}}>
              Conferma
            </button>
          </div>
        )}
      </div>
    );
  }
  const STATO_COLORS = { "Da Girare":STATUS_COLORS["Da Girare"], "Da Editare":STATUS_COLORS["Da Editare"], "Pronto":STATUS_COLORS["Pronto"] };
  const SOCIAL_COLORS = { "—":null, "Programmato":STATUS_COLORS["Programmato"], "Pubblicato":STATUS_COLORS["Pubblicato"] };
  // Dynamic grid columns based on window width
  const showSocial = winW >= 1100;
  const showTitle  = winW >= 900;
  const COLS = showSocial
    ? "50px 150px 1fr 108px 150px 150px 150px"
    : showTitle
      ? "50px 150px 1fr 108px"
      : "50px 150px 108px";

  // ── vertical row ─────────────────────────────────────────────────────────
  function VertRow({ dateStr, showTitle=true, showSocial=true }) {
    const dayPosts=postsFor(dateStr), slots=slotsFor(dateStr);
    const isToday=dateStr===today();
    const d=new Date(dateStr+"T00:00:00"), dow=DAYS_IT[d.getDay()], dayNum=d.getDate();
    const isWeekend=d.getDay()===0||d.getDay()===6;
    const rowBg=isToday?"var(--accentbg)":isWeekend?"var(--surface2)":"var(--surface)";
    const dayCellBg=isToday?"#CFEBDD":isWeekend?"var(--surface3)":"var(--surface2)";

    // `small` = data ripetuta (righe dopo la prima dello stesso giorno): più piccola
    const DayCell = ({ small }) => (
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
        gap:1, padding:"4px 2px", borderRight:"1px solid var(--border)", width:50, flexShrink:0,
        background: dayCellBg }}>
        <div style={{fontSize:small?"calc(var(--fs-xs) * .64)":"var(--fs-xs)",fontWeight:600,color:isToday?"var(--accent)":"var(--text3)",letterSpacing:".04em"}}>{dow}</div>
        {isToday
          ? <div style={small
              ? {width:16,height:16,background:"var(--accent)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:9,fontWeight:700}
              : {width:24,height:24,background:"var(--accent)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:"var(--fs-xs)",fontWeight:700}}>{dayNum}</div>
          : <div style={{fontSize:small?"calc(var(--fs-lg) * .62)":"var(--fs-lg)",fontWeight:isWeekend?400:500,color:isWeekend?"var(--text3)":"var(--text)",lineHeight:1.2}}>{dayNum}</div>}
      </div>
    );

    // Empty day — no posts, no slots
    if (dayPosts.length===0 && slots.length===0) return (
      <div
        style={{display:"grid",gridTemplateColumns:COLS,borderBottom:"1px solid var(--border)",minHeight:32,background:rowBg,cursor:"pointer",alignItems:"stretch"}}
        onClick={()=>setNewPostData({date:dateStr,...newBase})}>
        <DayCell/>
        <div style={{gridColumn:"2/-1",display:"flex",alignItems:"center",padding:"0 10px",opacity:.3,fontSize:"var(--fs-xs)",color:"var(--text3)"}}>—</div>
      </div>
    );

    return (
      <>
        {/* Slot rows — no post yet */}
        {slots.map((c,i) => (
          <div key={`slot_${c.id}`}
            style={{display:"grid",gridTemplateColumns:COLS,borderBottom:"0.5px solid var(--border)",minHeight:38,background:clientTint(c.color,rowBg),cursor:"pointer",alignItems:"stretch"}}
            onClick={()=>setNewPostData({date:dateStr,clientId:c.id,clientName:c.name})}>
            <DayCell small={i>0}/>
            {/* Slot tratteggiato — span colonne cliente+titolo */}
            <div style={{gridColumn:showTitle?"2/4":"2/3",borderRight:"1px solid var(--border)",padding:0,display:"flex",alignItems:"stretch"}}>
              <div style={{flex:1,borderLeft:`4px dashed ${c.color}`,
                display:"flex",alignItems:"center",padding:"0 10px",gap:8,minWidth:0}}>
                <ClientTag color={c.color} sigla={SIG[c.id]} dashed/>
                <span style={{fontSize:"var(--fs-xs)",fontWeight:600,color:c.color,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</span>
                <span style={{fontSize:"var(--fs-xs)",color:c.color+"88",fontWeight:400,flexShrink:0}}>+ aggiungi post</span>
              </div>
            </div>
            <div style={{display:"contents"}}>{Array.from({length:showSocial?4:1}).map((_,j,arr)=><div key={j} style={{borderRight:j<arr.length-1?"1px solid var(--border)":"none",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:"var(--fs-xs)",color:"var(--text3)",opacity:.4}}>—</span></div>)}</div>
          </div>
        ))}

        {/* Post rows */}
        {dayPosts.map((p,i) => {
          const cl=clients.find(c=>c.id===p.clientId);
          const clientColor=cl?.color||"#94a3b8";
          return (
            <div key={p.id}
              style={{display:"grid",gridTemplateColumns:COLS,
                borderBottom:i===dayPosts.length-1?"1px solid var(--border)":"0.5px solid var(--border)",
                minHeight:44,background:clientTint(clientColor,rowBg),alignItems:"stretch",
                ...(hl&&hl.postId===p.id?{outline:"2px solid var(--accent)",outlineOffset:-2,position:"relative",zIndex:1}:{})}}>

              <DayCell small={slots.length>0||i>0}/>

              {/* Cliente — bordo sinistro colore stato, nome colore cliente */}
              <div style={{borderRight:"1px solid var(--border)",padding:0,cursor:"pointer",overflow:"hidden"}}
                onClick={e=>{e.stopPropagation();}}>
                <div style={{height:"100%",padding:"0 10px",display:"flex",alignItems:"center",gap:8,overflow:"hidden",
                  borderLeft:`4px solid ${clientColor}`}}>
                  <ClientTag color={clientColor} sigla={SIG[p.clientId]||autoSigla(p.clientName)}/>
                  <span style={{fontSize:"var(--fs-xs)",fontWeight:600,color:clientColor,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                    {p.clientName||"—"}
                  </span>
                </div>
              </div>

              {/* Titolo — visible only when showTitle */}
              {showTitle && (
              <div style={{borderRight:"1px solid var(--border)",padding:"0 10px",display:"flex",alignItems:"center",cursor:"pointer",position:"relative",overflow:"visible"}}
                onClick={e=>{e.stopPropagation();setEditPost(p);}}>
                {editingTitle===p.id
                  ? <input autoFocus defaultValue={p.title}
                      style={{flex:1,border:"none",outline:"none",background:"transparent",fontSize:"var(--fs-sm)",color:"var(--text)",fontFamily:"var(--font)"}}
                      onBlur={e=>saveTitle(p,e.target.value)}
                      onKeyDown={e=>{if(e.key==="Enter")saveTitle(p,e.target.value);if(e.key==="Escape")setEditingTitle(null);}}
                      onClick={e=>e.stopPropagation()}/>
                  : <div style={{position:"relative",flex:1,overflow:"hidden",display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:"var(--fs-sm)",color:isToday?"var(--accent)":"var(--text)",
                        fontWeight:isToday?500:400,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",flex:1}}>
                        {p.title||"Post senza titolo"}
                      </span>
                      {isToday&&<span style={{fontSize:"var(--fs-xs)",fontWeight:700,color:"var(--accent)",background:"var(--accentbg)",padding:"1px 6px",borderRadius:99,flexShrink:0}}>OGGI</span>}
                    </div>
                }
              </div>
              )}

              {/* Stato principale */}
              <div style={{borderRight:"1px solid var(--border)",padding:"0 5px",display:"flex",alignItems:"center",justifyContent:"center",overflow:"visible",minWidth:0}}>
                <PillDropdown postId={p.id} field="status" value={p.status||"Da Editare"}
                  options={["Da Girare","Da Editare","Pronto"]} colorMap={STATO_COLORS}/>
              </div>

              {/* Instagram */}
              {showSocial && <div style={{borderRight:"1px solid var(--border)",padding:"5px 7px",display:"flex",alignItems:"center",justifyContent:"center",overflow:"visible",minHeight:44}}>
                <PillDropdown postId={p.id} field="igStatus" value={p.igStatus||"—"}
                  options={["—","Programmato","Pubblicato"]} colorMap={SOCIAL_COLORS} small/>
              </div>}

              {/* Facebook */}
              {showSocial && <div style={{borderRight:"1px solid var(--border)",padding:"5px 7px",display:"flex",alignItems:"center",justifyContent:"center",overflow:"visible",minHeight:44}}>
                <PillDropdown postId={p.id} field="fbStatus" value={p.fbStatus||"—"}
                  options={["—","Programmato","Pubblicato"]} colorMap={SOCIAL_COLORS} small/>
              </div>}

              {/* TikTok */}
              {showSocial && <div style={{padding:"0 7px",display:"flex",alignItems:"center",justifyContent:"center",overflow:"visible"}}>
                <PillDropdown postId={p.id} field="ttStatus" value={p.ttStatus||"—"}
                  options={["—","Programmato","Pubblicato"]} colorMap={SOCIAL_COLORS} small/>
              </div>}
            </div>
          );
        })}
      </>
    );
  }

  // ── month cells ───────────────────────────────────────────────────────────
  function buildMonthCells() {
    const firstDow=new Date(year,month,1).getDay(),daysThis=new Date(year,month+1,0).getDate(),daysPrev=new Date(year,month,0).getDate();
    const cells=[];
    for(let i=firstDow-1;i>=0;i--){const d=daysPrev-i,pm=month===0?11:month-1,py=month===0?year-1:year;cells.push({day:d,dateStr:isoDate(py,pm,d),otherMonth:true});}
    for(let d=1;d<=daysThis;d++)cells.push({day:d,dateStr:isoDate(year,month,d),otherMonth:false});
    const rem=42-cells.length;
    for(let d=1;d<=rem;d++){const nm=month===11?0:month+1,ny=month===11?year+1:year;cells.push({day:d,dateStr:isoDate(ny,nm,d),otherMonth:true});}
    return cells;
  }

  const weekDays=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(d.getDate()+i);return d;});

  function CalTag({p,onClick}) {
    const sc=STATUS_COLORS[p.status]||STATUS_COLORS["Da Editare"];
    const cl=clients.find(c=>c.id===p.clientId);
    const bColor=clientBorderColor(p);
    return (
      <div className="cal-tag"
        style={{background:(cl?.color||"#94a3b8")+"22",borderLeft:`3px solid ${bColor}`,color:cl?.color||"var(--text)"}}
        onClick={e=>{e.stopPropagation();onClick();}}
        onMouseEnter={e=>setTooltip({post:p,x:e.clientX,y:e.clientY})}
        onMouseLeave={()=>setTooltip(null)}>
        <ClientTag color={cl?.color} sigla={SIG[p.clientId]||autoSigla(p.clientName)} size={18} fs={8}/>
        <span style={{overflow:"hidden",textOverflow:"ellipsis",flex:1,fontWeight:600}}>{p.title||p.clientName||"Post"}</span>
      </div>
    );
  }

  const vertDays=(()=>{
    const days=[];
    const s=new Date();
    s.setDate(s.getDate()-pastDays);
    const total=pastDays+futureDays;
    for(let i=0;i<total;i++){
      const d=new Date(s);
      d.setDate(s.getDate()+i);
      days.push(isoDate(d.getFullYear(),d.getMonth(),d.getDate()));
    }
    return days;
  })();
  const periodLabel=view==="week"?`${fmtDate(weekDays[0])} – ${fmtDate(weekDays[6])}`:`${MONTHS_IT[month]} ${year}`;

  return (
    <div className="cal-page" style={{padding:"28px 32px"}}>
      <div className="section-header">
        <h1 className="page-title">{lbl("cal_title","Calendario Editoriale")}</h1>
        <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <div className="pill-tabs">
            <button className={"pill-tab"+(view==="vertical"?" active":"")} onClick={()=>{ anchoredRef.current=true; setView("vertical"); }}>Verticale</button>
            <button className={"pill-tab"+(view==="week"?" active":"")} onClick={()=>setView("week")}>Settimana</button>
          </div>
          {view==="week"&&<>
            <button className="btn btn-ghost btn-sm" onClick={prev}><Icon name="chevronL" size={14}/></button>
            <span style={{fontSize:"var(--fs-sm)",fontWeight:600,minWidth:200,textAlign:"center"}}>{periodLabel}</span>
            <button className="btn btn-ghost btn-sm" onClick={next}><Icon name="chevronR" size={14}/></button>
          </>}
          <button className="btn btn-ghost btn-sm" onClick={goToday} style={{display:"flex",alignItems:"center",gap:5}}>
            <Icon name="calendar" size={13}/> Oggi
          </button>
          <button className="btn btn-primary btn-sm" onClick={()=>setNewPostData({date:today(),...newBase})} style={{display:"flex",alignItems:"center",gap:5}}>
            <Icon name="plus" size={13}/> Nuovo Post
          </button>
        </div>
      </div>

      {/* FILTRO CLIENTI */}
      <div ref={filterBoxRef} style={{display:"flow-root"}}>
      {clients.length>0 && (
        <div className="cal-filter">
          <button className={"cf-chip all"+(!cf?" on":"")} onClick={()=>pickFilter(null)}>Tutti</button>
          {clients.map(c=>{ const on=cf===c.id; return (
            <button key={c.id} className={"cf-chip"+(on?" on":"")} onClick={()=>pickFilter(on?null:c.id)}
              style={on?{background:c.color,borderColor:c.color,color:textOn(c.color)}:undefined}>
              <span className="cf-dot" style={{background:on?textOn(c.color):c.color}}/>
              <span style={{overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</span>
            </button>
          );})}
        </div>
      )}
      {fClient && (
        <div className="cal-fbanner" style={{borderLeft:`4px solid ${fClient.color}`}}>
          <span>Stai vedendo solo: <b>{fClient.name}</b></span>
          <button onClick={()=>pickFilter(null)}>Mostra tutti</button>
        </div>
      )}
      </div>

      {/* DESKTOP VIEWS */}
      <div className="cal-desktop">
      {/* VERTICAL */}
      {view==="vertical" && (
        <div className="card" style={{overflow:"visible",padding:0}}>
          <div id="cal-vert-header" style={{display:"grid",gridTemplateColumns:COLS,paddingLeft:30,background:"var(--surface2)",borderBottom:"1.5px solid var(--border)",borderRadius:"var(--radius) var(--radius) 0 0",overflow:"hidden"}}>
            {[
              {label:"Giorno",  center:true,  color:null,      icon:null,          show:true},
              {label:"Cliente", center:false, color:null,      icon:null,          show:true},
              {label:"Titolo",  center:false, color:null,      icon:null,          show:showTitle},
              {label:"Stato",   center:true,  color:null,      icon:null,          show:true},
              {label:"Instagram",center:true, color:"#9c27b0", icon:"instagram",   show:showSocial},
              {label:"Facebook", center:true, color:"#1976d2", icon:"facebook",    show:showSocial},
              {label:"TikTok",   center:true, color:"#e91e63", icon:"tiktok",      show:showSocial},
            ].filter(h=>h.show).map((h,i,arr)=>(
              <div key={i} style={{padding:"8px 8px",fontSize:"var(--fs-xs)",fontWeight:600,
                color:h.color||"var(--text3)",letterSpacing:".04em",textTransform:"uppercase",
                borderRight:i<arr.length-1?"1px solid var(--border)":"none",
                display:"flex",alignItems:"center",
                justifyContent:h.center?"center":"flex-start",paddingLeft:h.center?8:10,
                gap:4,whiteSpace:"nowrap"}}>
                {h.icon&&<Icon name={h.icon} size={13} color={h.color}/>}
                {h.label}
              </div>
            ))}
          </div>
          <div id="cal-scroll-body" ref={desktopScrollRef} onScroll={e=>handleScroll(e.currentTarget,"desktop")} onWheel={releaseAnchor} onTouchStart={releaseAnchor} onPointerDown={releaseAnchor} onKeyDown={releaseAnchor} style={{maxHeight:"calc(100vh - 260px)",overflowY:"auto"}}>
            {groupByMonth(vertDays).map(g=>(<MonthStrip key={g.key} m={g.m}>{g.days.map(ds=>{
              const d=new Date(ds+"T00:00:00"), showSep=d.getDate()===1||ds===vertDays[0];
              return (
                <div key={ds} data-today={ds===today()||undefined} data-date={ds}
                  style={hl&&hl.date===ds&&!hl.postId?{outline:"2px solid var(--accent)",outlineOffset:-2,position:"relative",zIndex:1}:undefined}>
                  {showSep&&(
                    <div style={{padding:"5px 12px",fontSize:"var(--fs-xs)",fontWeight:700,
                      color:"var(--text3)",letterSpacing:".06em",textTransform:"uppercase",
                      background:"var(--surface2)",borderBottom:"1px solid var(--border)"}}>
                      {MONTHS_IT[d.getMonth()]} {d.getFullYear()}
                    </div>
                  )}
                  <VertRow dateStr={ds} showTitle={showTitle} showSocial={showSocial}/>
                </div>
              );
            })}</MonthStrip>))}
          </div>
        </div>
      )}

      {/* WEEK */}
      {view==="week" && (
        <div className="card" style={{overflow:"hidden",padding:0}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",background:"var(--surface2)",borderBottom:"1.5px solid var(--border)"}}>
            {weekDays.map((d,i)=>{const ds=isoDate(d.getFullYear(),d.getMonth(),d.getDate()),isToday=ds===today();return(
              <div key={i} style={{padding:"10px 8px",textAlign:"center",background:isToday?"#f0fdf422":"transparent"}}>
                <div style={{fontSize:11,color:"var(--text3)",fontWeight:600}}>{DAYS_IT[d.getDay()]}</div>
                <div style={{fontSize:16,fontWeight:isToday?700:500,color:isToday?"var(--accent)":"var(--text)"}}>{d.getDate()}</div>
              </div>
            );})}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)"}}>
            {weekDays.map((d,i)=>{
              const ds=isoDate(d.getFullYear(),d.getMonth(),d.getDate()),isToday=ds===today();
              return(
                <div key={i} className={"cal-cell"+(isToday?" today":"")} style={{minHeight:200}} onClick={()=>setNewPostData({date:ds,...newBase})}>
                  {slotsFor(ds).map(c=>(
                    <div key={c.id} className="cal-tag"
                      style={{background:c.color+"15",border:`1px dashed ${c.color}99`,color:c.color}}
                      onClick={e=>{e.stopPropagation();setNewPostData({date:ds,clientId:c.id,clientName:c.name});}}>
                      <ClientTag color={c.color} sigla={SIG[c.id]} dashed size={18} fs={8}/>
                      <span style={{overflow:"hidden",textOverflow:"ellipsis",flex:1,fontWeight:500}}>{c.name}</span>
                    </div>
                  ))}
                  {postsFor(ds).map(p=><CalTag key={p.id} p={p} onClick={()=>setEditPost(p)}/>)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      </div>{/* end cal-desktop */}

      {/* Tooltip */}
      {tooltip&&(
        <div className="tooltip" style={{left:tooltip.x+14,top:tooltip.y+14}}>
          <div style={{fontWeight:600,marginBottom:3}}>{tooltip.post.title||"Post senza titolo"}</div>
          <div style={{opacity:.75,fontSize:"var(--fs-xs)"}}>{tooltip.post.clientName} · {tooltip.post.platform}</div>
          <div style={{opacity:.75,fontSize:"var(--fs-xs)"}}>{fmtDate(tooltip.post.date)}</div>
          <div style={{marginTop:6}}><span style={{background:STATUS_COLORS[tooltip.post.status]?.bg,color:"#fff",padding:"2px 8px",borderRadius:99,fontSize:"var(--fs-xs)",fontWeight:600}}>{tooltip.post.status}</span></div>
        </div>
      )}

      {(editPost||newPostData)&&(
        <PostModal post={editPost} defaultDate={newPostData?.date} defaultClientId={newPostData?.clientId} defaultClientName={newPostData?.clientName} clients={clients} posts={posts} memory={memory} addMemory={addMemory}
          onSave={async p=>{if(!p.id)p={...p,id:genId()};await onSavePost(p);setEditPost(null);setNewPostData(null);}}
          onDelete={async id=>{await onDeletePost(id);setEditPost(null);}}
          onClose={()=>{setEditPost(null);setNewPostData(null);}}/>
      )}

      {/* ── MOBILE CALENDAR ── */}
      {/* FIX: removed inline style={{display:"none"}} — this hard-coded inline
          style overrode the CSS media queries on iOS Safari/Chrome, keeping
          the mobile calendar permanently hidden regardless of viewport width.
          Visibility is now controlled purely via the .cal-mobile CSS class. */}
      <div className="cal-mobile">
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px 8px",borderBottom:"1.5px solid var(--border)",background:"var(--surface)",flexShrink:0}}>
          <span style={{fontSize:"var(--fs)",fontWeight:700,color:"var(--text)"}}>Calendario</span>
          <div style={{display:"flex",gap:7}}>
            <button className="btn btn-ghost btn-sm" onClick={goToday} style={{display:"flex",alignItems:"center",gap:4}}><Icon name="calendar" size={12}/> Oggi</button>
            <button className="btn btn-primary btn-sm" onClick={()=>setNewPostData({date:today(),...newBase})} style={{display:"flex",alignItems:"center",gap:4}}><Icon name="plus" size={12}/></button>
          </div>
        </div>
        <MobileCalendar posts={posts} clients={clients} vertDays={vertDays}
          postsFor={postsFor} slotsFor={slotsFor} clientBorderColor={clientBorderColor} siglas={SIG}
          onSlotClick={ds=>setNewPostData({date:ds,...newBase})}
          onClientSlotClick={(ds,c)=>setNewPostData({date:ds,clientId:c.id,clientName:c.name})}
          onPostClick={p=>setEditPost(p)}
          scrollRef={mobileScrollRef}
          onScroll={e=>handleScroll(e.currentTarget,"mobile")}
          onUserScroll={releaseAnchor} highlight={hl} extraTop={filterH}/>
      </div>
    </div>
  );
}

/* ─── MOBILE CALENDAR ────────────────────────────────────────────────────── */
function MobileCalendar({ posts, clients, vertDays, postsFor, slotsFor, clientBorderColor, siglas = {}, extraTop = 0, onSlotClick, onClientSlotClick, onPostClick, scrollRef, onScroll, onUserScroll, highlight }) {

  const PMAP = {
    "Instagram": {bg:"#f3e5ff", stroke:"#9c27b0"},
    "Facebook":  {bg:"#e3f2fd", stroke:"#1976d2"},
    "TikTok":    {bg:"#fce4ec", stroke:"#e91e63"},
  };

  function PlatIcon({name}) {
    const p = PMAP[name]; if(!p) return null;
    const paths = {
      "Instagram": <><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></>,
      "Facebook":  <><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></>,
      "TikTok":    <><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></>,
    };
    return (
      <div style={{width:14,height:14,borderRadius:3,background:p.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={p.stroke} strokeWidth="2.5">{paths[name]}</svg>
      </div>
    );
  }

  function PostCard({p, isToday}) {
    const sc = STATUS_COLORS[p.status] || STATUS_COLORS["Da Editare"];
    const cl = clients.find(c=>c.id===p.clientId);
    const plats = p.platform==="Tutte"?["Instagram","Facebook","TikTok"]:p.platform?[p.platform]:[];
    const socialState = [
      {key:"igStatus",plat:"Instagram"},
      {key:"fbStatus",plat:"Facebook"},
      {key:"ttStatus",plat:"TikTok"},
    ].filter(x=>p[x.key]&&p[x.key]!=="—");
    const activeSocial = socialState[0];

    return (
      <div onClick={()=>onPostClick(p)}
        style={{padding:"6px 8px",display:"flex",flexDirection:"column",gap:3,cursor:"pointer",
          borderBottom:"0.5px solid var(--border)",
          ...(highlight&&highlight.postId===p.id?{outline:"2px solid var(--accent)",outlineOffset:-2,position:"relative",zIndex:1}:{})}}>
        <div style={{display:"flex",alignItems:"center",gap:5}}>
          <ClientTag color={cl?.color} sigla={siglas[p.clientId]||autoSigla(p.clientName)} size={24}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:4}}>
              <span style={{fontSize:"var(--fs-xs)",fontWeight:700,color:cl?.color||"var(--text)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                {p.clientName||"—"}
              </span>
              {isToday&&<span style={{fontSize:8,fontWeight:700,color:"var(--accent)",background:"var(--accentbg)",padding:"1px 4px",borderRadius:99,flexShrink:0}}>OGGI</span>}
            </div>
            <div style={{fontSize:"var(--fs-sm)",color:"var(--text)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
              {p.title||"Post senza titolo"}
            </div>
          </div>
          <span style={{fontSize:9,fontWeight:600,background:sc.light,color:sc.text,padding:"2px 6px",borderRadius:99,flexShrink:0,border:`1px solid ${sc.bg}44`}}>
            {p.status}
          </span>
        </div>
        {(plats.length>0||activeSocial)&&(
          <div style={{display:"flex",alignItems:"center",gap:4,paddingLeft:29}}>
            <div style={{display:"flex",gap:3}}>
              {plats.map(pl=><PlatIcon key={pl} name={pl}/>)}
            </div>
            {activeSocial&&(
              <span style={{fontSize:9,color:STATUS_COLORS[activeSocial?p[activeSocial.key]:"—"]?.bg||"var(--text3)",fontWeight:600}}>
                {p[activeSocial.key]}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    /* FIX: explicit height (not flex) — 100dvh minus the mobile header (~52px)
       minus the bottom nav bar (~64px). This works reliably on Android
       Chrome and iOS Safari, unlike flex:1 inside ambiguous parent chains
       which can collapse to 0 height and freeze/hide the scroll area. */
    <div id="cal-scroll-body-mobile" ref={scrollRef} onScroll={onScroll} onWheel={onUserScroll} onTouchStart={onUserScroll} onPointerDown={onUserScroll}
      style={{overflowY:"scroll",WebkitOverflowScrolling:"touch",height:`calc(100dvh - ${118 + (extraTop || 0)}px - env(safe-area-inset-bottom, 0px))`}}>
      {groupByMonth(vertDays).map(g=>(<MonthStrip key={g.key} m={g.m}>{g.days.map(ds=>{
        const d=new Date(ds+"T00:00:00");
        const isToday=ds===today();
        const dayPosts=postsFor(ds);
        const slots=slotsFor(ds);
        const dow=DAYS_IT[d.getDay()];
        const dayNum=d.getDate();
        const isWeekend=d.getDay()===0||d.getDay()===6;
        const showSep=d.getDate()===1||ds===vertDays[0];

        // `small` = data ripetuta (righe dopo la prima dello stesso giorno)
        const dayCell=(small)=>(
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
            gap:1,padding:"4px 2px",borderRight:"1px solid var(--border)",width:44,flexShrink:0,
            background:isToday?"#CFEBDD":isWeekend?"var(--surface3)":"var(--surface2)"}}>
            <div style={{fontSize:small?6.5:8,fontWeight:600,color:isToday?"var(--accent)":"var(--text3)",letterSpacing:".04em"}}>{dow}</div>
            {isToday
              ? <div style={{width:small?15:22,height:small?15:22,background:"var(--accent)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:small?8.5:11,fontWeight:700}}>{dayNum}</div>
              : <div style={{fontSize:small?8.5:13,fontWeight:isWeekend?400:500,color:isWeekend?"var(--text3)":"var(--text)",lineHeight:1.2}}>{dayNum}</div>}
          </div>
        );
        const DayCell=dayCell(false);

        return (
          <div key={ds} data-today={isToday||undefined} data-date={ds}
            style={highlight&&highlight.date===ds&&!highlight.postId?{outline:"2px solid var(--accent)",outlineOffset:-2,position:"relative",zIndex:1}:undefined}>
            {showSep&&(
              <div style={{display:"flex",background:"var(--surface2)",borderBottom:"1px solid var(--border)"}}>
                <div style={{width:44,borderRight:"1px solid var(--border)",flexShrink:0}}/>
                <div style={{padding:"4px 10px",fontSize:9,fontWeight:700,color:"var(--text3)",letterSpacing:".06em",textTransform:"uppercase"}}>
                  {MONTHS_IT[d.getMonth()]} {d.getFullYear()}
                </div>
              </div>
            )}

            {/* Empty day */}
            {dayPosts.length===0&&slots.length===0&&(
              <div style={{display:"flex",borderBottom:"1px solid var(--border)",minHeight:32,
                background:isToday?"var(--accentbg)":isWeekend?"var(--surface2)":"var(--surface)",
                cursor:"pointer",alignItems:"stretch"}}
                onClick={()=>onSlotClick(ds)}>
                {DayCell}
                <div style={{flex:1,display:"flex",alignItems:"center",padding:"0 10px",opacity:.3,fontSize:"var(--fs-xs)",color:"var(--text3)"}}>—</div>
              </div>
            )}

            {/* Slots */}
            {slots.map((c,si)=>(
              <div key={c.id} style={{display:"flex",borderBottom:"0.5px solid var(--border)",minHeight:38,
                background:clientTint(c.color,isToday?"var(--accentbg)":isWeekend?"var(--surface2)":"var(--surface)"),
                cursor:"pointer",alignItems:"stretch"}}
                onClick={()=>onClientSlotClick(ds,c)}>
                {dayCell(si>0)}
                <div style={{flex:1,minWidth:0,display:"flex",alignItems:"center",gap:7,padding:"6px 8px",borderLeft:`4px dashed ${c.color}`}}>
                  <ClientTag color={c.color} sigla={siglas[c.id]||autoSigla(c.name)} dashed size={24}/>
                  <span style={{fontSize:10,fontWeight:700,color:c.color,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</span>
                  <span style={{fontSize:9,color:c.color+"99",whiteSpace:"nowrap"}}>+ aggiungi post</span>
                </div>
              </div>
            ))}

            {/* Ogni post del giorno ha la sua data ripetuta a sinistra */}
            {dayPosts.map((p,pi)=>(
              <div key={p.id} style={{display:"flex",borderBottom:"none",
                background:clientTint(clients.find(c=>c.id===p.clientId)?.color||"#94a3b8",isToday?"var(--accentbg)":isWeekend?"var(--surface2)":"var(--surface)"),alignItems:"stretch"}}>
                {dayCell(slots.length>0||pi>0)}
                <div style={{flex:1,minWidth:0,borderLeft:`4px solid ${clients.find(c=>c.id===p.clientId)?.color||"#94a3b8"}`}}>
                  <PostCard p={p} isToday={isToday}/>
                </div>
              </div>
            ))}
          </div>
        );
      })}</MonthStrip>))}
    </div>
  );
}


/* ─── HASHTAG CELLS EDITOR (5 slots, per-post) ──────────────────────────── */
function HashtagCellsEditor({ slots, onChange, clientId, posts, copyText }) {
  const [openCell, setOpenCell] = useState(null);
  const [copied, setCopied] = useState(false);

  const hashtagIndex = buildHashtagIndex(posts || []);
  const allForClient = (hashtagIndex[clientId] || []).slice().sort((a,b)=>b.count-a.count);
  const chosen = new Set(slots.filter(Boolean));

  useEffect(() => {
    if (openCell === null) return;
    function close() { setOpenCell(null); }
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [openCell]);

  async function copyAll() {
    const text = copyText != null ? copyText : slots.filter(Boolean).join(" ");
    if (!text) return;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(()=>setCopied(false), 1500); } catch {}
  }

  return (
    <div className="field">
      <label className="label">Hashtag (fino a 5)</label>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,minmax(0,1fr))", gap:6, position:"relative" }}>
        {slots.map((slotTag, i) => {
          const isOpen = openCell === i;
          // Options for this cell: all client hashtags not chosen in OTHER cells
          const options = allForClient.filter(t => t.tag === slotTag || !chosen.has(t.tag));
          return (
            <div key={i} style={{ minWidth:0 }}>
              <div onClick={e=>{ e.stopPropagation(); setOpenCell(isOpen?null:i); }}
                title={slotTag||""}
                style={{ display:"flex", alignItems:"center", gap:4, padding:"7px 8px", borderRadius:"var(--radius2)",
                  border:"1.5px solid var(--border)", background:slotTag?"var(--accentbg)":"var(--surface2)",
                  cursor:"pointer", minHeight:34, transition:"var(--transition)" }}>
                <span style={{ flex:1, fontSize:"var(--fs-xs)", fontWeight:slotTag?600:400,
                  color:slotTag?"var(--accent)":"var(--text3)", overflow:"hidden", textOverflow:"ellipsis",
                  whiteSpace:"nowrap" }}>
                  {slotTag || `#${i+1}`}
                </span>
                {slotTag && (
                  <span onClick={e=>{ e.stopPropagation(); onChange(i,null); setOpenCell(null); }}
                    style={{ display:"flex", flexShrink:0, cursor:"pointer", opacity:.6 }}>
                    <Icon name="x" size={10} color="var(--accent)"/>
                  </span>
                )}
              </div>
              {isOpen && (
                <div onClick={e=>e.stopPropagation()}
                  style={{ position:"absolute", top:"100%", zIndex:500, marginTop:4,
                    ...(i < 3 ? { left:0 } : { right:0 }),
                    width:"min(100%, 340px)",
                    background:"var(--surface)", border:"1.5px solid var(--border)", borderRadius:10,
                    boxShadow:"var(--shadow2)", maxHeight:260, overflowY:"auto", animation:"fadeIn .1s ease" }}>
                  {slotTag && (
                    <div onClick={()=>{ onChange(i,null); setOpenCell(null); }}
                      style={{ padding:"8px 12px", fontSize:"var(--fs-xs)", color:"var(--danger)", cursor:"pointer",
                        borderBottom:"1px solid var(--border)", fontWeight:600 }}
                      onMouseEnter={e=>e.currentTarget.style.background="var(--dangerbg)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      ✕ Rimuovi
                    </div>
                  )}
                  {options.length === 0 ? (
                    <div style={{ padding:"10px 12px", fontSize:"var(--fs-xs)", color:"var(--text3)" }}>Nessun hashtag disponibile</div>
                  ) : options.map(t => (
                    <div key={t.tag} onClick={()=>{ onChange(i, t.tag); setOpenCell(null); }}
                      style={{ padding:"8px 12px", display:"flex", alignItems:"center", justifyContent:"space-between",
                        gap:10, fontSize:"var(--fs-xs)", cursor:"pointer",
                        background:t.tag===slotTag?"var(--surface2)":"transparent" }}
                      onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
                      onMouseLeave={e=>e.currentTarget.style.background=t.tag===slotTag?"var(--surface2)":"transparent"}>
                      <span style={{ fontWeight:500, whiteSpace:"normal", wordBreak:"break-word", flex:1 }}>{t.tag}</span>
                      <span style={{ color:"var(--text3)", flexShrink:0 }}>{t.count}×</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ display:"flex", justifyContent:"flex-end", marginTop:6 }}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={copyAll} style={{ display:"flex", alignItems:"center", gap:5 }}>
          <Icon name={copied?"check":"fileText"} size={12} color={copied?"var(--accent)":undefined}/> {copied?"Copiato!":"Copia hashtag"}
        </button>
      </div>
    </div>
  );
}

function PostModal({ post, defaultDate, defaultClientId, defaultClientName, clients, posts, memory, addMemory, onSave, onDelete, onClose }) {
  const defaultClient = clients.find(c=>c.id===defaultClientId);
  const defaultPlatform = defaultClient?.platform?.toLowerCase().includes("tik") && defaultClient?.platform?.toLowerCase().includes("insta") && defaultClient?.platform?.toLowerCase().includes("face")
    ? "Tutte"
    : "Tutte";
  // The caption is the single source of truth for hashtags. The 5 cells are a
  // shortcut to insert/replace hashtags in the caption; they always show what
  // is actually in the caption.
  const [form, setForm] = useState(() => {
    const base = post || {
      title:"", clientId:defaultClientId||"", clientName:defaultClientName||"",
      platform:"Tutte", date:defaultDate||today(), status:"Da Editare",
      caption:"", hashtags:"", coverTitles:"", firstComment:"",
      igStatus:"—", fbStatus:"—", ttStatus:"—"
    };
    // Old posts: hashtags that lived only in the old separate field are
    // appended to the caption so nothing is lost.
    let caption = base.caption || "";
    const insStr = {};
    for (const [k] of [...INS_MAIN, ...INS_CURVE]) insStr[k] = base.ins?.[k] != null ? String(base.ins[k]) : "";
    const missing = extractHashtags(base.hashtags || "").filter(t => !textHasHashtag(caption, t));
    if (missing.length) caption = caption.trim() ? caption.replace(/\s+$/, "") + "\n\n" + missing.join(" ") : missing.join(" ");
    return { ...base, caption, ins: insStr };
  });
  // Which hashtag each cell inserted (cell index -> tag). Seeded from the first 5 in the caption.
  const [cellTags, setCellTags] = useState(() => {
    const cap = (post?.caption || "");
    const missing = extractHashtags(post?.hashtags || "").filter(t => !textHasHashtag(cap, t));
    const merged = extractHashtags(cap + " " + missing.join(" "));
    return [0,1,2,3,4].map(i => merged[i] || null);
  });
  const captionRef = useRef(null);
  const selRef = useRef(null);       // last known caret position in the caption (null = never focused)
  const pendingCursor = useRef(null);
  function rememberSel() { const el = captionRef.current; if (el) selRef.current = el.selectionStart; }
  useLayoutEffect(() => {
    if (pendingCursor.current != null && captionRef.current) {
      const c = pendingCursor.current; pendingCursor.current = null;
      try { captionRef.current.setSelectionRange(c, c); } catch {}
      selRef.current = c;
    }
  }, [form.caption]);

  function upd(k,v) { setForm(f=>({...f,[k]:v})); }
  function updIns(k,type,raw) { setForm(f=>({...f, ins:{...f.ins, [k]:cleanInsInput(raw,type)}})); }
  const insHasData = Object.values(form.ins || {}).some(v => v !== "");
  const showInsights = form.status === "Pubblicato" || insHasData;
  const keepPct = (() => {
    const a = parseFloat(form.ins?.avgWatch), d = parseFloat(form.ins?.duration);
    return a > 0 && d > 0 ? Math.min(100, Math.round(a / d * 100)) : null;
  })();
  const captionTags = extractHashtags(form.caption);
  // Cells show only tags still present in the caption (deleting one by hand empties its cell)
  const shownSlots = cellTags.map(t => (t && textHasHashtag(form.caption, t)) ? t : null);

  function pickForCell(i, tag) {
    const prev = cellTags[i];
    let text = form.caption;
    if (!tag) { // cleared: remove what this cell had inserted
      if (prev) { const r = cutHashtagFromText(text, prev); if (r) { text = r.text; pendingCursor.current = r.cursor; } }
      setCellTags(c => { const n=[...c]; n[i]=null; return n; });
      setForm(f => ({ ...f, caption:text }));
      return;
    }
    if (prev && prev.toLowerCase() === tag.toLowerCase() && textHasHashtag(text, tag)) return;
    // already in the caption (typed by hand or from another cell)? don't duplicate it
    if (textHasHashtag(text, tag)) {
      if (prev) { const r = cutHashtagFromText(text, prev); if (r) { text = r.text; pendingCursor.current = r.cursor; } }
    } else if (prev && textHasHashtag(text, prev)) {
      const r = replaceHashtagInText(text, prev, tag);
      text = r.text; pendingCursor.current = r.cursor;
    } else {
      const r = insertHashtagInText(text, tag, selRef.current);
      text = r.text; pendingCursor.current = r.cursor;
    }
    setCellTags(c => { const n=[...c]; n[i]=tag; return n; });
    setForm(f => ({ ...f, caption:text }));
  }
  async function save() {
    const cl = clients.find(c=>c.id===form.clientId);
    const hashtagsStr = captionTags.join(" ");
    if (form.caption)  addMemory("captions", form.caption);
    if (hashtagsStr)   addMemory("hashtags", hashtagsStr);
    if (form.firstComment) addMemory("firstComments", form.firstComment);
    const { ins: insForm, ...rest } = form;
    const insFinal = finalizeIns(insForm, post?.ins?.readAt);
    const toSave = { ...rest, hashtags:hashtagsStr, clientName:cl?.name||form.clientName };
    if (insFinal) toSave.ins = insFinal;
    await onSave(toSave);
  }
  const sc = STATUS_COLORS[form.status] || STATUS_COLORS["Da Editare"];
  return (
    // The post panel never closes by clicking outside: only X, Annulla or Salva.
    <div className="modal-overlay">
      <div className="modal">
        <div style={{ padding:"16px 20px", borderBottom:"1.5px solid var(--border)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontWeight:700, fontSize:"var(--fs)" }}>{post?"Modifica Post":"Nuovo Post"}</div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><Icon name="x" size={14}/></button>
        </div>
        <div style={{ padding:20, display:"flex", flexDirection:"column", gap:14 }}>
          <div className="post-grid2">
            <MField label="Titolo"><input className="input" value={form.title} onChange={e=>upd("title",e.target.value)} placeholder="Titolo del post"/></MField>
            <MField label="Cliente">
              <select className="input" value={form.clientId} onChange={e=>{const cl=clients.find(c=>c.id===e.target.value);upd("clientId",e.target.value);upd("clientName",cl?.name||"");}}>
                <option value="">Seleziona cliente</option>
                {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </MField>
          </div>
          <div className="post-grid3">
            <MField label="Data"><input className="input" type="date" value={form.date} onChange={e=>upd("date",e.target.value)}/></MField>
            <MField label="Piattaforma">
              <select className="input" value={form.platform} onChange={e=>upd("platform",e.target.value)}>
                {PLATFORMS.map(p=><option key={p} value={p}>{p}</option>)}
              </select>
            </MField>
            <MField label="Stato">
              <select className="input" value={form.status} onChange={e=>upd("status",e.target.value)} style={{ background:sc.light, color:sc.text, borderColor:sc.bg+"88" }}>
                {POST_STATUSES.map(s=><option key={s}>{s}</option>)}
              </select>
            </MField>
          </div>
          <MField label="Caption"><AutoTextarea innerRef={captionRef} value={form.caption} minHeight={70}
            onChange={e=>{ upd("caption",e.target.value); selRef.current=e.target.selectionStart; }}
            onSelect={rememberSel} onKeyUp={rememberSel} onClick={rememberSel} onBlur={rememberSel}
            placeholder="Testo del post..."/></MField>
          <HashtagCellsEditor slots={shownSlots} onChange={pickForCell} clientId={form.clientId} posts={posts} copyText={captionTags.join(" ")}/>
          <MField label="Titoli Copertina"><AutoTextarea value={form.coverTitles||""} minHeight={52} onChange={e=>upd("coverTitles",e.target.value)} placeholder={"Scrivi le alternative, una per riga..."}/></MField>
          <MField label="Primo Commento"><AutoTextarea value={form.firstComment} minHeight={70} onChange={e=>upd("firstComment",e.target.value)} placeholder="Testo del primo commento..."/></MField>
          <div style={{ borderTop:"1.5px solid var(--border)", paddingTop:14, marginTop:4 }}>
            <div style={{ fontWeight:700, fontSize:"var(--fs)", marginBottom:4 }}>Risultati</div>
            {!showInsights ? (
              <div style={{ fontSize:"var(--fs-sm)", color:"var(--text3)", lineHeight:1.45 }}>
                Compaiono quando lo stato del post è "Pubblicato". Si compilano una volta sola, circa 7 giorni dopo la pubblicazione.
              </div>
            ) : (
              <>
                <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginBottom:12, lineHeight:1.45 }}>
                  Copia i numeri dalle statistiche del reel, circa 7 giorni dopo la pubblicazione. I campi vuoti non contano.
                </div>
                <div className="post-grid2" style={{ alignItems:"end" }}>
                  {INS_MAIN.map(([k,label,type])=>(
                    <MField key={k} label={label}>
                      <input className="input" type="text" inputMode={type==="int"?"numeric":"decimal"} autoComplete="off"
                        value={form.ins?.[k] ?? ""} onChange={e=>updIns(k,type,e.target.value)} placeholder="—"/>
                    </MField>
                  ))}
                </div>
                {keepPct!==null && (
                  <div style={{ marginTop:10 }}>
                    <span className="chip" style={{ background:"var(--accentbg)", color:"var(--accent)", borderColor:"var(--accent)44" }}>
                      Tenuta media: {keepPct}% del reel
                    </span>
                  </div>
                )}
                <div style={{ fontWeight:600, fontSize:"var(--fs-sm)", margin:"16px 0 4px" }}>Curva di tenuta (facoltativa)</div>
                <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginBottom:10, lineHeight:1.45 }}>
                  Leggi sul grafico di Instagram quanta gente è ancora lì in tre punti. Sono valori approssimativi: la curva intera mandala in chat.
                </div>
                <div className="post-grid2" style={{ alignItems:"end" }}>
                  {INS_CURVE.map(([k,label,type])=>(
                    <MField key={k} label={label}>
                      <input className="input" type="text" inputMode="decimal" autoComplete="off"
                        value={form.ins?.[k] ?? ""} onChange={e=>updIns(k,type,e.target.value)} placeholder="—"/>
                    </MField>
                  ))}
                </div>
              </>
            )}
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"space-between", marginTop:2 }}>
            {post && <button className="btn btn-danger btn-sm" onClick={()=>onDelete(post.id)}><Icon name="trash" size={13}/> Elimina</button>}
            <div style={{ display:"flex", gap:8, marginLeft:"auto" }}>
              <button className="btn btn-ghost" onClick={onClose}>Annulla</button>
              <button className="btn btn-primary" onClick={save}><Icon name="check" size={14}/> Salva Post</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── POSTS SECTION ──────────────────────────────────────────────────────── */
function PostsSection({ posts, clients, onSavePost, onDeletePost, lbl, memory, addMemory, user }) {
  const [editPost,      setEditPost]      = useState(null);
  const [newPost,       setNewPost]       = useState(false);
  const [filterStatus,  setFilterStatus]  = useState("");
  const [filterClient,  setFilterClient]  = useState("");
  const [search,        setSearch]        = useState("");
  const canEdit = user.role !== "viewer";

  const filtered = posts.filter(p =>
    (!filterStatus || p.status===filterStatus) &&
    (!filterClient || p.clientId===filterClient) &&
    (!search || p.title?.toLowerCase().includes(search.toLowerCase()) || p.clientName?.toLowerCase().includes(search.toLowerCase()))
  ).sort((a,b)=>a.date?.localeCompare(b.date));

  return (
    <div style={{ padding:"clamp(14px,4vw,32px)" }}>
      <div className="section-header">
        <h1 className="page-title">{lbl("posts_title","Post")}</h1>
        {canEdit && <button className="btn btn-primary" onClick={()=>setNewPost(true)}><Icon name="plus" size={14}/> Nuovo Post</button>}
      </div>
      <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
        <div style={{ position:"relative" }}>
          <Icon name="search" size={14} color="var(--text3)" style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}/>
          <input className="input" placeholder="Cerca..." value={search} onChange={e=>setSearch(e.target.value)} style={{ maxWidth:200, paddingLeft:32 }}/>
        </div>
        <select className="input" value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{ maxWidth:170 }}>
          <option value="">Tutti gli stati</option>
          {POST_STATUSES.map(s=><option key={s}>{s}</option>)}
        </select>
        <select className="input" value={filterClient} onChange={e=>setFilterClient(e.target.value)} style={{ maxWidth:190 }}>
          <option value="">Tutti i clienti</option>
          {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        {(search||filterStatus||filterClient) && <button className="btn btn-ghost btn-sm" onClick={()=>{setSearch("");setFilterStatus("");setFilterClient("");}}><Icon name="x" size={12}/> Reset</button>}
      </div>
      <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginBottom:11, fontWeight:500 }}>{filtered.length} post trovati</div>
      {filtered.length===0
        ? <div className="empty-state card" style={{padding:48}}><Icon name="pen" size={36}/><p>Nessun post trovato</p></div>
        : <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {filtered.map(p => {
              const sc=STATUS_COLORS[p.status]||STATUS_COLORS["Da Editare"]; const cl=clients.find(c=>c.id===p.clientId);
              return (
                <div key={p.id} className="post-row" onClick={()=>canEdit&&setEditPost(p)}>
                  {cl && <div style={{ width:4, height:38, borderRadius:3, background:cl.color, flexShrink:0 }}/>}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:"var(--fs-sm)", fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.title||"Post senza titolo"}</div>
                    <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginTop:1 }}>{p.clientName||"—"} · {fmtDate(p.date)} · {p.platform}</div>
                  </div>
                  <span className="chip" style={{ background:sc.light, color:sc.text, borderColor:sc.bg+"55" }}>{p.status}</span>
                  {canEdit && <button className="btn btn-icon btn-danger" style={{opacity:.65}} onClick={e=>{e.stopPropagation();onDeletePost(p.id);}}><Icon name="trash" size={13}/></button>}
                </div>
              );
            })}
          </div>}
      {(editPost||newPost) && (
        <PostModal post={editPost||undefined} defaultDate={today()} clients={clients} posts={posts} memory={memory} addMemory={addMemory}
          onSave={async p=>{if(!p.id)p={...p,id:genId()};await onSavePost(p);setEditPost(null);setNewPost(false);}}
          onDelete={async id=>{await onDeletePost(id);setEditPost(null);}}
          onClose={()=>{setEditPost(null);setNewPost(false);}}/>
      )}
    </div>
  );
}

/* ─── CLIENTS ────────────────────────────────────────────────────────────── */
/* ─── HASHTAG SECTION ────────────────────────────────────────────────────── */
function HashtagSection({ posts, clients, onSavePost, lbl }) {
  const [selectedClient, setSelectedClient] = useState("");
  const [sortBy, setSortBy] = useState("count"); // "count" | "alpha" | "recent"
  const [copiedTag, setCopiedTag] = useState("");
  const [deleting, setDeleting] = useState(null); // tag pending confirmation
  const [busy, setBusy] = useState(false);

  const hashtagIndex = buildHashtagIndex(posts);
  const clientsWithTags = clients.filter(c => (hashtagIndex[c.id]||[]).length > 0);
  const activeClientId = selectedClient || clientsWithTags[0]?.id || "";
  const activeClient = clients.find(c => c.id === activeClientId);
  let tags = hashtagIndex[activeClientId] || [];

  tags = [...tags].sort((a,b) => {
    if (sortBy === "alpha")   return a.tag.localeCompare(b.tag);
    if (sortBy === "recent")  return (b.lastUsed||"").localeCompare(a.lastUsed||"");
    return b.count - a.count; // default: most used first
  });

  async function copyTag(tag) {
    try { await navigator.clipboard.writeText(tag); setCopiedTag(tag); setTimeout(()=>setCopiedTag(""), 1500); } catch {}
  }
  async function copyAll() {
    const text = tags.map(t=>t.tag).join(" ");
    try { await navigator.clipboard.writeText(text); setCopiedTag("__all__"); setTimeout(()=>setCopiedTag(""), 1500); } catch {}
  }

  // Deleting a tag removes it from the catalog AND strips it out of every
  // post's caption/hashtags text (for this client) — per the person's
  // explicit choice, so it can't resurface via those fields either.
  async function confirmDelete(tag) {
    setBusy(true);
    try {
      const affected = posts.filter(p =>
        p.clientId === activeClientId &&
        (extractHashtags(p.caption||"").includes(tag) || extractHashtags(p.hashtags||"").includes(tag))
      );
      for (const p of affected) {
        await onSavePost({
          ...p,
          caption: removeHashtagFromText(p.caption||"", tag),
          hashtags: removeHashtagFromText(p.hashtags||"", tag),
        });
      }
    } finally {
      setBusy(false);
      setDeleting(null);
    }
  }

  return (
    <div style={{ padding:"clamp(14px,4vw,32px)" }}>
      <div className="section-header">
        <h1 className="page-title">{lbl("hashtags_title","Hashtag")}</h1>
      </div>

      {clientsWithTags.length===0 ? (
        <div className="empty-state card" style={{padding:48}}><Icon name="hash" size={36}/><p>Nessun hashtag ancora — inizia a scriverli nei post</p></div>
      ) : (
        <>
          <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap", alignItems:"center" }}>
            <select className="input" value={activeClientId} onChange={e=>setSelectedClient(e.target.value)} style={{ maxWidth:220 }}>
              {clientsWithTags.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <div className="pill-tabs">
              <button className={"pill-tab"+(sortBy==="count"?" active":"")} onClick={()=>setSortBy("count")}>Più usati</button>
              <button className={"pill-tab"+(sortBy==="alpha"?" active":"")} onClick={()=>setSortBy("alpha")}>Alfabetico</button>
              <button className={"pill-tab"+(sortBy==="recent"?" active":"")} onClick={()=>setSortBy("recent")}>Più recenti</button>
            </div>
            <div style={{ marginLeft:"auto", fontSize:"var(--fs-xs)", color:"var(--text3)" }}>{tags.length} hashtag</div>
          </div>

          <div className="card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ padding:"11px 16px", background:"var(--surface2)", borderBottom:"1.5px solid var(--border)", display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:activeClient?.color||"#94a3b8" }}/>
              <span style={{ fontWeight:600, fontSize:"var(--fs)" }}>{activeClient?.name}</span>
              <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:5 }} onClick={copyAll}>
                <Icon name="fileText" size={12}/> {copiedTag==="__all__"?"Copiato!":"Copia tutti"}
              </button>
            </div>
            <div style={{ display:"flex", flexDirection:"column" }}>
              {tags.map((t,i) => (
                <div key={t.tag} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 16px", borderBottom:i<tags.length-1?"1px solid var(--border)":"none" }}>
                  <span style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", width:24, flexShrink:0 }}>{i+1}</span>
                  <span style={{ fontWeight:600, fontSize:"var(--fs-sm)", color:activeClient?.color||"var(--text)", flex:1 }}>{t.tag}</span>
                  <span className="chip" style={{ background:"var(--surface2)", color:"var(--text2)", borderColor:"var(--border)" }}>{t.count}×</span>
                  <span style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", width:76, textAlign:"right", flexShrink:0 }}>{t.lastUsed?fmtDate(t.lastUsed):"—"}</span>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>copyTag(t.tag)}>
                    {copiedTag===t.tag ? <Icon name="check" size={12} color="var(--accent)"/> : <Icon name="fileText" size={12}/>}
                  </button>
                  <button className="btn btn-danger btn-icon btn-sm" onClick={()=>setDeleting(t.tag)}>
                    <Icon name="trash" size={12}/>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {deleting && (
        <div className="modal-overlay" {...overlayClose(()=>{ if(!busy) setDeleting(null); })}>
          <div className="modal" style={{ maxWidth:420 }}>
            <div style={{ padding:"16px 20px", borderBottom:"1.5px solid var(--border)" }}>
              <div style={{ fontWeight:700, fontSize:"var(--fs)" }}>Eliminare {deleting}?</div>
            </div>
            <div style={{ padding:20, display:"flex", flexDirection:"column", gap:14 }}>
              <p style={{ fontSize:"var(--fs-sm)", color:"var(--text2)" }}>
                Verrà rimosso dal catalogo e dai menù a tendina, e cancellato dal testo di caption e hashtag in tutti i post di <strong>{activeClient?.name}</strong> che lo contengono.
              </p>
              <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
                <button className="btn btn-ghost" onClick={()=>setDeleting(null)} disabled={busy}>Annulla</button>
                <button className="btn btn-danger" onClick={()=>confirmDelete(deleting)} disabled={busy}>
                  <Icon name="trash" size={13}/> {busy?"Eliminazione...":"Elimina"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ClientsSection({ clients, onSaveClient, onDeleteClient, posts, lbl }) {
  const [editing,   setEditing]   = useState(null);
  const [newClient, setNewClient] = useState(false);
  const [viewPosts, setViewPosts] = useState(null);

  async function save(c) { await onSaveClient(c); setEditing(null); setNewClient(false); }
  async function del(id) { if(confirm("Eliminare questo cliente?")) await onDeleteClient(id); }

  return (
    <div style={{ padding:"clamp(14px,4vw,32px)" }}>
      <div className="section-header">
        <h1 className="page-title">{lbl("clients_title","Clienti")}</h1>
        <button className="btn btn-primary" onClick={()=>setNewClient(true)}><Icon name="plus" size={14}/> Nuovo Cliente</button>
      </div>
      {clients.length===0
        ? <div className="empty-state card" style={{padding:48}}><Icon name="users" size={36}/><p>Nessun cliente ancora</p></div>
        : <div className="clients-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:16}}>
            {clients.map(c => {
              const cp = posts.filter(p=>p.clientId===c.id);
              return (
                <div key={c.id} className="card" style={{ overflow:"hidden" }}>
                  <div style={{ height:5, background:c.color||"#ddd" }}/>
                  <div style={{ padding:18 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                      <div>
                        <div style={{ fontWeight:700, fontSize:"var(--fs-lg)" }}>{c.name}</div>
                        {c.platform && <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginTop:2 }}>{c.platform}</div>}
                      </div>
                      <div style={{ display:"flex", gap:6 }}>
                        <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>setEditing(c)}><Icon name="edit" size={13}/></button>
                        <button className="btn btn-danger btn-icon btn-sm" onClick={()=>del(c.id)}><Icon name="trash" size={13}/></button>
                      </div>
                    </div>
                    {c.scheduleDays?.length>0 && (
                      <div style={{ marginBottom:12 }}>
                        <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", fontWeight:600, marginBottom:5, letterSpacing:".04em" }}>GIORNI DI USCITA</div>
                        <div style={{ display:"flex", gap:4 }}>
                          {DAYS_IT.map((d,i)=>(
                            <div key={i} style={{ width:26, height:26, borderRadius:7, fontSize:"var(--fs-xs)", fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", background:c.scheduleDays.includes(i)?c.color:"var(--surface2)", color:c.scheduleDays.includes(i)?"#fff":"var(--text3)", border:c.scheduleDays.includes(i)?"none":"1.5px solid var(--border)" }}>{d[0]}</div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                      {POST_STATUSES.map(s=>{
                        const filtered=cp.filter(p=>p.status===s);
                        if(!filtered.length) return null;
                        const sc=STATUS_COLORS[s];
                        return (
                          <button key={s}
                            onClick={()=>setViewPosts({clientName:c.name,clientColor:c.color,status:s,posts:filtered})}
                            className="chip"
                            style={{background:sc.light,color:sc.text,borderColor:sc.bg+"44",cursor:"pointer",transition:"var(--transition)"}}
                            onMouseEnter={e=>{e.currentTarget.style.background=sc.bg;e.currentTarget.style.color="#fff";}}
                            onMouseLeave={e=>{e.currentTarget.style.background=sc.light;e.currentTarget.style.color=sc.text;}}>
                            {filtered.length} {s}
                          </button>
                        );
                      })}
                      {cp.length===0 && <span style={{fontSize:"var(--fs-xs)",color:"var(--text3)"}}>Nessun post</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>}

      {(newClient||editing) && <ClientModal client={editing} onSave={save} onClose={()=>{setEditing(null);setNewClient(false);}}/>}

      {viewPosts && (
        <div className="modal-overlay" {...overlayClose(()=>setViewPosts(null))}>
          <div className="modal">
            <div style={{padding:"16px 20px",borderBottom:"1.5px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                  <div style={{width:10,height:10,borderRadius:"50%",background:viewPosts.clientColor}}/>
                  <span style={{fontWeight:700,fontSize:"var(--fs)"}}>{viewPosts.clientName}</span>
                </div>
                <span className="chip" style={{background:STATUS_COLORS[viewPosts.status]?.light,color:STATUS_COLORS[viewPosts.status]?.text,borderColor:STATUS_COLORS[viewPosts.status]?.bg+"44"}}>
                  {viewPosts.posts.length} post · {viewPosts.status}
                </span>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setViewPosts(null)}><Icon name="x" size={14}/></button>
            </div>
            <div style={{padding:16,display:"flex",flexDirection:"column",gap:8,maxHeight:"60vh",overflowY:"auto"}}>
              {viewPosts.posts.sort((a,b)=>a.date?.localeCompare(b.date)).map(p=>{
                const sc=STATUS_COLORS[p.status]||STATUS_COLORS["Da Editare"];
                return(
                  <div key={p.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderRadius:"var(--radius2)",background:"var(--surface2)",border:"1.5px solid var(--border)"}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:600,fontSize:"var(--fs-sm)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{p.title||"Post senza titolo"}</div>
                      <div style={{fontSize:"var(--fs-xs)",color:"var(--text3)",marginTop:2}}>{fmtDate(p.date)}{p.platform&&<> · {p.platform}</>}</div>
                    </div>
                    <span className="chip" style={{background:sc.light,color:sc.text,borderColor:sc.bg+"44",flexShrink:0}}>{p.status}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function ClientModal({ client, onSave, onClose }) {
  const [form, setForm] = useState(client || { name:"", platform:"", color:PALETTE[4], scheduleDays:[], notes:"" });
  function upd(k,v) { setForm(f=>({...f,[k]:v})); }
  function toggleDay(d) { setForm(f=>({...f,scheduleDays:f.scheduleDays?.includes(d)?f.scheduleDays.filter(x=>x!==d):[...(f.scheduleDays||[]),d]})); }
  return (
    <div className="modal-overlay" {...overlayClose(onClose)}>
      <div className="modal">
        <div style={{ padding:"16px 20px", borderBottom:"1.5px solid var(--border)", display:"flex", justifyContent:"space-between" }}>
          <div style={{ fontWeight:700, fontSize:"var(--fs)" }}>{client?"Modifica Cliente":"Nuovo Cliente"}</div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><Icon name="x" size={14}/></button>
        </div>
        <div style={{ padding:20, display:"flex", flexDirection:"column", gap:14 }}>
          <MField label="Nome Cliente"><input className="input" value={form.name} onChange={e=>upd("name",e.target.value)} placeholder="es. Gymmi's"/></MField>
          <MField label="Sigla nel calendario (facoltativa)">
            <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
              <input className="input" data-sigla value={form.sigla||""} style={{ width:90, flex:"none", textTransform:"uppercase" }}
                onChange={e=>upd("sigla", e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3))}
                placeholder={autoSigla(form.name)}/>
              <ClientTag color={form.color} sigla={(form.sigla||"").trim()||autoSigla(form.name)} size={26}/>
              <span style={{ fontSize:"var(--fs-xs)", color:"var(--text2)", flex:1, minWidth:160 }}>
                2 o 3 lettere. Se la lasci vuota viene creata da sola dal nome.
              </span>
            </div>
          </MField>
          <MField label="Piattaforme"><input className="input" value={form.platform} onChange={e=>upd("platform",e.target.value)} placeholder="es. Instagram, Facebook, TikTok"/></MField>
          <MField label="Colore Brand">
            <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:8 }}>
              {PALETTE.map(c=>(
                <button key={c} onClick={()=>upd("color",c)} style={{ width:24, height:24, borderRadius:6, background:c, border:"none", cursor:"pointer", outline:form.color===c?`3px solid ${c}`:"3px solid transparent", outlineOffset:2, transition:"var(--transition)", transform:form.color===c?"scale(1.18)":"scale(1)" }}/>
              ))}
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:7, fontSize:"var(--fs-xs)", color:"var(--text2)" }}>
              <div style={{ width:16, height:16, borderRadius:4, background:form.color }}/> Colore selezionato
            </div>
          </MField>
          <MField label="Giorni di uscita contenuto">
            <div style={{ display:"flex", gap:5 }}>
              {DAYS_IT.map((d,i)=>(
                <button key={i} onClick={()=>toggleDay(i)} style={{ width:34, height:34, borderRadius:8, fontSize:"var(--fs-xs)", fontWeight:700, cursor:"pointer", border:"none", transition:"var(--transition)", background:form.scheduleDays?.includes(i)?form.color:"var(--surface2)", color:form.scheduleDays?.includes(i)?"#fff":"var(--text3)", transform:form.scheduleDays?.includes(i)?"scale(1.05)":"scale(1)" }}>{d}</button>
              ))}
            </div>
          </MField>
          <MField label="Giorni di anticipo per scrivere i contenuti">
            <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
              <input className="input" type="number" min="1" max="90" value={form.leadDays ?? 15}
                onChange={e=>upd("leadDays", e.target.value)} style={{ width:90, flex:"none" }}/>
              <span style={{ fontSize:"var(--fs-xs)", color:"var(--text2)", flex:1, minWidth:180 }}>
                Quanti giorni prima della fine dei contenuti in programma devi iniziare a scrivere e girare (se non lo imposti: 15).
              </span>
            </div>
          </MField>
          <MField label="Note"><textarea className="input" value={form.notes} onChange={e=>upd("notes",e.target.value)} placeholder="Note sul cliente…" style={{ minHeight:52, resize:"vertical" }}/></MField>
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
            <button className="btn btn-ghost" onClick={onClose}>Annulla</button>
            <button className="btn btn-primary" onClick={()=>{ const lead=parseInt(form.leadDays); onSave({...form, leadDays: lead>0?Math.min(lead,90):15, id: form.id||genId()}); }} disabled={!form.name}><Icon name="check" size={14}/> Salva</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SETTINGS ───────────────────────────────────────────────────────────── */
function Settings({ users, onSaveUser, onDeleteUser, lbl, setLbl, currentUser, fontId, setFontId, fontSizeId, setFontSizeId, buildExport }) {
  const [tab,  setTab]  = useState("users");
  const [form, setForm] = useState({ name:"", email:"", pw:"", role:"editor" });
  const [msg,  setMsg]  = useState("");
  const [editingLabel, setEditingLabel] = useState(null);

  const labelKeys = [
    ["app_name","Nome App","SocialCal"],["nav_dashboard","Menu: Dashboard","Dashboard"],
    ["nav_calendar","Menu: Calendario","Calendario"],["nav_posts","Menu: Post","Post"],
    ["nav_clients","Menu: Clienti","Clienti"],["nav_settings","Menu: Impostazioni","Impostazioni"],
    ["dash_title","Titolo Dashboard","Dashboard"],["cal_title","Titolo Calendario","Calendario Editoriale"],
    ["posts_title","Titolo Post","Post"],["clients_title","Titolo Clienti","Clienti"],
  ];

  async function invite() {
    if (!form.name||!form.email||!form.pw) return setMsg("⚠️ Compila tutti i campi");
    if (users.find(u=>u.email===form.email)) return setMsg("⚠️ Email già registrata");
    await onSaveUser({id:genId(),...form,password:form.pw,avatar:form.name[0].toUpperCase()});
    setMsg("✅ Utente aggiunto!"); setForm({name:"",email:"",pw:"",role:"editor"});
  }
  async function changeRole(id,role) { const u=users.find(x=>x.id===id); if(u) await onSaveUser({...u,role}); }
  async function deleteUser(id) { if(confirm("Eliminare questo utente?")) await onDeleteUser(id); }

  const tabs = [
    { id:"users",     icon:"users",   label:"Utenti" },
    { id:"labels",    icon:"tag",     label:"Rinomina" },
    { id:"appearance",icon:"type",    label:"Aspetto" },
    { id:"data",      icon:"download",label:"Dati" },
  ];
  const [exportInfo, setExportInfo] = useState(null);
  function doExport() {
    const data = buildExport();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type:"application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    a.href = url; a.download = `socialcal-dati-${stamp}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setExportInfo({ ...data.counts, kb: Math.max(1, Math.round(blob.size/1024)) });
  }

  return (
    <div style={{ padding:"clamp(14px,4vw,32px)", maxWidth:880 }}>
      <h1 className="page-title" style={{ marginBottom:22 }}>Impostazioni</h1>
      <div className="pill-tabs settings-tabs" style={{ marginBottom:24, display:"inline-flex" }}>
        {tabs.map(t=>(
          <button key={t.id} className={"pill-tab"+(tab===t.id?" active":"")} onClick={()=>setTab(t.id)}
            style={{ display:"flex", alignItems:"center", gap:6 }}>
            <Icon name={t.icon} size={13}/> {t.label}
          </button>
        ))}
      </div>

      {tab==="users" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          <div>
            <div style={{ fontWeight:600, fontSize:"var(--fs)", marginBottom:13 }}>Utenti Registrati</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {users.map(u=>(
                <div key={u.id} className="card" style={{ padding:"11px 15px", display:"flex", alignItems:"center", gap:11 }}>
                  <div style={{ width:34, height:34, borderRadius:"50%", background:"var(--accentbg)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:"var(--accent)", fontSize:"var(--fs-sm)", flexShrink:0 }}>{u.avatar||u.name?.[0]}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:"var(--fs-sm)" }}>{u.name}</div>
                    <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)" }}>{u.email}</div>
                  </div>
                  {u.id!==currentUser
                    ? <select value={u.role} onChange={e=>changeRole(u.id,e.target.value)} className="input" style={{ width:105, fontSize:"var(--fs-xs)", padding:"4px 7px" }}><option value="editor">Editor</option><option value="viewer">Viewer</option></select>
                    : <span className="chip" style={{ background:"var(--accentbg)", color:"var(--accent)", borderColor:"var(--accent)44" }}>Admin</span>}
                  {u.id!==currentUser && <button className="btn btn-danger btn-icon btn-sm" onClick={()=>deleteUser(u.id)}><Icon name="trash" size={12}/></button>}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight:600, fontSize:"var(--fs)", marginBottom:13 }}>Invita Utente</div>
            <div className="card" style={{ padding:18 }}>
              {msg && <Alert type={msg.startsWith("✅")?"success":"danger"} style={{ marginBottom:13 }}>{msg}</Alert>}
              <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
                <MField label="Nome"><input className="input" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="Nome utente"/></MField>
                <MField label="Email"><input className="input" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="email@esempio.com"/></MField>
                <MField label="Password temporanea"><input className="input" value={form.pw} onChange={e=>setForm(f=>({...f,pw:e.target.value}))} placeholder="Minimo 6 caratteri"/></MField>
                <MField label="Ruolo">
                  <select className="input" value={form.role} onChange={e=>setForm(f=>({...f,role:e.target.value}))}>
                    <option value="editor">Editor — può creare e modificare</option>
                    <option value="viewer">Viewer — solo lettura</option>
                  </select>
                </MField>
                <button className="btn btn-primary" style={{ width:"100%", marginTop:3 }} onClick={invite}><Icon name="mail" size={14}/> Aggiungi Utente</button>
                <p style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", textAlign:"center" }}>Comunica le credenziali all'utente invitato.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab==="labels" && (
        <div className="card" style={{ padding:22, maxWidth:560 }}>
          <div style={{ fontWeight:600, fontSize:"var(--fs)", marginBottom:15 }}>Rinomina Etichette</div>
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            {labelKeys.map(([key,desc,def])=>(
              <div key={key} style={{ display:"flex", alignItems:"center", gap:11, padding:"7px 11px", background:"var(--surface2)", borderRadius:8 }}>
                <div style={{ width:165, fontSize:"var(--fs-xs)", color:"var(--text3)", fontWeight:500 }}>{desc}</div>
                {editingLabel===key ? (
                  <div style={{ display:"flex", gap:6, flex:1 }}>
                    <input className="input" defaultValue={lbl(key,def)} autoFocus id={`lbl_${key}`} onKeyDown={e=>{if(e.key==="Enter"){setLbl(key,e.target.value);setEditingLabel(null);}}} style={{ flex:1, padding:"5px 9px" }}/>
                    <button className="btn btn-primary btn-sm" onClick={()=>{setLbl(key,document.getElementById(`lbl_${key}`).value);setEditingLabel(null);}}><Icon name="check" size={12}/></button>
                    <button className="btn btn-ghost btn-sm" onClick={()=>setEditingLabel(null)}><Icon name="x" size={12}/></button>
                  </div>
                ) : (
                  <div style={{ display:"flex", alignItems:"center", gap:8, flex:1 }}>
                    <span style={{ fontSize:"var(--fs-sm)", fontWeight:500 }}>{lbl(key,def)}</span>
                    <button className="btn btn-ghost btn-sm btn-icon" onClick={()=>setEditingLabel(key)} style={{ marginLeft:"auto", opacity:.55 }}><Icon name="edit" size={12}/></button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==="data" && (
        <div className="card" style={{ padding:22, maxWidth:560 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <Icon name="download" size={16} color="var(--accent)"/>
            <div style={{ fontWeight:600, fontSize:"var(--fs)" }}>Esporta tutti i dati</div>
          </div>
          <p style={{ fontSize:"var(--fs-sm)", color:"var(--text2)", lineHeight:1.5, marginBottom:14 }}>
            Scarica un solo file con clienti, post, finanze e impostazioni. Serve per analizzare i dati o come copia di sicurezza. Le password degli utenti non vengono incluse.
          </p>
          <button className="btn btn-primary" onClick={doExport}><Icon name="download" size={14}/> Esporta dati</button>
          {exportInfo && (
            <div style={{ marginTop:14 }}>
              <Alert type="success">
                File scaricato: {exportInfo.posts} post, {exportInfo.clients} clienti, {exportInfo.finance} voci finanza ({exportInfo.kb} KB).
              </Alert>
            </div>
          )}
          <p style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginTop:14, lineHeight:1.5 }}>
            Il file contiene dati dei tuoi clienti: condividilo solo con chi deve vederlo.
          </p>
        </div>
      )}

      {tab==="appearance" && (
        <div style={{ display:"flex", flexDirection:"column", gap:20, maxWidth:560 }}>
          {/* Font */}
          <div className="card" style={{ padding:22 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
              <Icon name="type" size={16} color="var(--accent)"/>
              <div style={{ fontWeight:600, fontSize:"var(--fs)" }}>Font dell'interfaccia</div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8 }}>
              {FONT_OPTIONS.map(f=>(
                <button key={f.id} onClick={()=>setFontId(f.id)}
                  style={{ padding:"10px 14px", borderRadius:9, border:"1.5px solid", cursor:"pointer", textAlign:"left", transition:"var(--transition)", background:fontId===f.id?"var(--accentbg)":"var(--surface2)", borderColor:fontId===f.id?"var(--accent)":"transparent" }}>
                  <div style={{ fontWeight:fontId===f.id?700:500, fontSize:"var(--fs-sm)", color:fontId===f.id?"var(--accent)":"var(--text)" }}>{f.label}</div>
                  <div style={{ fontSize:"var(--fs-xs)", color:"var(--text3)", marginTop:2 }}>Aa Bb Cc 123</div>
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="card" style={{ padding:22 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
              <Icon name="sliders" size={16} color="var(--accent)"/>
              <div style={{ fontWeight:600, fontSize:"var(--fs)" }}>Dimensione testo</div>
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {FONT_SIZES.map(s=>(
                <button key={s.id} onClick={()=>setFontSizeId(s.id)}
                  style={{ flex:1, minWidth:90, padding:"10px 12px", borderRadius:9, border:"1.5px solid", cursor:"pointer", textAlign:"center", transition:"var(--transition)", background:fontSizeId===s.id?"var(--accentbg)":"var(--surface2)", borderColor:fontSizeId===s.id?"var(--accent)":"transparent" }}>
                  <div style={{ fontSize:s.base, fontWeight:600, color:fontSizeId===s.id?"var(--accent)":"var(--text)", lineHeight:1.2 }}>Aa</div>
                  <div style={{ fontSize:11, color:"var(--text3)", marginTop:4 }}>{s.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="card" style={{ padding:22 }}>
            <div style={{ fontWeight:600, fontSize:"var(--fs)", marginBottom:12 }}>Anteprima</div>
            <div style={{ background:"var(--surface2)", borderRadius:9, padding:16, border:"1.5px solid var(--border)" }}>
              <div style={{ fontWeight:700, fontSize:"var(--fs-xl)", marginBottom:5 }}>Calendario Editoriale</div>
              <div style={{ fontSize:"var(--fs-sm)", color:"var(--text2)", marginBottom:10 }}>Gestisci i tuoi contenuti social in modo semplice ed efficace.</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                <span className="chip" style={{ background:"var(--accentbg)", color:"#166534", borderColor:"#22c55e44" }}>Pronto</span>
                <span className="chip" style={{ background:"#eef2ff", color:"#3730a3", borderColor:"#6366f144" }}>Programmato</span>
                <span className="chip" style={{ background:"#f0f9ff", color:"#075985", borderColor:"#0ea5e944" }}>Pubblicato</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── HELPERS ────────────────────────────────────────────────────────────── */
function MField({ label, children }) {
  return <div className="field"><label className="label">{label}</label>{children}</div>;
}

function Alert({ type, children, style }) {
  const map = { success:["var(--accentbg)","var(--accent)"], danger:["var(--dangerbg)","var(--danger)"] };
  const [bg, color] = map[type] || map.danger;
  return <div style={{ background:bg, color, padding:"8px 12px", borderRadius:8, fontSize:"var(--fs-sm)", fontWeight:500, ...style }}>{children}</div>;
}

function EmptyState({ icon, text }) {
  return <div className="empty-state"><Icon name={icon} size={36}/><p style={{ marginTop:10 }}>{text}</p></div>;
}

function SugInput({ value, onChange, suggestions, placeholder, multiline }) {
  const [open, setOpen] = useState(false);
  const filtered = suggestions?.filter(s=>s!==value).slice(0,6) || [];
  const props = { className:"input", value, placeholder, onChange:e=>onChange(e.target.value), onFocus:()=>setOpen(true), onBlur:()=>setTimeout(()=>setOpen(false),160) };
  return (
    <div style={{ position:"relative" }}>
      {multiline ? <textarea {...props} style={{ minHeight:70, resize:"vertical" }}/> : <input {...props}/>}
      {open && filtered.length>0 && (
        <div style={{ position:"absolute", top:"100%", left:0, right:0, zIndex:200, background:"var(--surface)", border:"1.5px solid var(--border)", borderRadius:10, boxShadow:"var(--shadow2)", overflow:"hidden", marginTop:4 }}>
          {filtered.map((s,i)=>(
            <div key={i} onMouseDown={()=>onChange(s)}
              style={{ padding:"7px 12px", fontSize:"var(--fs-xs)", color:"var(--text2)", cursor:"pointer", borderBottom:i<filtered.length-1?"1px solid var(--border)":"none", transition:"background .1s", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}
              onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── FINANCE SECTION ────────────────────────────────────────────────────── */
function FinanceSection({ clients, finance, saveFinanceDoc, deleteFinanceDoc, finMemDoc, addFinMemory, lbl }) {
  const [tab, setTab] = useState("overview");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [filterPeriod, setFilterPeriod] = useState("all"); // "all" | "month:YYYY-MM" | "quarter:YYYY-Q"

  const CATEGORIES_IN  = ["Canone mensile","Consulenza","Progetto una tantum","Rimborso","Altro"];
  const CATEGORIES_OUT = ["Strumenti lavoro","Pubblicità cliente","Formazione","Spese generali","Tasse","Altro"];
  const INVOICE_STATES = ["Bozza","Inviata","Pagata","Scaduta"];
  const INV_COLORS = {
    "Bozza":   { bg:"#E6F1FB", text:"#0C447C" },
    "Inviata": { bg:"#FAEEDA", text:"#633806" },
    "Pagata":  { bg:"#EAF3DE", text:"#3B6D11" },
    "Scaduta": { bg:"#FCEBEB", text:"#791F1F" },
  };

  // Filter out memory doc
  const allDocs    = finance.filter(d => d.id !== "__mem__");
  const txns       = allDocs.filter(d => d.type === "transaction");
  const invoices   = allDocs.filter(d => d.type === "invoice");
  const canoni     = allDocs.filter(d => d.type === "canone");

  function txnMatchesPeriod(t) {
    if (filterPeriod === "all") return true;
    if (filterPeriod.startsWith("month:")) return t.date?.startsWith(filterPeriod.slice(6));
    if (filterPeriod.startsWith("quarter:")) {
      const [y, q] = filterPeriod.slice(8).split("-Q");
      const m = parseInt(t.date?.split("-")[1]);
      const qStart = (parseInt(q)-1)*3+1;
      return t.date?.startsWith(y) && m >= qStart && m <= qStart+2;
    }
    return true;
  }
  const filteredTxns = txns.filter(txnMatchesPeriod);
  const entrate       = filteredTxns.filter(t => t.direction==="in").reduce((s,t) => s+(parseFloat(t.amount)||0), 0);
  const entrateInc    = filteredTxns.filter(t => t.direction==="in" && t.collectStatus!=="da_incassare").reduce((s,t) => s+(parseFloat(t.amount)||0), 0);
  const entrateAttesa = filteredTxns.filter(t => t.direction==="in" && t.collectStatus==="da_incassare").reduce((s,t) => s+(parseFloat(t.amount)||0), 0);
  const uscite        = filteredTxns.filter(t => t.direction==="out").reduce((s,t) => s+(parseFloat(t.amount)||0), 0);
  // Vecchie fatture non ancora pagate (Inviata / Scaduta): contano come "da incassare"
  const fattureAperte  = invoices.filter(i => i.state === "Inviata" || i.state === "Scaduta");
  const fattureAperteTot = fattureAperte.reduce((s,i) => s + (parseFloat(i.amount)||0), 0);
  const daIncassareTot = entrateAttesa + fattureAperteTot;
  // Elenco unico di tutto ciò che resta da incassare (transazioni + vecchie fatture)
  const todayStr = today();
  const pendingList = [
    ...txns.filter(t => t.direction==="in" && t.collectStatus==="da_incassare").map(t => ({
      id:t.id, clientId:t.clientId, title:t.description||"—", amount:t.amount,
      num:t.invoiceNumber||"", due:t.invoiceDue||"", overdue:!!t.invoiceDue && t.invoiceDue < todayStr })),
    ...fattureAperte.map(i => ({
      id:i.id, clientId:i.clientId, title:i.description||clientName(i.clientId), amount:i.amount,
      num:i.invoiceNumber||"", due:i.dueDate||"", overdue:i.state==="Scaduta" || (!!i.dueDate && i.dueDate < todayStr) })),
  ].sort((a,b)=>(a.due||"9999").localeCompare(b.due||"9999"));
  const totCanoni  = canoni.reduce((s,c) => s + (parseFloat(c.amount)||0), 0);

  function fmt(n) { return "€ " + Number(n).toLocaleString("it-IT", {minimumFractionDigits:0, maximumFractionDigits:2}); }
  function clientColor(id) { return clients.find(c=>c.id===id)?.color || "#94a3b8"; }
  function clientName(id)  { return clients.find(c=>c.id===id)?.name  || "—"; }

  const tabs = [
    { id:"overview",     label:"Panoramica" },
    { id:"transactions", label:"Transazioni" },
    { id:"invoices",     label:"Fatture" },
    { id:"canoni",       label:"Canoni" },
  ];



  return (
    <div style={{ padding:"clamp(14px,4vw,32px)" }}>
      <div className="section-header">
        <h1 className="page-title">{lbl("finance_title","Gestionale Finanziario")}</h1>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {tab==="transactions" && (
            <select className="input" value={filterPeriod} onChange={e=>setFilterPeriod(e.target.value)} style={{maxWidth:200}}>
              <option value="all">Tutte le transazioni</option>
              <optgroup label="Mese">
                {(()=>{
                  const opts=[]; const now=new Date();
                  for(let i=0;i<24;i++){
                    const d=new Date(now.getFullYear(),now.getMonth()-i,1);
                    const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
                    opts.push(<option key={key} value={"month:"+key}>{MONTHS_IT[d.getMonth()]} {d.getFullYear()}</option>);
                  }
                  return opts;
                })()}
              </optgroup>
              <optgroup label="Trimestre">
                {(()=>{
                  const opts=[]; const now=new Date();
                  for(let i=0;i<8;i++){
                    const q=Math.floor((now.getMonth()-i*3)/3+4)%4+1;
                    const y=now.getFullYear()-Math.floor((i*3-now.getMonth()+3)/12);
                    const key=`${y}-Q${q}`;
                    const label=`T${q} ${y}`;
                    if(!opts.find(o=>o.key===key)) opts.push(<option key={key} value={"quarter:"+key}>{label}</option>);
                  }
                  return opts;
                })()}
              </optgroup>
            </select>
          )}
          <button className="btn btn-primary" onClick={()=>{setEditItem(null);setShowForm(true);}}>
            <Icon name="plus" size={14}/>
            {tab==="transactions"?"Nuova Transazione":tab==="invoices"?"Nuova Fattura":tab==="canoni"?"Nuovo Canone":"Aggiungi"}
          </button>
        </div>
      </div>

      {/* KPI */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:22}}>
        {[
          { label:"Incasso Totale",        val:entrateInc,      color:"var(--accent)",  icon:"arrowUp"   },
          { label:"Da incassare",          val:daIncassareTot,  color:"#d97706",        icon:"clock"     },
          { label:"Uscite",                val:uscite,          color:"var(--danger)",  icon:"arrowDown" },
          { label:"In Cassa Attualmente",  val:entrateInc-uscite, color:"#185FA5",      icon:"trendUp"   },
          { label:"Canoni mensili",                   val:totCanoni,   color:"#6366f1",        icon:"repeat"    },
        ].map((k,i) => (
          <div key={i} className="stat-card" style={{cursor:"default",padding:"14px 16px"}}>
            <Icon name={k.icon} size={16} color={k.color}/>
            <div style={{fontSize:"var(--fs-xl)",fontWeight:700,color:k.color,margin:"6px 0 2px",lineHeight:1}}>{fmt(k.val)}</div>
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text3)",fontWeight:500}}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="pill-tabs" style={{display:"inline-flex",marginBottom:20}}>
        {tabs.map(t=>(
          <button key={t.id} className={"pill-tab"+(tab===t.id?" active":"")} onClick={()=>setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      {/* ── PANORAMICA ── */}
      {tab==="overview" && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <div className="card" style={{padding:0,overflow:"hidden"}}>
            <div style={{padding:"11px 16px",background:"var(--surface2)",borderBottom:"1.5px solid var(--border)",fontWeight:600,fontSize:"var(--fs)"}}>Riepilogo per cliente</div>
            {clients.map(c => {
              const cTxns = txns.filter(t=>t.clientId===c.id&&t.direction==="in");
              const cTotal = cTxns.reduce((s,t)=>s+(parseFloat(t.amount)||0),0);
              const cInv   = invoices.filter(i=>i.clientId===c.id);
              const cPagato= cInv.filter(i=>i.state==="Pagata").reduce((s,i)=>s+(parseFloat(i.amount)||0),0);
              const cTot   = cInv.reduce((s,i)=>s+(parseFloat(i.amount)||0),0);
              const pct    = cTot>0 ? Math.round(cPagato/cTot*100) : 0;
              const hasScaduta = cInv.some(i=>i.state==="Scaduta");
              if (!cTot && !cTotal) return null;
              return (
                <div key={c.id} style={{padding:"12px 16px",borderBottom:"1px solid var(--border)"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:c.color}}/>
                    <span style={{fontWeight:600,fontSize:"var(--fs-sm)",flex:1}}>{c.name}</span>
                    <span style={{fontWeight:600,fontSize:"var(--fs-sm)"}}>{fmt(cTot||cTotal)}</span>
                    <span className="chip" style={{background:hasScaduta?"var(--dangerbg)":"var(--accentbg)",color:hasScaduta?"var(--danger)":"var(--accent)",borderColor:"transparent",fontSize:"var(--fs-xs)"}}>
                      {hasScaduta?"Scaduta":pct===100?"Saldato":pct+"%"}
                    </span>
                  </div>
                  {cTot>0 && (
                    <div style={{height:4,borderRadius:99,background:"var(--surface2)",overflow:"hidden"}}>
                      <div style={{height:"100%",width:pct+"%",background:hasScaduta?"var(--danger)":c.color,borderRadius:99,transition:"width .4s"}}/>
                    </div>
                  )}
                </div>
              );
            })}
            {clients.length===0&&<div className="empty-state" style={{padding:32}}><Icon name="users" size={28}/><p style={{marginTop:8}}>Nessun cliente</p></div>}
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {/* Ultime transazioni */}
            <div className="card" style={{padding:0,overflow:"hidden"}}>
              <div style={{padding:"11px 16px",background:"var(--surface2)",borderBottom:"1.5px solid var(--border)",fontWeight:600,fontSize:"var(--fs)"}}>Ultime transazioni</div>
              {txns.sort((a,b)=>b.date?.localeCompare(a.date)).slice(0,5).map(t=>(
                <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 14px",borderBottom:"1px solid var(--border)"}}>
                  <div style={{width:26,height:26,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
                    background:t.direction==="out"?"var(--dangerbg)":t.collectStatus==="da_incassare"?"#fffbeb":"var(--accentbg)"}}>
                    <Icon name={t.direction==="in"?"arrowUp":"arrowDown"} size={12}
                      color={t.direction==="out"?"var(--danger)":t.collectStatus==="da_incassare"?"#d97706":"var(--accent)"}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:"var(--fs-sm)",fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.description||"—"}</div>
                    <div style={{fontSize:"var(--fs-xs)",color:"var(--text3)"}}>{t.category}{t.payMethod&&t.payMethod!=="altro"?" · "+t.payMethod[0].toUpperCase()+t.payMethod.slice(1):""} · {t.date}</div>
                  </div>
                  <span style={{fontWeight:600,fontSize:"var(--fs-sm)",flexShrink:0,
                    color:t.direction==="out"?"var(--danger)":t.collectStatus==="da_incassare"?"#d97706":"var(--accent)"}}>
                    {t.direction==="in"?"+":"-"}{fmt(t.amount)}
                  </span>
                </div>
              ))}
              {txns.length===0&&<div className="empty-state" style={{padding:24}}><p>Nessuna transazione</p></div>}
            </div>

            {/* Da incassare (transazioni + vecchie fatture) */}
            <div className="card" style={{padding:0,overflow:"hidden"}}>
              <div style={{padding:"11px 16px",background:"var(--surface2)",borderBottom:"1.5px solid var(--border)",fontWeight:600,fontSize:"var(--fs)"}}>Da incassare</div>
              {pendingList.slice(0,5).map(i=>(
                <div key={i.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 14px",borderBottom:"1px solid var(--border)"}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:clientColor(i.clientId),flexShrink:0}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:"var(--fs-sm)",fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{i.title}</div>
                    <div style={{fontSize:"var(--fs-xs)",color:i.overdue?"var(--danger)":"var(--text3)"}}>
                      {i.num?`Fatt. ${i.num} · `:""}{i.due?`Scad. ${fmtDate(i.due)}`:"Nessuna scadenza"}{i.overdue?" · scaduta":""}
                    </div>
                  </div>
                  <span style={{fontWeight:600,fontSize:"var(--fs-sm)",flexShrink:0}}>{fmt(i.amount)}</span>
                </div>
              ))}
              {pendingList.length===0&&<div className="empty-state" style={{padding:24}}><p>Niente da incassare</p></div>}
            </div>
          </div>
        </div>
      )}

      {/* ── TRANSAZIONI ── */}
      {tab==="transactions" && (
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <div style={{display:"grid",gridTemplateColumns:"28px 1fr 120px 90px 90px 60px",padding:"8px 14px",background:"var(--surface2)",borderBottom:"1.5px solid var(--border)",fontSize:"var(--fs-xs)",fontWeight:600,color:"var(--text3)",letterSpacing:".04em",textTransform:"uppercase",gap:8}}>
            <span/>
            <span>Descrizione</span>
            <span>Categoria</span>
            <span style={{textAlign:"right"}}>Importo</span>
            <span style={{textAlign:"right"}}>Data</span>
            <span/>
          </div>
          {filteredTxns.length===0
            ? <div className="empty-state" style={{padding:40}}><Icon name="fileText" size={32}/><p style={{marginTop:10}}>Nessuna transazione nel periodo selezionato</p></div>
            : filteredTxns.sort((a,b)=>b.date?.localeCompare(a.date)).map(t=>(
              <div key={t.id} style={{display:"grid",gridTemplateColumns:"28px 1fr 120px 90px 90px 60px",padding:"10px 14px",borderBottom:"1px solid var(--border)",alignItems:"center",gap:8}}>
                <div style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                  background:t.direction==="out"?"var(--dangerbg)":t.collectStatus==="da_incassare"?"#fffbeb":"var(--accentbg)"}}>
                  <Icon name={t.direction==="in"?"arrowUp":"arrowDown"} size={12}
                    color={t.direction==="out"?"var(--danger)":t.collectStatus==="da_incassare"?"#d97706":"var(--accent)"}/>
                </div>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:"var(--fs-sm)",fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.description||"—"}</div>
                  {t.clientId&&<div style={{fontSize:"var(--fs-xs)",color:clientColor(t.clientId),fontWeight:500}}>{clientName(t.clientId)}</div>}
                  {t.direction==="in"&&(t.invoiceNumber||t.invoiceDue)&&(
                    <div style={{fontSize:"var(--fs-xs)",color:(t.collectStatus==="da_incassare"&&t.invoiceDue&&t.invoiceDue<todayStr)?"var(--danger)":"var(--text3)"}}>
                      {t.invoiceNumber?`Fatt. ${t.invoiceNumber}`:"Fattura"}{t.invoiceDue?` · scad. ${fmtDate(t.invoiceDue)}`:""}{(t.collectStatus==="da_incassare"&&t.invoiceDue&&t.invoiceDue<todayStr)?" · scaduta":""}
                    </div>
                  )}
                </div>
                <span style={{fontSize:"var(--fs-xs)",color:"var(--text2)"}}>{t.category}{t.payMethod&&t.payMethod!=="altro"?" · "+t.payMethod[0].toUpperCase()+t.payMethod.slice(1):""}</span>
                <span style={{textAlign:"right",fontWeight:600,fontSize:"var(--fs-sm)",
                  color:t.direction==="out"?"var(--danger)":t.collectStatus==="da_incassare"?"#d97706":"var(--accent)"}}>
                  {t.direction==="in"?"+":"-"}{fmt(t.amount)}
                  {t.direction==="in"&&t.collectStatus==="da_incassare"&&(
                    <span style={{fontSize:"var(--fs-xs)",fontWeight:500,background:"#fffbeb",color:"#92400e",
                      padding:"1px 5px",borderRadius:99,marginLeft:5}}>attesa</span>
                  )}
                </span>
                <span style={{textAlign:"right",fontSize:"var(--fs-xs)",color:"var(--text3)"}}>{t.date}</span>
                <div style={{display:"flex",gap:5,justifyContent:"flex-end"}}>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>{setEditItem(t);setShowForm(true);}}><Icon name="edit" size={12}/></button>
                  <button className="btn btn-danger btn-icon btn-sm" onClick={()=>deleteFinanceDoc(t.id)}><Icon name="trash" size={12}/></button>
                </div>
              </div>
            ))
          }
          {filteredTxns.length>0&&(
            <div style={{padding:"9px 14px",background:"var(--surface2)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",gap:16,fontSize:"var(--fs-xs)",color:"var(--text2)"}}>
                <span style={{color:"var(--text3)"}}>{filteredTxns.length} transazioni</span>
                <span>Entrate: <strong style={{color:"var(--accent)"}}>{fmt(entrate)}</strong></span>
                <span>Uscite: <strong style={{color:"var(--danger)"}}>{fmt(uscite)}</strong></span>
              </div>
              <span style={{fontWeight:600,fontSize:"var(--fs-sm)",color:entrateInc-uscite>=0?"#185FA5":"var(--danger)"}}>
                Saldo: {fmt(entrateInc-uscite)}
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── FATTURE ── */}
      {tab==="invoices" && (
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 110px 90px 90px 90px 60px",padding:"8px 14px",background:"var(--surface2)",borderBottom:"1.5px solid var(--border)",fontSize:"var(--fs-xs)",fontWeight:600,color:"var(--text3)",letterSpacing:".04em",textTransform:"uppercase",gap:8}}>
            <span>Cliente / Descrizione</span>
            <span>Scadenza</span>
            <span style={{textAlign:"right"}}>Importo</span>
            <span style={{textAlign:"right"}}>IVA</span>
            <span style={{textAlign:"center"}}>Stato</span>
            <span/>
          </div>
          {invoices.length===0
            ? <div className="empty-state" style={{padding:40}}><Icon name="receipt" size={32}/><p style={{marginTop:10}}>Nessuna fattura ancora</p></div>
            : invoices.sort((a,b)=>b.dueDate?.localeCompare(a.dueDate)).map(i=>{
              const ic=INV_COLORS[i.state]||INV_COLORS["Bozza"];
              return(
                <div key={i.id} style={{display:"grid",gridTemplateColumns:"1fr 110px 90px 90px 90px 60px",padding:"10px 14px",borderBottom:"1px solid var(--border)",alignItems:"center",gap:8}}>
                  <div style={{minWidth:0}}>
                    <div style={{fontSize:"var(--fs-sm)",fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{i.description||"—"}</div>
                    {i.clientId&&<div style={{fontSize:"var(--fs-xs)",color:clientColor(i.clientId),fontWeight:500}}>{clientName(i.clientId)}</div>}
                  </div>
                  <span style={{fontSize:"var(--fs-xs)",color:i.state==="Scaduta"?"var(--danger)":"var(--text2)"}}>{i.dueDate||"—"}</span>
                  <span style={{textAlign:"right",fontWeight:600,fontSize:"var(--fs-sm)"}}>{fmt(i.amount)}</span>
                  <span style={{textAlign:"right",fontSize:"var(--fs-xs)",color:"var(--text3)"}}>{i.vat?fmt(parseFloat(i.amount||0)*parseFloat(i.vat||22)/100):"—"}</span>
                  <div style={{display:"flex",justifyContent:"center"}}>
                    <select value={i.state} onChange={async e=>{await saveFinanceDoc({...i,state:e.target.value});}}
                      style={{fontSize:"var(--fs-xs)",fontWeight:600,padding:"2px 6px",borderRadius:99,border:`1.5px solid ${ic.bg}`,background:ic.bg,color:ic.text,fontFamily:"var(--font)",cursor:"pointer",outline:"none"}}>
                      {INVOICE_STATES.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div style={{display:"flex",gap:5,justifyContent:"flex-end"}}>
                    <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>{setEditItem(i);setShowForm(true);}}><Icon name="edit" size={12}/></button>
                    <button className="btn btn-danger btn-icon btn-sm" onClick={()=>deleteFinanceDoc(i.id)}><Icon name="trash" size={12}/></button>
                  </div>
                </div>
              );
            })
          }
        </div>
      )}

      {/* ── CANONI ── */}
      {tab==="canoni" && (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}>
          {canoni.length===0&&<div className="empty-state card" style={{padding:40,gridColumn:"1/-1"}}><Icon name="repeat" size={32}/><p style={{marginTop:10}}>Nessun canone ricorrente</p></div>}
          {canoni.map(c=>(
            <div key={c.id} className="card" style={{overflow:"hidden"}}>
              <div style={{height:4,background:clientColor(c.clientId)}}/>
              <div style={{padding:16}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                  <div>
                    <div style={{fontWeight:700,fontSize:"var(--fs-lg)",color:clientColor(c.clientId)}}>{clientName(c.clientId)}</div>
                    {c.description&&<div style={{fontSize:"var(--fs-xs)",color:"var(--text3)",marginTop:2}}>{c.description}</div>}
                  </div>
                  <div style={{display:"flex",gap:5}}>
                    <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>{setEditItem(c);setShowForm(true);}}><Icon name="edit" size={12}/></button>
                    <button className="btn btn-danger btn-icon btn-sm" onClick={()=>deleteFinanceDoc(c.id)}><Icon name="trash" size={12}/></button>
                  </div>
                </div>
                <div style={{fontSize:"var(--fs-xl)",fontWeight:700,color:"var(--accent)",marginBottom:6}}>{fmt(c.amount)} <span style={{fontSize:"var(--fs-xs)",color:"var(--text3)",fontWeight:400}}>/mese</span></div>
                <div style={{fontSize:"var(--fs-xs)",color:"var(--text3)"}}>
                  Pagamento: {c.payDay==="fine mese"?"Fine mese":c.payDay?`Giorno ${c.payDay}`:"—"}
                </div>
              </div>
            </div>
          ))}
          <div className="card" style={{border:"1.5px dashed var(--border)",background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",minHeight:120,cursor:"pointer",borderRadius:"var(--radius)"}}
            onClick={()=>{setEditItem(null);setShowForm(true);}}>
            <div style={{textAlign:"center",color:"var(--text3)"}}>
              <Icon name="plus" size={20} color="var(--text3)"/>
              <div style={{fontSize:"var(--fs-xs)",marginTop:6}}>Nuovo canone</div>
            </div>
          </div>
        </div>
      )}

      {/* ── FORM MODAL ── */}
      {showForm && (
        <FinanceForm
          type={tab==="transactions"?"transaction":tab==="invoices"?"invoice":"canone"}
          item={editItem}
          clients={clients}
          finMemDoc={finMemDoc}
          addFinMemory={addFinMemory}
          categoriesIn={CATEGORIES_IN}
          categoriesOut={CATEGORIES_OUT}
          onSave={async doc => {
            const id = doc.id || genId();
            await saveFinanceDoc({...doc, id, type: tab==="transactions"?"transaction":tab==="invoices"?"invoice":"canone"});
            if (doc.description) addFinMemory("descriptions", doc.description);
            if (doc.category)    addFinMemory("categories",   doc.category);
            setShowForm(false); setEditItem(null);
          }}
          onClose={() => { setShowForm(false); setEditItem(null); }}
        />
      )}
    </div>
  );
}

/* ─── FINANCE FORM MODAL ─────────────────────────────────────────────────── */
function FinanceForm({ type, item, clients, finMemDoc, addFinMemory, categoriesIn, categoriesOut, onSave, onClose }) {
  const isEdit = !!item;
  const [form, setForm] = useState(item || {
    direction: "in", amount:"", description:"", category:"", date:today(),
    clientId:"", dueDate:"", vat:"22", state:"Bozza", payDay:"", payMethod:"bonifico", collectStatus:"incassato"
  });
  const [showDescSug, setShowDescSug] = useState(false);
  const [showCatSug,  setShowCatSug]  = useState(false);

  function upd(k,v) { setForm(f=>({...f,[k]:v})); }

  const descSugs = (finMemDoc?.descriptions||[]).filter(s=>s!==form.description&&(!form.description||s.toLowerCase().includes(form.description.toLowerCase()))).slice(0,6);
  const catSugs  = (finMemDoc?.categories||[]).filter(s=>s!==form.category).slice(0,6);
  const cats     = form.direction==="in" ? categoriesIn : categoriesOut;

  const titles = { transaction:"Transazione", invoice:"Fattura", canone:"Canone Ricorrente" };

  return (
    <div className="modal-overlay" {...overlayClose(onClose)}>
      <div className="modal" style={{maxWidth:520}}>
        <div style={{padding:"16px 20px",borderBottom:"1.5px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontWeight:700,fontSize:"var(--fs)"}}>{isEdit?"Modifica":"Nuova"} {titles[type]}</div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><Icon name="x" size={14}/></button>
        </div>
        <div style={{padding:20,display:"flex",flexDirection:"column",gap:14}}>

          {/* Tipo entrata/uscita — solo per transazioni */}
          {type==="transaction" && (
            <div className="field">
              <label className="label">Tipo</label>
              <div style={{display:"flex",gap:8}}>
                {[{v:"in",label:"Entrata",color:"var(--accent)"},{v:"out",label:"Uscita",color:"var(--danger)"}].map(opt=>(
                  <button key={opt.v} onClick={()=>upd("direction",opt.v)}
                    style={{flex:1,padding:"8px",borderRadius:"var(--radius2)",border:`1.5px solid ${form.direction===opt.v?opt.color:"var(--border)"}`,
                      background:form.direction===opt.v?opt.color+"15":"transparent",color:form.direction===opt.v?opt.color:"var(--text2)",
                      cursor:"pointer",fontWeight:600,fontSize:"var(--fs-sm)",fontFamily:"var(--font)",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                    <Icon name={opt.v==="in"?"arrowUp":"arrowDown"} size={14} color={form.direction===opt.v?opt.color:"var(--text2)"}/>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stato incasso — solo transazioni */}
          {type==="transaction" && (
            <div className="field">
              <label className="label">Stato incasso</label>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>upd("collectStatus","incassato")}
                  style={{flex:1,padding:"8px",borderRadius:"var(--radius2)",border:`1.5px solid ${form.collectStatus==="incassato"?"#22c55e":"var(--border)"}`,
                    background:form.collectStatus==="incassato"?"var(--accentbg)":"transparent",
                    color:form.collectStatus==="incassato"?"#166534":"var(--text2)",
                    cursor:"pointer",fontWeight:600,fontSize:"var(--fs-sm)",fontFamily:"var(--font)",
                    display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Incassato
                </button>
                <button onClick={()=>upd("collectStatus","da_incassare")}
                  style={{flex:1,padding:"8px",borderRadius:"var(--radius2)",border:`1.5px solid ${form.collectStatus==="da_incassare"?"#f59e0b":"var(--border)"}`,
                    background:form.collectStatus==="da_incassare"?"#fffbeb":"transparent",
                    color:form.collectStatus==="da_incassare"?"#92400e":"var(--text2)",
                    cursor:"pointer",fontWeight:600,fontSize:"var(--fs-sm)",fontFamily:"var(--font)",
                    display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Da incassare
                </button>
              </div>
            </div>
          )}

          {/* Cliente */}
          <div className="field">
            <label className="label">Cliente</label>
            <select className="input" value={form.clientId} onChange={e=>upd("clientId",e.target.value)}>
              <option value="">Nessun cliente specifico</option>
              {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          {/* Descrizione con memory */}
          <div className="field">
            <label className="label">Descrizione</label>
            <div style={{position:"relative"}}>
              <input className="input" value={form.description} placeholder="es. Canone mensile maggio"
                onChange={e=>upd("description",e.target.value)}
                onFocus={()=>setShowDescSug(true)}
                onBlur={()=>setTimeout(()=>setShowDescSug(false),160)}/>
              {showDescSug && descSugs.length>0 && (
                <div style={{position:"absolute",top:"100%",left:0,right:0,zIndex:200,background:"var(--surface)",border:"1.5px solid var(--border)",borderRadius:10,boxShadow:"var(--shadow2)",overflow:"hidden",marginTop:4}}>
                  {descSugs.map((s,i)=>(
                    <div key={i} onMouseDown={()=>upd("description",s)}
                      style={{padding:"7px 12px",fontSize:"var(--fs-xs)",color:"var(--text2)",cursor:"pointer",borderBottom:i<descSugs.length-1?"1px solid var(--border)":"none"}}
                      onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Importo + Data / Scadenza */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:12}}>
            <div className="field">
              <label className="label">Importo (€)</label>
              <input className="input" type="number" min="0" step="0.01" value={form.amount}
                onChange={e=>upd("amount",e.target.value)} placeholder="0,00"/>
            </div>
            {type==="transaction" && (
              <div className="field">
                <label className="label">Data</label>
                <input className="input" type="date" value={form.date} onChange={e=>upd("date",e.target.value)}/>
              </div>
            )}
            {type==="invoice" && (
              <div className="field">
                <label className="label">Scadenza</label>
                <input className="input" type="date" value={form.dueDate} onChange={e=>upd("dueDate",e.target.value)}/>
              </div>
            )}
            {type==="canone" && (
              <div className="field">
                <label className="label">Giorno pagamento</label>
                <select className="input" value={form.payDay} onChange={e=>upd("payDay",e.target.value)}>
                  <option value="">Seleziona</option>
                  <option value="fine mese">Fine mese</option>
                  {Array.from({length:28},(_,i)=><option key={i+1} value={String(i+1)}>Giorno {i+1}</option>)}
                </select>
              </div>
            )}
          </div>

          {/* Fattura — dentro la transazione (solo entrate) */}
          {type==="transaction" && form.direction==="in" && (
            <div className="field">
              <label className="label">Fattura (facoltativo)</label>
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:12}}>
                <input className="input" value={form.invoiceNumber||""} placeholder="N° fattura, es. 12/2026"
                  onChange={e=>upd("invoiceNumber",e.target.value)}/>
                <input className="input" type="date" value={form.invoiceDue||""} title="Scadenza fattura"
                  onChange={e=>upd("invoiceDue",e.target.value)}/>
              </div>
              <div style={{fontSize:"var(--fs-xs)",color:"var(--text3)",marginTop:5}}>Il secondo campo è la data di scadenza della fattura.</div>
            </div>
          )}

          {/* Categoria — solo transazioni */}
          {type==="transaction" && (
            <div className="field">
              <label className="label">Categoria</label>
              <div style={{position:"relative"}}>
                <input className="input" value={form.category} placeholder="es. Strumenti lavoro"
                  onChange={e=>upd("category",e.target.value)}
                  onFocus={()=>setShowCatSug(true)}
                  onBlur={()=>setTimeout(()=>setShowCatSug(false),160)}/>
                {showCatSug && (
                  <div style={{position:"absolute",top:"100%",left:0,right:0,zIndex:200,background:"var(--surface)",border:"1.5px solid var(--border)",borderRadius:10,boxShadow:"var(--shadow2)",overflow:"hidden",marginTop:4}}>
                    {[...new Set([...cats,...catSugs])].slice(0,8).map((s,i,arr)=>(
                      <div key={i} onMouseDown={()=>upd("category",s)}
                        style={{padding:"7px 12px",fontSize:"var(--fs-xs)",color:"var(--text2)",cursor:"pointer",borderBottom:i<arr.length-1?"1px solid var(--border)":"none"}}
                        onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Metodo pagamento — transazioni e fatture */}
          {(type==="transaction" || type==="invoice") && (
            <div className="field">
              <label className="label">Metodo di pagamento</label>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {[
                  {id:"bonifico",  label:"Bonifico",  icon:"arrowRight"},
                  {id:"contanti",  label:"Contanti",  icon:"tag"},
                  {id:"carta",     label:"Carta",     icon:"fileText"},
                  {id:"assegno",   label:"Assegno",   icon:"pen"},
                  {id:"altro",     label:"Altro",     icon:"sliders"},
                ].map(m=>(
                  <button key={m.id} type="button"
                    onClick={()=>upd("payMethod",m.id)}
                    style={{display:"flex",alignItems:"center",gap:6,padding:"7px 13px",
                      borderRadius:8,border:"1.5px solid",cursor:"pointer",transition:"var(--transition)",
                      fontSize:"var(--fs-sm)",fontWeight:500,fontFamily:"var(--font)",
                      background:form.payMethod===m.id?"var(--accentbg)":"var(--surface2)",
                      borderColor:form.payMethod===m.id?"var(--accent)":"var(--border)",
                      color:form.payMethod===m.id?"var(--accent)":"var(--text2)"}}>
                    <Icon name={m.icon} size={13} color={form.payMethod===m.id?"var(--accent)":"var(--text3)"}/>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* IVA — solo fatture */}
          {type==="invoice" && (
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:12}}>
              <div className="field">
                <label className="label">IVA %</label>
                <select className="input" value={form.vat} onChange={e=>upd("vat",e.target.value)}>
                  <option value="">Esente / Non applicabile</option>
                  <option value="4">4% (beni prima necessità)</option>
                  <option value="10">10% (ridotta)</option>
                  <option value="22">22% (ordinaria)</option>
                </select>
              </div>
              <div className="field">
                <label className="label">Stato</label>
                <select className="input" value={form.state} onChange={e=>upd("state",e.target.value)}>
                  {["Bozza","Inviata","Pagata","Scaduta"].map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          )}

          <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:4}}>
            <button className="btn btn-ghost" onClick={onClose}>Annulla</button>
            <button className="btn btn-primary" onClick={()=>onSave(form)} disabled={!form.amount}>
              <Icon name="check" size={14}/> Salva
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
