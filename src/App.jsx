// APP VERSION 3.0 — rebuilt with ornament ayah numbers, tajweed, focus mode, auto-bookmark, offline PWA
import { useState, useEffect, useRef, useCallback } from "react";

// ─── Themes ────────────────────────────────────────────────────────────────────
const THEMES = [
  { id:"blue",   label:"أزرق",    accent:"#0c84e4", dark:"#1F305E", light:"#b2dbfb", accent2:"#0a6bbf" },
  { id:"green",  label:"أخضر",    accent:"#16a34a", dark:"#14532d", light:"#bbf7d0", accent2:"#15803d" },
  { id:"purple", label:"بنفسجي",  accent:"#7c3aed", dark:"#3b0764", light:"#ddd6fe", accent2:"#6d28d9" },
  { id:"teal",   label:"زيتي",    accent:"#0d9488", dark:"#134e4a", light:"#99f6e4", accent2:"#0f766e" },
  { id:"rose",   label:"وردي",    accent:"#e11d48", dark:"#881337", light:"#fecdd3", accent2:"#be123c" },
  { id:"amber",  label:"ذهبي",    accent:"#d97706", dark:"#78350f", light:"#fde68a", accent2:"#b45309" },
  { id:"maroon", label:"بُني داكن",accent:"#9b2335", dark:"#5a0e1a", light:"#ffd6db", accent2:"#7a1c28" },
  { id:"slate",  label:"رمادي أنيق",accent:"#475569",dark:"#1e293b", light:"#cbd5e1", accent2:"#334155" },
];


// ─── CSS ───────────────────────────────────────────────────────────────────────
function buildStyles(theme, dark) {
  return `
  @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Aref+Ruqaa:wght@400;700&family=Tajawal:wght@300;400;500;700&display=swap');
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  :root {
    --ac:${theme.accent}; --ac2:${theme.accent2}; --dk:${theme.dark}; --lt:${theme.light};
    --bg:${dark?"#0f1117":"#f0f4f8"}; --card:${dark?"#1a1d27":"#fff"};
    --item:${dark?"#252836":"#f4f4f4"}; --item2:${dark?"#1e2130":"#eee"};
    --tx:${dark?"#e8eaf0":"#111"}; --txm:${dark?"rgba(220,225,240,.65)":"rgba(0,0,0,.55)"};
    --bdr:${dark?"#3a3f52":"#ddd"}; --ovl:${dark?"rgba(0,0,0,.65)":"rgba(255,255,255,.65)"};
    --scr:${dark?"#3a4a6b":theme.light}; --ibg:${dark?"#252836":theme.light};
    --iclr:${dark?"#c8cde0":"rgba(0,0,0,.6)"}; --navi:${dark?"#252836":theme.dark};
    --hbg:${dark?"#252836":"#f1f1f1"}; --zbg:${dark?"#252836":"#f4f4f4"};
    --tfbg:${dark?"#0d1020":theme.dark}; --rbg:${dark?"#1e2130":theme.light};
    --jnbg:${dark?"#252836":"#f4f4f4"}; --jnc:${dark?theme.light:theme.accent};
    --bkbg:${dark?"#2a1f0a":"#fffbeb"}; --bkbd:${dark?"#78350f":"#fcd34d"};
    --t-xs:clamp(10px,2.8vw,12px); --t-sm:clamp(12px,3.2vw,14px);
    --t-md:clamp(13px,3.6vw,16px); --t-lg:clamp(14px,4vw,18px); --t-xl:clamp(15px,4.5vw,20px);
  }
  ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-thumb{background:var(--scr);border-radius:3px}
  html{-webkit-text-size-adjust:100%;text-size-adjust:100%;font-size:14px}
  body{font-family:'Tajawal','Segoe UI',Tahoma,sans-serif;direction:rtl;background:var(--bg);color:var(--tx);transition:background .3s,color .3s;line-height:1.7;overflow-x:clip}
  a{text-decoration:none} button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;cursor:pointer} input{-webkit-tap-highlight-color:transparent}

  /* ══ HEADER ══ */
  .app-header{background:var(--ac);border-bottom:2px solid rgba(255,255,255,.25);position:sticky;top:0;z-index:999;transition:opacity .4s}
  body.focus-mode-open .app-header{display:none}
  .header-inner{max-width:1170px;margin:0 auto;padding:0 12px;display:flex;justify-content:space-between;align-items:center;height:50px;gap:6px}
  .logo{color:var(--lt);font-size:var(--t-md);font-weight:700;font-family:'Aref Ruqaa',serif;word-spacing:3px;white-space:nowrap;flex-shrink:0;cursor:pointer}
  .logo:hover{color:#fff}
  .header-right{display:flex;align-items:center;gap:5px;flex:1;justify-content:flex-end;position:relative}
  .hdr-btn{background:rgba(255,255,255,.15);border:none;border-radius:14px;padding:4px 8px;display:flex;align-items:center;gap:3px;color:#fff;font-size:11px;font-family:'Tajawal',sans-serif;transition:.2s;flex-shrink:0;white-space:nowrap;min-height:32px}
  .hdr-btn:hover{background:rgba(255,255,255,.28)} .hdr-btn .ico{font-size:14px;line-height:1}
  .hdr-btn .lbl{display:none;font-size:11px} @media(min-width:420px){.hdr-btn .lbl{display:inline}}
  .toggler{display:none;flex-direction:column;gap:4px;background:none;border:none;padding:4px;flex-shrink:0}
  .toggler span{display:block;width:20px;height:2px;background:#fff;border-radius:2px}
  @media(max-width:992px){.toggler{display:flex}}
  nav ul{list-style:none;display:flex;flex-wrap:nowrap}
  nav ul li button{display:block;padding:5px 7px;color:var(--lt);font-size:11px;font-weight:500;background:none;border:none;font-family:'Tajawal',sans-serif;white-space:nowrap;min-height:44px;transition:.2s}
  nav ul li button:hover,nav ul li button.active{color:#fff}
  @media(max-width:992px){
    nav{position:absolute;top:50px;right:0;width:100%;z-index:1000}
    nav.closed ul{display:none}
    nav.open ul{display:flex;flex-direction:column;background:var(--ac);padding:5px}
    nav.open ul li{background:var(--navi);margin-bottom:3px;border-radius:4px}
    nav.open ul li button{color:#fff;font-size:var(--t-md);min-height:44px;width:100%;text-align:right;padding:10px 14px}
  }

  /* ══ FOCUS MODE ══ */
  .focus-overlay{position:fixed;inset:0;background:${dark?"#0c0e14":"#faf8f0"};z-index:1500;display:flex;flex-direction:column}
  .focus-topbar{
    position:relative;
    background:${dark?"rgba(12,14,20,.98)":"rgba(250,248,240,.98)"};
    border-bottom:2px solid var(--ac);
    padding:8px 14px;
    display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
    box-shadow:0 2px 12px rgba(0,0,0,.18);
    flex-shrink:0;
  }
  .focus-title{font-family:'Amiri',serif;font-size:var(--t-lg);color:var(--ac);font-weight:700;flex-shrink:0}
  .focus-controls{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
  .focus-btn{
    background:${dark?"rgba(255,255,255,.1)":"rgba(0,0,0,.07)"};
    color:var(--tx);border:1.5px solid ${dark?"rgba(255,255,255,.2)":"rgba(0,0,0,.15)"};
    border-radius:7px;padding:5px 10px;font-size:var(--t-xs);
    font-family:'Tajawal',sans-serif;transition:.2s;min-height:32px;white-space:nowrap;
  }
  .focus-btn:hover,.focus-btn.active{background:var(--ac);color:#fff;border-color:var(--ac)}
  .focus-exit{background:#e11d48;color:#fff;border:none;border-radius:7px;padding:5px 14px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:32px;white-space:nowrap}
  .focus-exit:hover{background:#be123c}
  .focus-scroll{flex:1;overflow-y:auto;}
  .focus-content{max-width:800px;margin:0 auto;padding:20px 18px 120px;width:100%}
  .focus-content .qr-text{line-height:3.4} /* font-size set by inline style from fs state */
  .focus-progress{
    position:relative;
    background:${dark?"rgba(12,14,20,.95)":"rgba(250,248,240,.95)"};
    border-top:1px solid var(--bdr);
    padding:7px 16px;display:flex;align-items:center;gap:10px;
    flex-shrink:0;
  }
  .focus-progress-bar{flex:1;height:5px;background:var(--bdr);border-radius:3px;overflow:hidden}
  .focus-progress-fill{height:100%;background:var(--ac);border-radius:3px;transition:width .4s}
  .focus-progress-lbl{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif;white-space:nowrap}
  .focus-auto-bk-toast{position:fixed;bottom:54px;right:14px;background:var(--ac);color:#fff;border-radius:10px;padding:8px 14px;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;z-index:3000;box-shadow:0 4px 16px rgba(0,0,0,.35);animation:toastIn .3s ease;display:flex;align-items:center;gap:6px}
  @keyframes toastIn{from{transform:translateY(10px);opacity:0}to{transform:translateY(0);opacity:1}}
  @keyframes slideDown{from{transform:translateX(-50%) translateY(-20px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}
  /* Resume bookmark banner shown when returning to a surah/page */
  .resume-bk-banner{background:linear-gradient(135deg,var(--ac),var(--ac2));color:#fff;border-radius:10px;padding:11px 14px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
  .resume-bk-banner p{font-size:var(--t-sm);font-family:'Tajawal',sans-serif;opacity:.95}
  .resume-bk-btn{background:rgba(255,255,255,.2);color:#fff;border:1.5px solid rgba(255,255,255,.5);border-radius:7px;padding:5px 13px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;font-weight:700;transition:.2s;min-height:32px;white-space:nowrap;cursor:pointer}
  .resume-bk-btn:hover{background:rgba(255,255,255,.35)}

  /* ══ THEME PANEL ══ */
  .theme-panel{position:absolute;top:48px;left:0;background:var(--card);border-radius:10px;padding:12px 14px;box-shadow:0 8px 32px rgba(0,0,0,.25);z-index:1100;width:220px;border:1px solid var(--bdr)}
  @media(max-width:420px){.theme-panel{left:auto;right:0;width:calc(100vw - 20px);max-width:260px}}
  .theme-panel h3{font-size:12px;color:var(--txm);margin-bottom:10px;font-family:'Tajawal',sans-serif}
  .theme-swatches{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
  .swatch{width:30px;height:30px;border-radius:50%;border:3px solid transparent;transition:.2s;display:flex;align-items:center;justify-content:center}
  .swatch.active{border-color:var(--tx);transform:scale(1.12)} .swatch-check{color:#fff;font-size:13px;font-weight:700}
  .theme-labels{display:flex;flex-wrap:wrap;gap:4px}
  .tlbl{padding:3px 8px;border-radius:5px;font-size:11px;cursor:pointer;font-family:'Tajawal',sans-serif;transition:.2s}

  /* ══ LANDING + CARD ══ */
  .landing{min-height:calc(100vh - 50px);background-image:url('/Images/bg1.png');background-size:cover;background-position:center;display:flex;justify-content:center;align-items:flex-start;padding:12px 14px 28px;position:relative}
  .landing::before{content:'';position:absolute;inset:0;background:var(--ovl);z-index:0;transition:background .3s}
  .main-card{max-width:1170px;width:100%;background:var(--card);border-radius:10px;padding:14px 18px;box-shadow:0 4px 24px rgba(0,0,0,.18);position:relative;z-index:1;transition:background .3s;overflow:visible;min-width:0;box-sizing:border-box}
  @media(min-width:600px){.main-card{padding:22px 28px}}

  /* ══ SECTION HEADING ══ */
  .sec-heading{position:relative;margin-bottom:14px;text-align:center}
  .sec-heading::before{content:'';position:absolute;top:50%;left:0;width:100%;height:3px;background:var(--ac);z-index:0}
  .sec-heading h2{position:relative;z-index:1;display:inline-block;background:var(--ac);color:#fff;padding:7px 18px;border-radius:8px;font-family:'Amiri','Aref Ruqaa',serif;font-size:clamp(15px,5vw,22px);font-weight:700;word-spacing:4px;letter-spacing:.5px}

  /* ══ BOOKMARK ══ */
  .bk-banner{background:var(--bkbg);border:2px solid var(--bkbd);border-radius:8px;padding:9px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px}
  .bk-info{display:flex;align-items:center;gap:7px;font-size:var(--t-sm);color:var(--tx)} .bk-ico{font-size:16px} .bk-info strong{color:var(--ac)}
  .bk-btns{display:flex;gap:5px}
  .bk-goto{background:var(--ac);color:#fff;border:none;border-radius:6px;padding:5px 11px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:34px}
  .bk-goto:hover{background:var(--ac2)}
  .bk-clr{background:transparent;color:var(--txm);border:1px solid var(--bdr);border-radius:6px;padding:5px 9px;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;transition:.2s;min-height:34px}
  .bk-clr:hover{border-color:var(--ac);color:var(--ac)}
  .save-bk{display:inline-flex;align-items:center;gap:5px;background:var(--bkbg);border:1.5px solid var(--bkbd);color:var(--tx);border-radius:7px;padding:5px 10px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:34px}
  .save-bk:hover{background:var(--bkbd)} .save-bk.saved{background:var(--ac);color:#fff;border-color:var(--ac)}

  /* ══ NAV BAR ══ */
  .nav-bar{display:flex;align-items:center;gap:6px;margin-bottom:12px}
  .nav-bar .c-lbl{flex:1;text-align:center;font-family:'Aref Ruqaa',serif;font-size:var(--t-sm);color:var(--ac);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
  .nav-btn{display:flex;align-items:center;gap:3px;background:var(--ac);color:#fff;border:none;border-radius:7px;padding:6px 9px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;white-space:nowrap;flex-shrink:0;min-height:36px;transition:.2s}
  .nav-btn:hover{background:var(--ac2)} .nav-btn:disabled{opacity:.35;cursor:not-allowed}
  .back-btn{background:var(--item);color:var(--tx);border:none;border-radius:7px;padding:6px 12px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;display:inline-block;transition:.2s;min-height:34px}
  .back-btn:hover{background:var(--ac);color:#fff}
  .action-row{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;align-items:center}

  /* ══ FONT SIZE BAR ══ */
  .fs-bar{display:flex;align-items:center;gap:8px;margin-bottom:10px;background:var(--item);border-radius:7px;padding:6px 11px;flex-wrap:wrap}
  .fs-bar span{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif;white-space:nowrap}
  .fs-btn{background:var(--ac);color:#fff;border:none;border-radius:5px;width:28px;height:28px;font-size:15px;display:flex;align-items:center;justify-content:center;transition:.2s}
  .fs-btn:hover{background:var(--ac2)} .fs-val{font-size:var(--t-xs);color:var(--ac);font-weight:700;min-width:28px;text-align:center;font-family:'Tajawal',sans-serif}

  /* ══ QURAN TEXT ══ */
  .qr-text{direction:rtl;text-align:justify;text-align-last:right;word-break:break-word;overflow-wrap:break-word;white-space:normal;line-height:2.8;color:var(--tx);padding:6px 0;font-family:'Amiri','Aref Ruqaa','Traditional Arabic',serif;font-size:var(--t-lg)}

  /* ── Ayah end-of-verse ornament ۝ (U+06DD) ── */
  /* ── Ayah end-of-verse ornament ۝  — number perfectly centred ── */
  .ayah-num{
    display:inline-flex; align-items:center; justify-content:center;
    position:relative; vertical-align:middle;
    width:1.85em; height:1.85em;
    margin:0 5px 0 2px;
    cursor:default; user-select:none; flex-shrink:0;
  }
  /* SVG circle as the frame — always perfectly round and centred */
  .ayah-num svg{ position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
  .ayah-num span{
    position:relative; z-index:1;
    font-size:.58em; font-weight:700;
    color:${theme.accent};
    font-family:'Amiri',serif;
    line-height:1; letter-spacing:0;
  }

  /* ── Tajweed colour scheme (standard printed-Quran colours) ── */
  .tj-ghunnah{ color:#16a34a }   /* green   — nasal غنة               */
  .tj-qalqala{ color:#2563eb }   /* blue    — echoing قلقلة            */
  .tj-madd   { color:#7c3aed }   /* violet  — elongation مد            */
  .tj-ra     { color:#d97706 }   /* amber   — ra rules الراء           */
  .tj-lam    { color:#dc2626 }   /* red     — heavy lam اللام          */
  .tj-ikhfa  { color:#0d9488 }   /* teal    — hidden إخفاء             */
  .tj-idgham { color:#9333ea }   /* purple  — merging إدغام            */
  .tj-iqlab  { color:#db2777 }   /* pink    — conversion إقلاب         */

  .tj-legend{display:flex;flex-wrap:wrap;gap:5px;padding:8px 10px;background:var(--item);border-radius:7px;margin-bottom:10px}
  .tj-legend-item{display:flex;align-items:center;gap:4px;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;color:var(--tx);white-space:nowrap}
  .tj-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}

  /* ── Ayah unit (clickable wrapper) ── */
  .ayah-unit{display:inline;cursor:pointer;transition:background .15s;border-radius:3px;padding:0 1px}
  .ayah-unit:hover{background:${dark?"rgba(255,255,255,.11)":"rgba(0,0,0,.06)"}}
  .ayah-unit.focus-active{background:${dark?"rgba(255,200,50,.18)":"rgba(255,200,50,.28)"};border-radius:4px}

  /* ══ QURAN PAGE BG ══ */
  .qr-page-bg{background-image:url('https://www.mp3quran.net/img/quran_bg.jpg');background-size:cover;background-position:center;border-radius:8px;padding:20px;position:relative}
  .qr-page-bg::before{content:'';position:absolute;inset:0;background:${dark?"rgba(10,10,20,.82)":"rgba(255,252,240,.88)"};border-radius:8px;z-index:0}
  .qr-page-bg .qr-text{position:relative;z-index:1}

  /* ══ AYAH ACTION POPUP (tafsir / listen / translation) ══ */
  .tafsir-popup-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2000;display:flex;align-items:flex-end;justify-content:center;animation:fadeIn .2s ease}
  @media(min-width:600px){.tafsir-popup-overlay{align-items:center;padding:20px}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  .tafsir-popup{background:var(--card);border-radius:20px 20px 0 0;width:100%;max-width:700px;max-height:88vh;overflow:hidden;display:flex;flex-direction:column;animation:slideUp2 .3s ease}
  @media(min-width:600px){.tafsir-popup{border-radius:16px;max-height:78vh}}
  @keyframes slideUp2{from{transform:translateY(40px);opacity:0}to{transform:translateY(0);opacity:1}}
  .tp-header{background:var(--ac);color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;flex-shrink:0;gap:10px}
  .tp-header h3{font-family:'Amiri',serif;font-size:var(--t-lg);font-weight:700;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tp-close{background:rgba(255,255,255,.2);border:none;color:#fff;border-radius:50%;width:32px;height:32px;font-size:16px;display:flex;align-items:center;justify-content:center;transition:.2s;flex-shrink:0}
  .tp-close:hover{background:rgba(255,255,255,.35)}
  .tp-tabs{display:flex;border-bottom:1px solid var(--bdr);flex-shrink:0;background:var(--item)}
  .tp-tab{flex:1;padding:9px 4px;border:none;background:transparent;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;color:var(--txm);transition:.2s;cursor:pointer;border-bottom:2px solid transparent;min-height:38px}
  .tp-tab.active{color:var(--ac);border-bottom-color:var(--ac);background:var(--card);font-weight:700}
  .tp-tab:hover{color:var(--ac)}
  .tp-ayah{background:${dark?"#252836":"#f8f6f0"};padding:14px 18px;direction:rtl;font-family:'Amiri',serif;font-size:var(--t-lg);line-height:2.4;color:var(--tx);border-bottom:1px solid var(--bdr);flex-shrink:0}
  .tp-body{padding:14px 18px;overflow-y:auto;flex:1;direction:rtl;font-family:'Tajawal',sans-serif;font-size:var(--t-sm);line-height:2;color:var(--tx)}
  .tp-body strong{color:var(--ac);display:block;margin-bottom:8px;font-family:'Amiri',serif;font-size:var(--t-md)}
  .tp-translation{padding:4px 0 10px;border-top:1px solid var(--bdr);margin-top:10px;color:var(--txm);font-family:'Tajawal',sans-serif;font-size:var(--t-sm);line-height:1.9;direction:ltr;text-align:left}
  .tp-translation strong{color:var(--ac);display:block;margin-bottom:4px;direction:rtl;text-align:right;font-family:'Amiri',serif;font-size:var(--t-md)}
  .tp-audio-wrap{padding:10px 0}
  .tp-audio-wrap audio{width:100%;border-radius:8px;margin-top:8px}
  .tp-audio-wrap p{font-size:var(--t-sm);color:var(--txm);font-family:'Tajawal',sans-serif;margin-bottom:8px}
  .tp-reciter-list{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px}
  .tp-reciter-btn{background:var(--item);border:1.5px solid var(--bdr);border-radius:8px;padding:7px 8px;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;color:var(--tx);transition:.2s;text-align:center;cursor:pointer}
  .tp-reciter-btn:hover,.tp-reciter-btn.active{background:var(--ac);color:#fff;border-color:var(--ac)}

  /* ══ TRANSLATION TOGGLE (inline below ayah) ══ */
  .tr-line{direction:ltr;text-align:left;font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif;line-height:1.7;padding:2px 4px 4px;display:block}
  .tr-toggle-row{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:8px;align-items:center}
  .tr-badge{font-size:var(--t-xs);background:var(--item);border:1px solid var(--bdr);border-radius:6px;padding:3px 9px;font-family:'Tajawal',sans-serif;color:var(--tx);transition:.2s;cursor:pointer;white-space:nowrap}
  .tr-badge.active{background:var(--ac);color:#fff;border-color:var(--ac)}

  /* ══ متشابهات القرآن ══ */
  .mutashabihat-wrap{padding:4px 0}
  .ms-search{display:flex;gap:7px;margin-bottom:14px}
  .ms-search input{flex:1;border:1.5px solid var(--bdr);outline:none;padding:8px 14px;background:var(--card);border-radius:8px;font-size:var(--t-md);color:var(--tx);font-family:'Amiri',serif;direction:rtl;transition:border .2s;min-height:42px}
  .ms-search input:focus{border-color:var(--ac)}
  .ms-search button{background:var(--ac);color:#fff;border:none;border-radius:8px;padding:8px 16px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:42px;white-space:nowrap}
  .ms-search button:hover{background:var(--ac2)}
  .ms-result-group{margin-bottom:18px}
  .ms-group-title{font-family:'Amiri',serif;font-size:var(--t-md);color:var(--ac);font-weight:700;margin-bottom:8px;padding-bottom:4px;border-bottom:2px solid var(--ac)}
  .ms-card{background:var(--item);border-radius:8px;padding:11px 14px;margin-bottom:8px;direction:rtl;border-right:3px solid var(--ac);position:relative}
  .ms-card-text{font-family:'Amiri',serif;font-size:var(--t-lg);line-height:2.4;color:var(--tx);margin-bottom:4px}
  .ms-card-text .ms-highlight{background:${dark?"rgba(255,200,0,.25)":"rgba(255,200,0,.4)"};border-radius:3px;padding:0 2px}
  .ms-card-meta{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif}
  .ms-empty{text-align:center;color:var(--txm);font-size:var(--t-md);padding:28px;font-family:'Tajawal',sans-serif}
  .ms-intro{background:var(--item);border-radius:10px;padding:16px;margin-bottom:16px;text-align:center}
  .ms-intro p{font-size:var(--t-sm);color:var(--txm);font-family:'Tajawal',sans-serif;line-height:1.9}

  /* ══ PARTS GRID ══ */
  .parts-grid{display:flex;flex-wrap:wrap;gap:7px;padding-top:10px}
  .part-btn{background:var(--ac);color:#fff;border:none;border-radius:6px;font-family:'Aref Ruqaa',serif;font-size:var(--t-sm);padding:9px 5px;width:calc(33.33% - 5px);text-align:center;position:relative;min-height:42px;transition:.2s}
  @media(min-width:480px){.part-btn{width:calc(25% - 6px)}} @media(min-width:768px){.part-btn{width:calc(20% - 6px);padding:12px 8px}}
  .part-btn:hover{background:var(--ac2)}
  .bk-dot{position:absolute;top:4px;left:4px;width:8px;height:8px;background:#fbbf24;border-radius:50%;border:1.5px solid rgba(255,255,255,.8)}
  .juz-hdr{background:var(--jnbg);text-align:center;color:var(--jnc);font-weight:700;margin:14px 0 6px;padding:7px 10px;border-radius:5px;transition:.3s;font-size:clamp(14px,4.5vw,19px);display:block;font-family:'Amiri','Aref Ruqaa',serif;letter-spacing:.5px}
  .juz-hdr:hover{background:var(--ac);color:#fff}
  .surahs-list{padding-top:4px}
  .surah-row{display:flex;justify-content:space-between;align-items:center;background:var(--item);border-radius:6px;padding:9px 12px;margin-bottom:7px;box-shadow:0 0 3px rgba(0,0,0,.08);border:1px solid transparent;transition:.25s;color:var(--tx);min-height:52px;position:relative;cursor:pointer}
  .surah-row:hover{background:var(--ac);color:#fff;border-color:var(--ac)}
  .bk-flag{font-size:13px;margin-left:5px;flex-shrink:0}
  .s-side{text-align:start;font-size:var(--t-sm);font-family:'Amiri','Aref Ruqaa',serif}
  .s-side p{margin-bottom:3px} .s-side p:first-child{font-size:clamp(13px,3.8vw,16px);font-weight:700}
  .s-side p:last-child{font-size:var(--t-xs);opacity:.75;font-family:'Tajawal',sans-serif}
  .qr-heading{position:relative;text-align:center;margin:8px 0 16px}
  .qr-heading::before{content:'';position:absolute;top:50%;left:0;width:100%;height:3px;background:var(--ac);z-index:0}
  .qr-heading span{position:relative;z-index:1;display:inline-block;background:var(--ac);color:#fff;padding:5px 18px;border-radius:5px;font-weight:700;font-family:'Amiri','Aref Ruqaa',serif;font-size:clamp(16px,5vw,22px);letter-spacing:.5px}
  .pages-wrap{padding-bottom:20px}
  .pg-input-row{display:flex;gap:7px;margin-bottom:10px;flex-wrap:wrap}
  .pg-input-row input[type=number]{border:none;outline:none;padding:7px 11px;background:var(--ibg);border-radius:7px;font-size:var(--t-md);color:var(--iclr);flex:1;min-width:120px;font-family:'Tajawal',sans-serif;min-height:38px}
  .pg-input-row button{background:var(--ac);color:#fff;border:none;border-radius:7px;padding:7px 13px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:38px}
  .pg-input-row button:hover{background:var(--ac2)} .pg-name{font-size:var(--t-lg);color:var(--ac);margin-bottom:8px;font-weight:600}
  .sajda-list{padding:0 2px}
  .sajda-item{text-align:right;line-height:1.9;font-size:var(--t-sm);padding:9px 10px;background:var(--item);margin-bottom:7px;border-radius:6px;color:var(--tx);word-break:break-word}
  .aya-ctrl{background:var(--ac);padding:14px 12px;border-radius:8px;margin-bottom:14px}
  .mode-btns{display:flex;gap:7px;padding-bottom:11px}
  .mode-btns button{padding:7px 10px;border:none;outline:none;border-radius:5px;font-size:var(--t-sm);font-weight:500;flex:1;font-family:'Tajawal',sans-serif;min-height:38px;transition:.3s}
  .mode-btns button.active,.mode-btns button:hover{background:var(--lt)}
  .ayah-disp{background:#fff;border-radius:18px;padding:10px;margin-bottom:11px;line-height:1.9;text-align:center;font-size:var(--t-md);min-height:48px;direction:rtl;color:#111;word-break:break-word}
  .audio-el{width:100%;border-radius:8px;margin-bottom:11px}
  .ctrl-btns{display:flex;justify-content:center;align-items:center;gap:16px}
  .ctrl-btn{width:42px;height:42px;border:none;outline:none;border-radius:50%;display:flex;justify-content:center;align-items:center;background:rgba(255,255,255,.25);color:#fff;font-size:16px;transition:.2s}
  .ctrl-btn:hover{background:rgba(255,255,255,.4)}
  .audio-list{padding-top:12px}
  .audio-item{background:var(--lt);border-radius:5px;margin-bottom:9px;padding:8px 11px;transition:.3s;font-size:var(--t-sm);text-align:right;direction:rtl;color:#111;min-height:48px;display:flex;flex-direction:column;justify-content:center}
  .audio-item:hover,.audio-item.sel{background:var(--ac);color:#fff}
  .a-name-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;gap:5px}
  .a-badge{background:rgba(0,0,0,.1);padding:1px 6px;border-radius:7px;font-size:10px;white-space:nowrap}
  .radio-wrap{display:flex;flex-wrap:wrap}
  .qaree-list{width:50%;background:var(--ac);overflow:auto;height:42vh;direction:ltr;border-radius:8px 0 0 8px;text-align:right}
  @media(max-width:600px){.qaree-list{width:100%;height:32vh;border-radius:8px 8px 0 0}}
  .q-item{padding:9px 13px;border-bottom:1px solid rgba(255,255,255,.2);direction:rtl;min-height:42px;display:flex;align-items:center;transition:.2s}
  .q-item:hover,.q-item.sel{background:var(--lt)} .q-item p{color:#fff;font-size:var(--t-sm)} .q-item.sel p{color:rgba(0,0,0,.8)}
  .radio-panel{width:50%;background:var(--rbg);display:flex;justify-content:center;align-items:center;height:42vh;position:relative;overflow:hidden;border-radius:0 8px 8px 0}
  @media(max-width:600px){.radio-panel{width:100%;height:16vh;border-radius:0 0 8px 8px}}
  .r-pulse{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border:2px solid var(--ac);border-radius:50%;animation:pulse 3s infinite linear}
  .r-pulse:nth-child(2){animation-delay:1.5s;border-color:#fff}
  @keyframes pulse{0%{width:30px;height:30px;opacity:1}100%{width:180px;height:180px;opacity:0}}
  .r-ico{font-size:52px;color:rgba(0,0,0,.7);position:relative;z-index:2;animation:rRock 4s infinite linear}
  @media(min-width:600px){.r-ico{font-size:70px}}
  @keyframes rRock{0%{transform:rotate(0)}25%{transform:rotate(16deg)}50%{transform:rotate(0)}75%{transform:rotate(-16deg)}100%{transform:rotate(0)}}
  .radio-ctrl{padding:10px 12px} .radio-ctrl audio{width:100%}
  .live-wrap{display:flex;justify-content:center;padding:12px 0} .live-wrap video{width:100%;max-width:640px;border-radius:8px}
  .tafasir-wrap{display:flex;align-items:flex-end;gap:2%;background:var(--tfbg);padding:9px;border-radius:8px;flex-wrap:wrap}
  .tf-list{width:35%;height:42vh;overflow:auto;background:var(--card);border-radius:6px;text-align:right}
  @media(max-width:600px){.tf-list{width:100%;height:26vh}}
  .tf-list p{line-height:1.8;border-bottom:1px solid var(--ac);padding:5px 11px;font-size:var(--t-xs);color:var(--ac);transition:.2s;min-height:36px;display:flex;align-items:center}
  .tf-list p:hover{background:var(--dk);color:#fff}
  .tf-panel{width:63%} @media(max-width:600px){.tf-panel{width:100%}}
  .tf-heading{font-size:var(--t-xl);font-family:'Amiri',serif;color:#fff;text-align:center;padding:14px 0}
  .tf-panel audio{width:100%;margin-top:8px}
  .h-title{font-size:var(--t-xl);font-family:'Amiri',serif;color:var(--txm);margin-bottom:10px}
  .h-book{background:var(--ac);margin-bottom:7px;padding:9px 11px;color:#fff;font-size:var(--t-sm);font-family:'Amiri',serif;font-weight:600;border-radius:5px;text-align:right;min-height:42px;display:flex;align-items:center;transition:.3s}
  .h-book:hover{background:var(--dk)}
  .h-sec-list{text-align:left;margin-top:5px}
  .h-sec-item{font-size:var(--t-xs);background:var(--hbg);margin-bottom:5px;padding:8px 9px;display:flex;justify-content:space-between;align-items:center;direction:ltr;border-radius:4px;transition:.2s;color:var(--tx);min-height:42px;gap:6px}
  .h-sec-item:hover{color:var(--ac)}
  .h-box{border:1px solid var(--bdr);border-radius:7px;position:relative;margin-bottom:28px;padding:18px 0 0;text-align:right}
  .h-box::before{content:attr(data-num);position:absolute;top:0;left:50%;transform:translate(-50%,-50%);width:48px;height:32px;background:var(--item);color:var(--ac);display:flex;justify-content:center;align-items:center;font-size:13px;font-weight:700;border-radius:4px}
  .h-text{font-size:var(--t-sm);line-height:2;font-family:tahoma;padding:9px 13px;border-bottom:1px solid var(--bdr);color:var(--tx);word-spacing:2px;word-break:break-word}
  .h-text.nb{border-bottom:none}
  .h-grades{text-align:left;direction:ltr;padding:8px 13px;color:var(--tx)}
  .g-table{width:100%;border-collapse:collapse;line-height:1.8;font-size:var(--t-xs)}
  .g-table thead th{color:var(--ac);font-size:var(--t-sm)} .g-table tr:not(:last-child){border-bottom:1px solid var(--bdr)}
  .azkar-wrap{text-align:right}
  .az-item{font-size:var(--t-md);color:var(--tx);position:relative;padding:10px 20px 10px 9px;background:var(--item);margin-bottom:7px;border-radius:5px;min-height:46px;display:flex;align-items:center;transition:.2s}
  .az-item::before{content:'';position:absolute;right:0;top:50%;transform:translateY(-50%);border-width:8px;border-style:solid;border-color:transparent var(--ac) transparent transparent}
  .az-item:hover{background:var(--item2)}
  .az-head{position:relative;z-index:1;margin-bottom:20px;text-align:center}
  .az-head::before{content:'';position:absolute;top:50%;left:0;width:100%;height:3px;background:var(--ac);z-index:-1}
  .az-head h2{font-family:'Amiri',serif;color:#fff;background:var(--ac);display:inline-block;padding:6px 14px;border-radius:5px;font-size:var(--t-lg)}
  .zekr-box{border:1px solid var(--bdr);border-radius:5px;padding:20px 12px 12px;position:relative;margin-bottom:28px}
  .zekr-box::before{content:attr(data-num);position:absolute;top:0;left:50%;transform:translate(-50%,-50%);width:48px;height:32px;background:var(--item);color:var(--ac);font-weight:700;font-size:13px;display:flex;justify-content:center;align-items:center;border-radius:4px}
  .zekr-list{list-style:none}
  .zekr-list li{line-height:1.9;font-size:var(--t-sm);font-weight:600;color:var(--tx);margin-bottom:6px;word-break:break-word}
  .zekr-list li .lbl{background:var(--zbg);padding:1px 6px;display:inline-block;color:var(--ac);border-radius:4px;margin-left:9px;position:relative;font-size:var(--t-xs)}
  .zekr-list li .lbl::before{position:absolute;content:'';top:50%;transform:translateY(-50%);right:100%;border-width:7px;border-style:solid;border-color:transparent var(--ac) transparent transparent}
  .search-bar{display:flex;gap:7px;margin-bottom:10px}
  .search-bar input{flex:1;border:1.5px solid var(--bdr);outline:none;padding:7px 12px;background:var(--card);border-radius:7px;font-size:var(--t-md);color:var(--tx);font-family:'Tajawal',sans-serif;min-height:40px;direction:rtl;transition:border .2s}
  .search-bar input:focus{border-color:var(--ac)}
  .search-bar button{background:var(--ac);color:#fff;border:none;border-radius:7px;padding:7px 13px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:40px}
  .search-bar button:hover{background:var(--ac2)}
  .s-result{background:var(--item);border-radius:6px;padding:9px 12px;margin-bottom:7px;text-align:right;direction:rtl;font-size:var(--t-sm);color:var(--tx);line-height:1.9;border-right:3px solid var(--ac);word-break:break-word}
  .s-meta{font-size:var(--t-xs);color:var(--txm);margin-top:5px} .s-none{text-align:center;color:var(--txm);font-size:var(--t-md);padding:20px}
  .tasbih-wrap{text-align:center;padding:8px 0}
  .tasbih-phrases{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:12px}
  .t-phrase{background:var(--item);color:var(--tx);border:2px solid var(--bdr);border-radius:18px;padding:5px 11px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:34px}
  .t-phrase.active{background:var(--ac);color:#fff;border-color:var(--ac)} .t-phrase:hover{border-color:var(--ac)}
  .t-name{font-size:var(--t-lg);font-family:'Amiri',serif;color:var(--ac);margin-bottom:6px}
  .t-count{font-size:clamp(52px,15vw,88px);font-weight:700;color:var(--ac);font-family:'Tajawal',sans-serif;line-height:1;margin:8px 0}
  .t-info{font-size:var(--t-sm);color:var(--txm);margin-bottom:6px;font-family:'Tajawal',sans-serif}
  .t-bar-w{background:var(--bdr);border-radius:10px;height:7px;margin-bottom:14px;overflow:hidden;max-width:280px;margin-inline:auto}
  .t-bar{background:var(--ac);height:100%;border-radius:10px;transition:width .3s}
  .t-btn{width:clamp(90px,28vw,124px);height:clamp(90px,28vw,124px);background:var(--ac);color:#fff;border:none;border-radius:50%;font-size:clamp(32px,9vw,46px);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;box-shadow:0 6px 20px rgba(0,0,0,.22);transition:transform .1s,background .2s}
  .t-btn:active{transform:scale(.93)} .t-btn:hover{background:var(--ac2)}
  .t-reset{background:transparent;color:var(--txm);border:1px solid var(--bdr);border-radius:7px;padding:5px 13px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;transition:.2s;min-height:34px;display:block;margin:0 auto}
  .t-reset:hover{border-color:var(--ac);color:var(--ac)}
  .pt-card{background:var(--ac);border-radius:10px;padding:12px 14px;margin-bottom:14px;color:#fff}
  .pt-card h3{font-family:'Amiri',serif;font-size:var(--t-lg);margin-bottom:10px;text-align:center}
  .pt-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
  @media(min-width:480px){.pt-grid{grid-template-columns:repeat(6,1fr)}}
  .pt-item{background:rgba(255,255,255,.18);border-radius:7px;padding:7px 4px;text-align:center}
  .pt-item.next{background:rgba(255,255,255,.42)}
  .pt-name{font-size:var(--t-xs);opacity:.9;margin-bottom:2px;font-family:'Tajawal',sans-serif}
  .pt-time{font-size:var(--t-sm);font-weight:700;font-family:'Tajawal',sans-serif}
  .pt-loc{font-size:var(--t-xs);opacity:.8;text-align:center;margin-top:7px;font-family:'Tajawal',sans-serif}
  .notif-btn{background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:8px;padding:5px 12px;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;margin-top:8px;display:block;width:fit-content;margin-inline:auto;transition:.2s}
  .notif-btn:hover{background:rgba(255,255,255,.35)} .notif-btn.active{background:rgba(255,255,255,.35)}
  .qibla-wrap{text-align:center;padding:10px 0}
  .qibla-wrap h3{font-family:'Amiri',serif;font-size:var(--t-xl);color:var(--ac);margin-bottom:6px}
  .qibla-sub{font-size:var(--t-sm);color:var(--txm);margin-bottom:16px;font-family:'Tajawal',sans-serif}
  .qibla-compass-outer{width:clamp(180px,55vw,260px);height:clamp(180px,55vw,260px);border-radius:50%;border:4px solid var(--ac);display:flex;align-items:center;justify-content:center;position:relative;margin:0 auto 14px}
  .qibla-n,.qibla-s,.qibla-e,.qibla-w{position:absolute;font-size:var(--t-xs);font-weight:700;color:var(--txm);font-family:'Tajawal',sans-serif}
  .qibla-n{top:6px;left:50%;transform:translateX(-50%)} .qibla-s{bottom:6px;left:50%;transform:translateX(-50%)}
  .qibla-e{left:6px;top:50%;transform:translateY(-50%)} .qibla-w{right:6px;top:50%;transform:translateY(-50%)}
  .qibla-center{width:14px;height:14px;background:var(--ac);border-radius:50%;border:2px solid var(--card);z-index:2}
  .qibla-deg{font-size:var(--t-lg);color:var(--ac);font-weight:700;font-family:'Tajawal',sans-serif;margin-bottom:4px}
  .qibla-kaaba{font-size:clamp(22px,7vw,32px);margin-top:10px;display:block}
  .qibla-hint{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif}
  .qibla-err{color:var(--txm);font-size:var(--t-sm);font-family:'Tajawal',sans-serif;max-width:280px;margin:0 auto}
  .adhan-wrap h3{font-family:'Amiri',serif;font-size:var(--t-xl);color:var(--ac);margin-bottom:12px}
  .adhan-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  @media(min-width:500px){.adhan-grid{grid-template-columns:repeat(3,1fr)}}
  .adhan-card{background:var(--item);border-radius:8px;padding:11px 10px;text-align:center;border:2px solid transparent;transition:.25s;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer}
  .adhan-card:hover{border-color:var(--ac)} .adhan-card.playing{border-color:var(--ac);background:${dark?"rgba(255,255,255,.08)":theme.light}}
  .adhan-card-name{font-family:'Amiri',serif;font-size:var(--t-md);color:var(--tx)}
  .adhan-card-sub{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif}
  .adhan-play-btn{background:var(--ac);color:#fff;border:none;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;font-size:14px;transition:.2s;flex-shrink:0}
  .adhan-play-btn:hover{background:var(--ac2)}
  .tracker-wrap{padding:4px 0}
  .tracker-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:18px}
  .tracker-stat{background:var(--ac);border-radius:10px;padding:12px 8px;text-align:center;color:#fff}
  .tracker-stat-num{font-size:clamp(22px,7vw,32px);font-weight:700;font-family:'Tajawal',sans-serif;line-height:1}
  .tracker-stat-lbl{font-size:var(--t-xs);opacity:.85;font-family:'Tajawal',sans-serif;margin-top:3px}
  .tracker-goal-row{display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap}
  .tracker-goal-row label{font-size:var(--t-sm);color:var(--txm);font-family:'Tajawal',sans-serif;white-space:nowrap}
  .tracker-goal-row input{flex:1;min-width:80px;max-width:120px;border:1.5px solid var(--bdr);border-radius:7px;padding:5px 10px;background:var(--card);color:var(--tx);font-family:'Tajawal',sans-serif;font-size:var(--t-sm);outline:none;text-align:center}
  .tracker-goal-row input:focus{border-color:var(--ac)}
  .tracker-progress-lbl{font-size:var(--t-sm);color:var(--txm);font-family:'Tajawal',sans-serif;margin-bottom:5px}
  .tracker-bar-wrap{background:var(--bdr);border-radius:10px;height:12px;margin-bottom:16px;overflow:hidden}
  .tracker-bar{background:linear-gradient(90deg,var(--ac2),var(--ac));height:100%;border-radius:10px;transition:width .5s ease}
  .tracker-log-btn{background:var(--ac);color:#fff;border:none;border-radius:8px;padding:10px 20px;font-size:var(--t-md);font-family:'Tajawal',sans-serif;display:block;margin:0 auto 18px;min-height:42px;transition:.2s}
  .tracker-log-btn:hover{background:var(--ac2)}
  .tracker-calendar{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:10px}
  .cal-day{height:clamp(26px,7vw,36px);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:var(--t-xs);font-family:'Tajawal',sans-serif;border:1px solid var(--bdr);transition:.2s}
  .cal-day.read{background:var(--ac);color:#fff;border-color:var(--ac)} .cal-day.today{border-color:var(--ac);font-weight:700;color:var(--ac)} .cal-day.read.today{background:var(--ac2);color:#fff} .cal-day.empty{background:transparent;border-color:transparent}
  .tracker-streak-fire{font-size:clamp(32px,10vw,48px);display:block;text-align:center;margin-bottom:4px;animation:fireAnim 1s infinite alternate}
  @keyframes fireAnim{from{transform:scale(1)}to{transform:scale(1.12)}}
  .ramadan-wrap{padding:4px 0}
  .ramadan-banner{background:linear-gradient(135deg,${theme.dark},${theme.accent});border-radius:12px;padding:18px;text-align:center;color:#fff;margin-bottom:16px;position:relative;overflow:hidden}
  .ramadan-banner::before{content:'🌙';position:absolute;font-size:80px;opacity:.15;top:-10px;right:-10px;pointer-events:none}
  .ramadan-banner h2{font-family:'Amiri',serif;font-size:clamp(18px,6vw,26px);margin-bottom:4px}
  .ramadan-banner p{font-size:var(--t-sm);opacity:.9;font-family:'Tajawal',sans-serif}
  .ramadan-countdown{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
  .rc-box{background:var(--card);border-radius:8px;padding:10px 5px;text-align:center;border:1px solid var(--bdr)}
  .rc-num{font-size:clamp(18px,6vw,28px);font-weight:700;color:var(--ac);font-family:'Tajawal',sans-serif;line-height:1}
  .rc-lbl{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif;margin-top:2px}
  .ramadan-times-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
  .ramadan-time-card{background:var(--item);border-radius:10px;padding:14px;text-align:center;border-right:4px solid var(--ac)}
  .rtc-icon{font-size:24px;margin-bottom:4px} .rtc-label{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif;margin-bottom:4px}
  .rtc-time{font-size:clamp(16px,5vw,22px);font-weight:700;color:var(--ac);font-family:'Tajawal',sans-serif}
  .ramadan-days-list{max-height:300px;overflow-y:auto}
  .ramadan-day-row{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid var(--bdr);font-size:var(--t-sm);font-family:'Tajawal',sans-serif;color:var(--tx)}
  .ramadan-day-row.today-row{background:${dark?"rgba(255,255,255,.07)":"rgba(0,0,0,.04)"};font-weight:700;color:var(--ac)}
  .rdr-num{font-weight:700;color:var(--ac);min-width:28px}
  .location-note{font-size:var(--t-xs);color:var(--txm);font-family:'Tajawal',sans-serif;text-align:center;margin-top:8px}
  /* PWA install banner */
  .pwa-banner{position:fixed;bottom:0;left:0;right:0;background:var(--ac);color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;z-index:4000;box-shadow:0 -4px 20px rgba(0,0,0,.3);flex-wrap:wrap}
  .pwa-banner p{font-family:'Tajawal',sans-serif;font-size:var(--t-sm);flex:1}
  .pwa-install-btn{background:#fff;color:var(--ac);border:none;border-radius:8px;padding:7px 16px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;font-weight:700;white-space:nowrap}
  .pwa-dismiss{background:transparent;border:1px solid rgba(255,255,255,.5);color:#fff;border-radius:8px;padding:7px 12px;font-size:var(--t-xs);font-family:'Tajawal',sans-serif}
  .offline-toast{position:fixed;bottom:60px;left:50%;transform:translateX(-50%);background:#1a1a2e;color:#fff;border-radius:20px;padding:8px 18px;font-size:var(--t-sm);font-family:'Tajawal',sans-serif;z-index:9999;display:flex;align-items:center;gap:8px;box-shadow:0 4px 16px rgba(0,0,0,.4);animation:slideUp .3s ease}
  @keyframes slideUp{from{transform:translate(-50%,20px);opacity:0}to{transform:translate(-50%,0);opacity:1}}
  #scroll-top{position:fixed;left:12px;bottom:12px;background:var(--ac);color:#fff;font-weight:700;font-size:14px;border-radius:50%;width:38px;height:38px;display:flex;justify-content:center;align-items:center;border:none;z-index:100;box-shadow:0 3px 10px rgba(0,0,0,.3);transition:background .3s}
  .loading{text-align:center;padding:28px;color:var(--ac);font-size:var(--t-md)}
  .err{text-align:center;padding:20px;color:#e44;font-size:var(--t-sm)}
  `;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const NAV = ["الأجزاء","السور","الصفحات","السجدة","الأستماع","الإذاعة","بث مباشر","التفسير","الحديث","أذكار","بحث","تسبيح","مواقيت","القبلة","الأذان","متابعة القراءة","رمضان","متشابهات"];
const HADITH_BOOKS = ["سنن ابو داود","صحيح البخاري","سنن ابن ماجه","موطأ الامام مالك","صحيح مسلم","سنن النسايْي","جامع الترمذي"];
const SELECTED_RADIO_IDS = new Set([31,70,75,78,80,9,91,4,110,111,15,18,3,34,69,64,128]);
const TASBIH_PHRASES = [
  {ar:"سبحان الله",goal:33},{ar:"الحمد لله",goal:33},{ar:"الله أكبر",goal:34},
  {ar:"لا إله إلا الله",goal:100},{ar:"استغفر الله",goal:100},
];
const PRAYERS = [
  {key:"Fajr",ar:"الفجر"},{key:"Sunrise",ar:"الشروق"},{key:"Dhuhr",ar:"الظهر"},
  {key:"Asr",ar:"العصر"},{key:"Maghrib",ar:"المغرب"},{key:"Isha",ar:"العشاء"},
];
// Real Adhan (call to prayer) audio files — NOT Quran recitations
const ADHANS = [
  {id:1, name:"أذان مكة المكرمة",  sub:"المسجد الحرام",           url:"https://www.islamcan.com/audio/adhan/azan1.mp3"},
  {id:2, name:"أذان المدينة المنورة",sub:"المسجد النبوي الشريف",    url:"https://www.islamcan.com/audio/adhan/azan2.mp3"},
  {id:3, name:"أذان مصري كلاسيكي", sub:"مصر — الطريقة التقليدية", url:"https://www.islamcan.com/audio/adhan/azan3.mp3"},
  {id:4, name:"أذان تركي",         sub:"الطراز العثماني",         url:"https://www.islamcan.com/audio/adhan/azan4.mp3"},
  {id:5, name:"أذان الشيخ علي أحمد مولا", sub:"صوت خاشع",        url:"https://www.islamcan.com/audio/adhan/azan5.mp3"},
  {id:6, name:"أذان قصير",         sub:"للإشعارات والتنبيهات",    url:"https://www.islamcan.com/audio/adhan/azan6.mp3"},
];
const KAABA = {lat:21.4225,lng:39.8262};
const DAY_NAMES_AR = ["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"];
const MONTH_NAMES_AR = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

// ─── LS helper ────────────────────────────────────────────────────────────────
const LS = {
  get:(k,d)=>{try{const v=localStorage.getItem(k);return v!==null?JSON.parse(v):d;}catch{return d;}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}},
};


// ─── Ayah number ornament — ۝ circle with number perfectly centred ──────────
// SVG circle as background so the digit always sits exactly in the middle
// regardless of font rendering differences.
function AyahNum({ n }) {
  return (
    <span className="ayah-num" title={`الآية ${n}`}>
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.8" opacity="0.35"/>
        <circle cx="16" cy="16" r="10" fill="currentColor" opacity="0.12"/>
      </svg>
      <span>{n}</span>
    </span>
  );
}

// ─── Tajweed colour-coding ────────────────────────────────────────────────────
// Applies standard printed-Quran colours to recognisable Tajweed patterns.
// Works purely on Unicode letter ranges — no external API needed.
const TJ_LEGEND = [
  { cls:"tj-ghunnah", label:"غنة",   color:"#16a34a" },
  { cls:"tj-qalqala", label:"قلقلة", color:"#2563eb" },
  { cls:"tj-madd",    label:"مد",    color:"#7c3aed" },
  { cls:"tj-ra",      label:"الراء", color:"#d97706" },
  { cls:"tj-lam",     label:"اللام", color:"#dc2626" },
  { cls:"tj-ikhfa",   label:"إخفاء", color:"#0d9488" },
  { cls:"tj-idgham",  label:"إدغام", color:"#9333ea" },
  { cls:"tj-iqlab",   label:"إقلاب", color:"#db2777" },
];

// Classify a single Arabic character/token for Tajweed colouring
function getTajweedClass(char, next) {
  const c = char.codePointAt(0);
  // Qalqalah letters: ق ط ب ج د
  if ([0x0642,0x0637,0x0628,0x062C,0x062F].includes(c)) return "tj-qalqala";
  // Ra ر
  if (c === 0x0631) return "tj-ra";
  // Noon/Meem with shadda → ghunnah
  if ((c === 0x0646 || c === 0x0645) && next && next.codePointAt(0) === 0x0651) return "tj-ghunnah";
  // Madd letters (alef, waw, ya with diacritics)
  if ([0x0627,0x0648,0x064A].includes(c)) return "tj-madd";
  // Lam with shadda
  if (c === 0x0644 && next && next.codePointAt(0) === 0x0651) return "tj-lam";
  return null;
}

// Split Arabic text into coloured spans for Tajweed mode
function TajweedText({ text }) {
  const chars = [...text]; // spread handles Unicode surrogates
  const nodes = [];
  let buf = ""; let bufCls = null;
  const flush = () => { if(buf){ nodes.push({t:buf,cls:bufCls}); buf=""; bufCls=null; } };
  chars.forEach((ch, i) => {
    const cls = getTajweedClass(ch, chars[i+1]);
    if(cls !== bufCls){ flush(); bufCls = cls; }
    buf += ch;
  });
  flush();
  return <>{nodes.map((n,i) => n.cls ? <span key={i} className={n.cls}>{n.t}</span> : n.t)}</>;
}

function TajweedLegend() {
  return (
    <div className="tj-legend">
      {TJ_LEGEND.map(l => (
        <span key={l.cls} className="tj-legend-item">
          <span className="tj-dot" style={{background:l.color}}/>
          {l.label}
        </span>
      ))}
    </div>
  );
}

// ─── Utils ────────────────────────────────────────────────────────────────────
function calcQiblaAngle(lat,lng){
  const φ1=lat*Math.PI/180,φ2=KAABA.lat*Math.PI/180,Δλ=(KAABA.lng-lng)*Math.PI/180;
  return((Math.atan2(Math.sin(Δλ)*Math.cos(φ2),Math.cos(φ1)*Math.sin(φ2)-Math.sin(φ1)*Math.cos(φ2)*Math.cos(Δλ))*180/Math.PI)+360)%360;
}
function todayKey(){const d=new Date();return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;}
function formatTime(t){if(!t)return"--:--";return t.substring(0,5);}

// ─── Shared ───────────────────────────────────────────────────────────────────
function useFetch(url,deps=[]){
  const [data,setData]=useState(null);const [loading,setLoading]=useState(false);const [error,setError]=useState(null);
  useEffect(()=>{if(!url)return;setLoading(true);setData(null);setError(null);
    fetch(url).then(r=>r.json()).then(setData).catch(e=>setError(e.message)).finally(()=>setLoading(false));
  // eslint-disable-next-line
  },deps);return{data,loading,error};
}
const Loading=()=><div className="loading"><i className="fa-solid fa-spinner fa-spin"/> جاري التحميل...</div>;
const Err=({msg})=><div className="err">خطأ: {msg}</div>;
function NavBar({label,onPrev,onNext,disablePrev,disableNext}){
  return(<div className="nav-bar">
    <button className="nav-btn" onClick={onPrev} disabled={disablePrev}><i className="fa-solid fa-chevron-right"/> السابق</button>
    <span className="c-lbl">{label}</span>
    <button className="nav-btn" onClick={onNext} disabled={disableNext}>التالي <i className="fa-solid fa-chevron-left"/></button>
  </div>);
}
function BkBanner({bk,labelFn,onGoto,onClear}){
  if(bk==null)return null;
  return(<div className="bk-banner">
    <div className="bk-info"><span className="bk-ico">🔖</span><span>آخر موضع: <strong>{labelFn(bk)}</strong></span></div>
    <div className="bk-btns"><button className="bk-goto" onClick={onGoto}>اذهب إليه</button><button className="bk-clr" onClick={onClear}>حذف</button></div>
  </div>);
}
function SaveBk({saved,onClick}){return<button className={`save-bk${saved?" saved":""}`} onClick={onClick}>🔖 {saved?"تم الحفظ ✓":"احفظ موضعي"}</button>;}
function FsBar({size,setSize}){
  return(<div className="fs-bar">
    <span>حجم الخط</span>
    <button className="fs-btn" onClick={()=>setSize(s=>Math.max(12,s-1))}>−</button>
    <span className="fs-val">{size}px</span>
    <button className="fs-btn" onClick={()=>setSize(s=>Math.min(26,s+1))}>+</button>
  </div>);
}

// ─── NEW: Ayah Tafsir Popup ───────────────────────────────────────────────────
// ─── Reciters for ayah audio ─────────────────────────────────────────────────
const AYAH_RECITERS = [
  { id:"ar.alafasy",      name:"العفاسي" },
  { id:"ar.husary",       name:"الحصري" },
  { id:"ar.abdulbasitmurattal", name:"عبد الباسط" },
  { id:"ar.mahermuaiqly", name:"المعيقلي" },
];

// Global ayah number (1-6236) from surah+ayah
// Offsets = cumulative sum of ayah counts; off[0]=0 means surah 1 starts at ayah 1
function globalAyahNum(sura,aya){
  const off=[0,7,293,493,669,789,954,1160,1235,1364,1473,1596,1707,1750,1802,1901,2029,2140,2250,2348,2483,2595,2673,2791,2855,2932,3159,3252,3340,3409,3469,3503,3533,3606,3660,3705,3788,3970,4058,4133,4218,4272,4325,4414,4473,4510,4545,4583,4612,4630,4675,4735,4784,4846,4901,4979,5075,5104,5126,5150,5163,5177,5188,5199,5217,5229,5241,5271,5323,5375,5419,5447,5475,5495,5551,5591,5622,5672,5712,5758,5800,5829,5848,5884,5909,5931,5948,5967,5993,6023,6043,6058,6079,6090,6098,6106,6125,6130,6138,6146,6157,6168,6176,6179,6188,6193,6197,6204,6207,6213,6216,6221,6225,6230];
  return (off[sura-1]||0)+aya;
}

// ─── Tabbed Ayah Popup: Tafsir / Listen / Translation ─────────────────────────
function TafsirPopup({ayah,surahNum,ayahNum,onClose}){
  const [tab,setTab] = useState("tafsir");
  const [reciter,setReciter] = useState("ar.alafasy");
  const audioRef = useRef(null);

  // fetch tafsir + EN translation together
  const url = surahNum ? `https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/editions/quran-simple,ar.muyassar,en.sahih` : null;
  const {data,loading} = useFetch(url,[surahNum,ayahNum,tab==="tafsir"||tab==="translate"]);
  const editions = data?.data||[];
  const original = editions.find(e=>e.edition?.identifier==="quran-simple");
  const tafsirEd = editions.find(e=>e.edition?.identifier==="ar.muyassar");
  const transEd  = editions.find(e=>e.edition?.identifier==="en.sahih");

  // load audio when listen tab active or reciter changes
  useEffect(()=>{
    if(tab!=="listen"||!surahNum||!audioRef.current) return;
    const gn = globalAyahNum(surahNum,ayahNum);
    audioRef.current.src = `https://cdn.islamic.network/quran/audio/128/${reciter}/${gn}.mp3`;
    audioRef.current.load();
    audioRef.current.play().catch(()=>{});
  },[tab,reciter,surahNum,ayahNum]);

  const TABS=[
    {id:"tafsir",    label:"📖 تفسير"},
    {id:"listen",    label:"🔊 استماع"},
    {id:"translate", label:"🌍 ترجمة"},
  ];

  return(
    <div className="tafsir-popup-overlay" onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
      <div className="tafsir-popup">
        <div className="tp-header">
          <h3>الآية {ayahNum}{original?.surah?.name ? ` — ${original.surah.name}`:""}</h3>
          <button className="tp-close" onClick={onClose}>✕</button>
        </div>
        <div className="tp-ayah">{ayah}</div>
        <div className="tp-tabs">
          {TABS.map(t=>(
            <button key={t.id} className={`tp-tab${tab===t.id?" active":""}`} onClick={()=>setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="tp-body">
          {tab==="tafsir"&&<>
            {loading&&<Loading/>}
            {tafsirEd&&<><strong>📖 التفسير الميسر</strong>{tafsirEd.text}</>}
            {!loading&&!tafsirEd&&<p style={{color:"var(--txm)"}}>لا يتوفر تفسير حالياً</p>}
          </>}
          {tab==="listen"&&<div className="tp-audio-wrap">
            <p>اختر القارئ للاستماع إلى الآية:</p>
            <div className="tp-reciter-list">
              {AYAH_RECITERS.map(r=>(
                <button key={r.id} className={`tp-reciter-btn${reciter===r.id?" active":""}`} onClick={()=>setReciter(r.id)}>
                  {r.name}
                </button>
              ))}
            </div>
            <audio ref={audioRef} controls style={{width:"100%",marginTop:12,borderRadius:8}}/>
          </div>}
          {tab==="translate"&&<>
            {loading&&<Loading/>}
            {transEd&&<>
              <strong>🌍 Sahih International (English)</strong>
              <div className="tp-translation">{transEd.text}</div>
            </>}
            {!loading&&!transEd&&<p style={{color:"var(--txm)"}}>لا تتوفر ترجمة حالياً</p>}
          </>}
        </div>
      </div>
    </div>
  );
}


// ─── Focus Mode ───────────────────────────────────────────────────────────────
// Layout: fixed overlay → flex column → [topbar sticky] [scroll div] [progress sticky]
// The .focus-overlay is flex column, topbar is sticky z-index 1601,
// .focus-scroll fills remaining space and overflows-y:auto, progress is sticky bottom.
function FocusMode({ label, ayahs, surahNum, fontSize, bg, onExit, bkKey }) {
  const [fs,setFs]       = useState(fontSize||16);
  const [tajweed,setTaj] = useState(()=>LS.get("focus_tj",false));
  const [showBg,setBg]   = useState(bg||false);
  const [activeIdx,setActive] = useState(null);
  const [popup,setPopup] = useState(null);
  const [autoBkToast,setToast] = useState(false);
  const scrollRef = useRef(null);
  const toastTimer = useRef(null);

  // Hide main header while focus mode is open
  useEffect(()=>{
    document.body.classList.add('focus-mode-open');
    return ()=>{
      document.body.classList.remove('focus-mode-open');
      if(bkKey) LS.set(bkKey, {label, surahNum, ts:Date.now()});
    };
  },[label,surahNum,bkKey]);

  // Scroll-based auto-bookmark every 8 s
  useEffect(()=>{
    const el = scrollRef.current;
    if(!el||!bkKey) return;
    const iv = setInterval(()=>{
      const spans = el.querySelectorAll(".ayah-unit");
      let top = null;
      spans.forEach((sp,i)=>{
        const r = sp.getBoundingClientRect();
        if(r.top > 90 && r.top < window.innerHeight*0.45 && top===null) top=i;
      });
      if(top!==null){
        LS.set(bkKey, {label, surahNum, ayahIdx:top, ts:Date.now()});
        clearTimeout(toastTimer.current);
        setToast(true);
        toastTimer.current = setTimeout(()=>setToast(false), 2200);
      }
    }, 8000);
    return ()=>clearInterval(iv);
  },[label,surahNum,bkKey]);

  useEffect(()=>{ LS.set("focus_tj",tajweed); },[tajweed]);
  const pct = activeIdx!==null ? Math.round(((activeIdx+1)/ayahs.length)*100) : 0;

  return(
    <>
      {/* z-index:1500 overlay — flex column so children stack naturally */}
      <div className="focus-overlay" style={{display:"flex",flexDirection:"column",overflow:"hidden"}}>

        {/* ── sticky topbar (z-index 1601, always visible above content) ── */}
        <div className="focus-topbar">
          <span className="focus-title">{label}</span>
          <div className="focus-controls">
            <button className={`focus-btn${tajweed?" active":""}`} onClick={()=>setTaj(v=>!v)}>🎨 تجويد</button>
            <button className={`focus-btn${showBg?" active":""}`} onClick={()=>setBg(v=>!v)}>🖼 خلفية</button>
            <button className="focus-btn" onClick={()=>setFs(s=>Math.max(14,s-2))}>A−</button>
            <span style={{fontSize:10,color:"var(--txm)",fontFamily:"Tajawal",minWidth:22,textAlign:"center"}}>{fs}</span>
            <button className="focus-btn" onClick={()=>setFs(s=>Math.min(38,s+2))}>A+</button>
            <button className="focus-exit" onClick={onExit}>✕ خروج</button>
          </div>
        </div>

        {/* Tajweed legend sits BELOW topbar, ABOVE scroll — always visible */}
        {tajweed && (
          <div style={{
            background:"var(--item)",padding:"6px 14px",flexShrink:0,
            borderBottom:"1px solid var(--bdr)"
          }}>
            <div style={{maxWidth:800,margin:"0 auto"}}>
              <TajweedLegend/>
            </div>
          </div>
        )}

        {/* ── scrollable content area ── */}
        <div className="focus-scroll" ref={scrollRef}>
          <div className="focus-content">
            <div className={showBg?"qr-page-bg":""}>
              <div className="qr-text" style={{fontSize:fs}}>
                {ayahs.map((a,i)=>(
                  <span key={i}
                    className={`ayah-unit${activeIdx===i?" focus-active":""}`}
                    onClick={()=>{ setActive(i); setPopup({text:a.text,ayahNum:a.numberInSurah||i+1}); }}
                  >
                    {tajweed?<TajweedText text={a.text}/>:a.text}
                    {" "}<AyahNum n={a.numberInSurah||i+1}/>{" "}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── progress bar pinned to bottom of overlay ── */}
        <div className="focus-progress">
          <span className="focus-progress-lbl">{activeIdx!==null?activeIdx+1:"-"} / {ayahs.length}</span>
          <div className="focus-progress-bar">
            <div className="focus-progress-fill" style={{width:`${pct}%`}}/>
          </div>
          <span className="focus-progress-lbl">{pct}%</span>
        </div>
      </div>

      {/* Tabbed popup (tafsir / listen / translate) — sits above focus overlay */}
      {popup&&surahNum&&(
        <TafsirPopup
          ayah={popup.text} surahNum={surahNum} ayahNum={popup.ayahNum}
          onClose={()=>setPopup(null)}
        />
      )}

      {/* Auto-bookmark toast */}
      {autoBkToast&&<div className="focus-auto-bk-toast">🔖 تم حفظ موضعك تلقائياً</div>}
    </>
  );
}


// ─── PWA Install Banner ───────────────────────────────────────────────────────
function PWAInstallBanner() {
  const [prompt, setPrompt] = useState(null);
  const [dismissed, setDismissed] = useState(() => LS.get("pwa_dismissed", false));

  useEffect(() => {
    const h = e => { e.preventDefault(); setPrompt(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);

  if (!prompt || dismissed) return null;

  const install = async () => {
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === "accepted") setPrompt(null);
  };

  const dismiss = () => { setDismissed(true); LS.set("pwa_dismissed", true); };

  return (
    <div className="pwa-banner">
      <p>📲 ثبّت التطبيق على جهازك للوصول إليه بدون إنترنت</p>
      <button className="pwa-install-btn" onClick={install}>تثبيت</button>
      <button className="pwa-dismiss" onClick={dismiss}>لاحقاً</button>
    </div>
  );
}

// ─── Resume Bookmark Banner ──────────────────────────────────────────────────
// Shown when user returns to a surah/page they previously read in Focus Mode.
// Reads from localStorage key `foc_bk_{sectionKey}` and scrolls to last ayah.
function ResumeBkBanner({ bkKey, ayahs, label }) {
  const [saved, setSaved] = useState(()=>LS.get(bkKey, null));
  const [dismissed, setDismissed] = useState(false);

  if(!saved || dismissed) return null;

  const timeAgo = () => {
    const mins = Math.round((Date.now() - saved.ts) / 60000);
    if(mins < 2) return "منذ قليل";
    if(mins < 60) return `منذ ${mins} دقيقة`;
    const hrs = Math.round(mins/60);
    if(hrs < 24) return `منذ ${hrs} ساعة`;
    return `منذ ${Math.round(hrs/24)} يوم`;
  };

  const scrollToAyah = () => {
    setDismissed(true);
    if(saved.ayahIdx == null) return;
    // Slight delay so the component re-renders first
    setTimeout(()=>{
      const units = document.querySelectorAll('.ayah-unit');
      if(units[saved.ayahIdx]) {
        units[saved.ayahIdx].scrollIntoView({behavior:'smooth', block:'center'});
        units[saved.ayahIdx].style.transition = 'background .3s';
        units[saved.ayahIdx].style.background = 'rgba(255,200,50,.35)';
        setTimeout(()=>{ units[saved.ayahIdx].style.background = ''; }, 1800);
      }
    }, 200);
  };

  return(
    <div className="resume-bk-banner">
      <p>🔖 استكمل قراءة {label || saved.label || "آخر موضع"} — {timeAgo()}</p>
      <button className="resume-bk-btn" onClick={scrollToAyah}>استكمل القراءة ←</button>
      <button className="resume-bk-btn" style={{background:"transparent",border:"1px solid rgba(255,255,255,.3)"}} onClick={()=>setDismissed(true)}>✕</button>
    </div>
  );
}

// ─── QuranParts ───────────────────────────────────────────────────────────────
function QuranParts(){
  const [juz,setJuz]=useState(null);const [saved,setSaved]=useState(false);
  const [bk,setBk]=useState(()=>LS.get("bk_juz",null));
  const [fs,setFs]=useState(()=>LS.get("fs_juz",16));
  const [bg,setBg]=useState(()=>LS.get("qr_bg",false));
  useEffect(()=>{LS.set("fs_juz",fs);},[fs]);
  const{data,loading,error}=useFetch(juz?`https://api.alquran.cloud/v1/juz/${juz}/quran-simple`:null,[juz]);
  const saveBk=()=>{LS.set("bk_juz",juz);setBk(juz);setSaved(true);setTimeout(()=>setSaved(false),2000);};
  const clrBk=()=>{LS.set("bk_juz",null);setBk(null);};

  if(juz)return(
    <div>
      <NavBar label={`الجزء ${juz} من 30`} onPrev={()=>setJuz(n=>Math.max(1,n-1))} onNext={()=>setJuz(n=>Math.min(30,n+1))} disablePrev={juz===1} disableNext={juz===30}/>
      <div className="action-row">
        <button className="back-btn" onClick={()=>setJuz(null)}>← العودة</button>
        <SaveBk saved={saved||bk===juz} onClick={saveBk}/>
        <button className={`save-bk${bg?" saved":""}`} onClick={()=>{const v=!bg;setBg(v);LS.set("qr_bg",v);}}>🎨 {bg?"خلفية مفعّلة":"خلفية القرآن"}</button>
      </div>
      <FsBar size={fs} setSize={setFs}/>
      {loading&&<Loading/>}{error&&<Err msg={error}/>}
      {data&&(()=>{
        const ayahs=data.data.ayahs;
        const items=[];let lastSurah=null;
        ayahs.forEach((a,i)=>{
          if(a.surah?.name!==lastSurah){lastSurah=a.surah?.name;if(lastSurah)items.push(<p key={"h"+i} className="juz-hdr">{lastSurah}</p>);}
          items.push(<span key={"a"+i} className="ayah-unit" onClick={()=>document.dispatchEvent(new CustomEvent("openTafsir",{detail:{text:a.text,surah:a.surah?.number,ayah:a.numberInSurah}}))}>{a.text}{" "}<AyahNum n={a.numberInSurah}/>{" "}</span>);
        });
        return <div className={`qr-text${bg?" qr-page-bg":""}`} style={{fontSize:fs}}>{items}</div>;
      })()}
      <JuzTafsirListener/>
    </div>
  );

  return(
    <div>
      <BkBanner bk={bk} labelFn={b=>`الجزء ${b}`} onGoto={()=>setJuz(bk)} onClear={clrBk}/>
      <div className="parts-grid">
        {Array.from({length:30},(_,i)=>i+1).map(n=>(
          <button key={n} className="part-btn" onClick={()=>setJuz(n)}>
            {bk===n&&<span className="bk-dot"/>}الجزء {n}
          </button>
        ))}
      </div>
    </div>
  );
}
function JuzTafsirListener(){
  const [popup,setPopup]=useState(null);
  useEffect(()=>{
    const h=e=>setPopup(e.detail);
    document.addEventListener("openTafsir",h);
    return()=>document.removeEventListener("openTafsir",h);
  },[]);
  if(!popup)return null;
  return<TafsirPopup ayah={popup.text} surahNum={popup.surah} ayahNum={popup.ayah} onClose={()=>setPopup(null)}/>;
}

// ─── Surahs ───────────────────────────────────────────────────────────────────
function Surahs(){
  const [sel,setSel]=useState(null);const [saved,setSaved]=useState(false);
  const [bk,setBk]=useState(()=>LS.get("bk_surah",null));
  const [fs,setFs]=useState(()=>LS.get("fs_surah",16));
  const [bg,setBg]=useState(()=>LS.get("qr_bg",false));
  const [focus,setFocus]=useState(false);
  useEffect(()=>{LS.set("fs_surah",fs);},[fs]);
  const{data,loading,error}=useFetch("https://api.alquran.cloud/v1/quran/quran-simple");
  if(loading)return<Loading/>;if(error)return<Err msg={error}/>;if(!data)return null;
  const list=data.data.surahs;
  const saveBk=()=>{LS.set("bk_surah",sel);setBk(sel);setSaved(true);setTimeout(()=>setSaved(false),2000);};
  const clrBk=()=>{LS.set("bk_surah",null);setBk(null);};
  if(sel!==null){
    const s=list[sel];
    return(
      <div>
        <NavBar label={`${s.name} (${sel+1}/${list.length})`} onPrev={()=>setSel(i=>Math.max(0,i-1))} onNext={()=>setSel(i=>Math.min(list.length-1,i+1))} disablePrev={sel===0} disableNext={sel===list.length-1}/>
        <div className="action-row">
          <button className="back-btn" onClick={()=>setSel(null)}>← العودة</button>
          <SaveBk saved={saved||bk===sel} onClick={saveBk}/>
          <button className={`save-bk${bg?" saved":""}`} onClick={()=>{const v=!bg;setBg(v);LS.set("qr_bg",v);}}>🎨 {bg?"خلفية مفعّلة":"خلفية القرآن"}</button>
          <button className="save-bk" onClick={()=>setFocus(true)}>🎯 تركيز</button>
        </div>
        {focus&&<FocusMode label={s.name} ayahs={s.ayahs} surahNum={s.number} fontSize={fs} bg={bg} onExit={()=>setFocus(false)} bkKey={`foc_bk_sura_${sel}`}/>}
        <ResumeBkBanner bkKey={`foc_bk_sura_${sel}`} ayahs={s.ayahs} label={s.name}/>
        <FsBar size={fs} setSize={setFs}/>
        <div className={bg?"qr-page-bg":""}>
          <div className="qr-text" style={{fontSize:fs}}>
            <div className="qr-heading"><span>{s.name}</span></div>
            <QrTextBlock ayahs={s.ayahs} surahNum={s.number}/>
          </div>
        </div>
      </div>
    );
  }
  return(
    <div>
      <BkBanner bk={bk} labelFn={b=>list[b]?`سورة ${list[b].name}`:""} onGoto={()=>setSel(bk)} onClear={clrBk}/>
      <div className="surahs-list">
        {list.map((s,i)=>(
          <div key={i} className="surah-row" onClick={()=>setSel(i)}>
            {bk===i&&<span className="bk-flag">🔖</span>}
            <div className="s-side"><p>[{s.number}] {s.name}</p><p>[{s.ayahs.length}] آية</p></div>
            <div className="s-side" style={{textAlign:"left",direction:"ltr"}}><p>[{s.number}] {s.englishName}</p><p>[{s.ayahs.length}] Ayahs</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Quran text renderer — tajweed + ۝ ornament + tap-to-tafsir ──────────────
function QrTextBlock({ ayahs, surahNum, tajweed = false }) {
  const [popup, setPopup] = useState(null);
  return (
    <>
      {ayahs.map((a, i) => (
        <span key={i} className="ayah-unit" onClick={() => setPopup({ text: a.text, ayahNum: a.numberInSurah })}>
          {tajweed ? <TajweedText text={a.text} /> : a.text}
          {" "}<AyahNum n={a.numberInSurah || i + 1} />{" "}
        </span>
      ))}
      {popup && surahNum && (
        <TafsirPopup ayah={popup.text} surahNum={surahNum} ayahNum={popup.ayahNum} onClose={() => setPopup(null)} />
      )}
    </>
  );
}

// ─── Pages ────────────────────────────────────────────────────────────────────
function Pages(){
  const [pg,setPg]=useState(1);const [url,setUrl]=useState(null);
  const [saved,setSaved]=useState(false);const [bk,setBk]=useState(()=>LS.get("bk_page",null));
  const [fs,setFs]=useState(()=>LS.get("fs_page",16));
  const [bg,setBg]=useState(()=>LS.get("qr_bg",false));
  const [popup,setPopup]=useState(null);
  useEffect(()=>{LS.set("fs_page",fs);},[fs]);
  const{data,loading,error}=useFetch(url,[url]);
  const goTo=n=>{const num=Math.max(1,Math.min(604,n));setPg(num);setUrl(`https://api.alquran.cloud/v1/page/${num}/quran-simple`);};
  const saveBk=()=>{LS.set("bk_page",pg);setBk(pg);setSaved(true);setTimeout(()=>setSaved(false),2000);};
  const clrBk=()=>{LS.set("bk_page",null);setBk(null);};
  return(
    <div className="pages-wrap">
      <BkBanner bk={bk} labelFn={b=>`صفحة ${b}`} onGoto={()=>goTo(bk)} onClear={clrBk}/>
      <div className="pg-input-row">
        <input type="number" value={pg} min={1} max={604} onChange={e=>setPg(Number(e.target.value))} placeholder="رقم الصفحة 1–604"/>
        <button onClick={()=>goTo(pg)}>عرض</button>
      </div>
      {data&&<>
        <NavBar label={`صفحة ${pg} من 604`} onPrev={()=>goTo(pg-1)} onNext={()=>goTo(pg+1)} disablePrev={pg<=1} disableNext={pg>=604}/>
        <div className="action-row">
          <SaveBk saved={saved||bk===pg} onClick={saveBk}/>
          <button className={`save-bk${bg?" saved":""}`} onClick={()=>{const v=!bg;setBg(v);LS.set("qr_bg",v);}}>🎨 {bg?"خلفية مفعّلة":"خلفية القرآن"}</button>
        </div>
        <FsBar size={fs} setSize={setFs}/>
      </>}
      {loading&&<Loading/>}{error&&<Err msg={error}/>}
      {data&&<>
        <p className="pg-name">{Object.values(data.data.surahs)[0]?.name}</p>
        <div className={bg?"qr-page-bg":""}>
          <div className="qr-text" style={{fontSize:fs}}>
            {data.data.ayahs.map((a,i)=>(
              <span key={i} className="ayah-unit" onClick={()=>setPopup({text:a.text,surah:a.surah?.number,ayah:a.numberInSurah})}>{a.text}{" "}<AyahNum n={a.numberInSurah}/>{" "}</span>
            ))}
          </div>
        </div>
        {popup&&<TafsirPopup ayah={popup.text} surahNum={popup.surah} ayahNum={popup.ayah} onClose={()=>setPopup(null)}/>}
      </>}
    </div>
  );
}

// ─── Sajda ────────────────────────────────────────────────────────────────────
function Sajda(){const{data,loading,error}=useFetch("https://api.alquran.cloud/v1/sajda/quran-simple");if(loading)return<Loading/>;if(error)return<Err msg={error}/>;if(!data)return null;return(<div className="sajda-list">{data.data.ayahs.map((a,i)=><div key={i} className="sajda-item">[{i+1}] {a.text} الآية [{a.numberInSurah}] من [{a.surah.name}]</div>)}</div>);}

// ─── Audio ────────────────────────────────────────────────────────────────────
function AudioSection(){
  const [mode,setMode]=useState(null);const [surahs,setSurahs]=useState([]);const [sel,setSel]=useState(null);
  const [idx,setIdx]=useState(0);const [ayahs,setAyahs]=useState([]);const [audios,setAudios]=useState([]);const [playing,setPlaying]=useState(false);const ref=useRef(null);
  useEffect(()=>{fetch("https://quran-endpoint.vercel.app/quran/").then(r=>r.json()).then(res=>setSurahs(res.data||[])).catch(()=>{});},[]);
  const load=useCallback((i)=>{setSel(i);setIdx(0);setPlaying(false);
    if(mode==="read"){fetch(`https://quran-endpoint.vercel.app/quran/${i+1}`).then(r=>r.json()).then(res=>{const v=res.data.ayahs;setAyahs(v.map(x=>x.text.ar));setAudios(v.map(x=>x.audio.url));});}
    else{setAyahs(surahs.map(s=>Object.values(s.asma||{})[0]?.long||""));setAudios(surahs.map(s=>s.recitation?.full||""));}
  },[mode,surahs]);
  useEffect(()=>{if(ref.current&&audios[idx]){ref.current.src=audios[idx];if(playing)ref.current.play().catch(()=>{});}},[idx,audios]);
  const toggle=()=>{if(!ref.current)return;if(playing){ref.current.pause();setPlaying(false);}else{ref.current.play().catch(()=>{});setPlaying(true);}};
  const ended=()=>{const n=idx+1;if(n<audios.length){setIdx(n);ref.current?.play().catch(()=>{});}else{setIdx(0);setPlaying(false);}};
  return(<div><div className="aya-ctrl"><div className="mode-btns"><button className={mode==="only"?"active":""} onClick={()=>{setMode("only");setSel(null);}}>أستماع فقط</button><button className={mode==="read"?"active":""} onClick={()=>{setMode("read");setSel(null);}}>أستماع وقراءة</button></div><div className="ayah-disp" dir="rtl">{ayahs[idx]||(mode?"اختر سورة":"اختر طريقة الاستماع")}</div><audio ref={ref} controls className="audio-el" onEnded={ended} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><div className="ctrl-btns"><button className="ctrl-btn" onClick={()=>setIdx(i=>i<audios.length-1?i+1:0)}><i className="fa-solid fa-forward"/></button><button className="ctrl-btn" onClick={toggle}><i className={`fa-solid ${playing?"fa-pause":"fa-play"}`}/></button><button className="ctrl-btn" onClick={()=>setIdx(i=>i>0?i-1:0)}><i className="fa-solid fa-backward"/></button></div></div>{mode&&<div className="audio-list">{surahs.map((s,i)=>{const name=Object.values(s.asma||{})[0]?.long||"";const type=Object.values(s.type||{})[0]||"";return(<div key={i} className={`audio-item${sel===i?" sel":""}`} onClick={()=>load(i)}><div className="a-name-row"><span>[{s.number}] {name}</span><span className="a-badge">{type}</span></div><div style={{fontSize:10,opacity:.8}}>[{s.ayahCount}] آية</div></div>);})}</div>}</div>);
}

// ─── Radio / Live / Tafasir / Hadith / Azkar / Search / Tasbih ───────────────
function Radio(){const [radios,setRadios]=useState([]);const [sel,setSel]=useState(null);const ref=useRef(null);useEffect(()=>{fetch("https://www.mp3quran.net/api/v3/radios?language=ar").then(r=>r.json()).then(d=>setRadios(d.radios.filter(r=>SELECTED_RADIO_IDS.has(r.id)))).catch(()=>{});},[]);const choose=r=>{setSel(r.id);if(ref.current)ref.current.src=r.url;};return(<div><div className="radio-wrap"><div className="qaree-list">{radios.map(r=><div key={r.id} className={`q-item${sel===r.id?" sel":""}`} onClick={()=>choose(r)}><p>{r.name}</p></div>)}</div><div className="radio-panel"><div className="r-pulse"/><div className="r-pulse"/><i className="fa-solid fa-radio r-ico"/></div></div><div className="radio-ctrl"><audio ref={ref} src="" autoPlay controls preload="auto" style={{width:"100%"}}/></div></div>);}
function Live(){useEffect(()=>{const l=document.createElement("link");l.rel="stylesheet";l.href="https://vjs.zencdn.net/7.2.3/video-js.css";document.head.appendChild(l);const s=document.createElement("script");s.src="https://vjs.zencdn.net/7.2.3/video.js";s.onload=()=>{try{window.videojs?.("lv").play();}catch{}};document.body.appendChild(s);return()=>{try{window.videojs?.("lv").dispose();}catch{};};},[]);return(<div className="live-wrap"><video id="lv" className="video-js vjs-default-skin" controls preload="auto" style={{width:"100%",maxWidth:640}}><source type="application/x-mpegURL" src="https://win.holol.com/live/quran/playlist.m3u8"/></video></div>);}
function Tafasir(){const [surahs,setSurahs]=useState([]);const [src,setSrc]=useState("");useEffect(()=>{fetch("https://www.mp3quran.net/api/v3/tafsir?tafsir=1&language=ar").then(r=>r.json()).then(d=>setSurahs(d.tafasir?.soar||[])).catch(()=>{});},[]);return(<div className="tafasir-wrap"><div className="tf-list">{surahs.map((t,i)=><p key={i} onClick={()=>setSrc(t.url)}>{t.name}</p>)}{surahs.length===0&&<p style={{color:"#999",padding:12,textAlign:"center"}}>جاري...</p>}</div><div className="tf-panel"><h2 className="tf-heading">تفسير الطبري</h2><audio src={src} controls preload="auto" autoPlay style={{width:"100%"}}/></div></div>);}
function Hadith(){
  const [books,setBooks]=useState([]);const [selBook,setSelBook]=useState(null);const [secs,setSecs]=useState(null);const [hadiths,setHadiths]=useState(null);const [meta,setMeta]=useState(null);const [range,setRange]=useState(null);
  useEffect(()=>{fetch("https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions.json").then(r=>r.json()).then(d=>setBooks(Object.values(d))).catch(()=>{});},[]);
  const open=book=>{const link=book.collection?.[0]?.link;if(!link)return;setSelBook(book);setSecs(null);setHadiths(null);fetch(link).then(r=>r.json()).then(d=>{setSecs(d.metadata?.sections||{});setMeta(d.metadata?.section_details||{});setHadiths(d.hadiths||[]);}).catch(()=>{});};
  const grades=g=>{if(!g?.length)return null;return(<div className="h-grades"><table className="g-table"><thead><tr><th>Grade</th><th>Scholar</th></tr></thead><tbody>{g.map((x,i)=><tr key={i}><td>{x.grade}</td><td>{x.name}</td></tr>)}</tbody></table></div>);};
  if(range&&hadiths){const[s,e]=range;return(<div><button className="back-btn" style={{marginBottom:10}} onClick={()=>setRange(null)}>← رجوع</button>{hadiths.slice(s,e).map((h,i)=><div key={i} className="h-box" data-num={s+i+1}><p className={`h-text${!h.grades?.length?" nb":""}`}>{h.text}</p>{grades(h.grades)}</div>)}</div>);}
  return(<div><h2 className="h-title">كتب الأحاديث</h2>{books.length===0&&<Loading/>}{books.slice(0,7).map((book,i)=><div key={i}><div className="h-book" onClick={()=>open(book)}>[{i+1}] {HADITH_BOOKS[i]||book.name} / {book.name}</div>{selBook===book&&secs&&<div className="h-sec-list">{Object.entries(secs).filter(([k])=>k!=="0").map(([k,v])=>{const d=meta[k];return(<div key={k} className="h-sec-item" onClick={()=>setRange([d?.hadithnumber_first,d?.hadithnumber_last])}><span>{v}</span><span style={{fontSize:10,opacity:.7}}>{d?.hadithnumber_first}–{d?.hadithnumber_last}</span></div>);})}</div>}</div>)}</div>);
}
function Azkar(){
  const S="https://ahegazy.github.io/muslimKit/json/azkar_sabah.json";const M="https://ahegazy.github.io/muslimKit/json/azkar_massa.json";const P="https://ahegazy.github.io/muslimKit/json/PostPrayer_azkar.json";
  const [local,setLocal]=useState(null);const [view,setView]=useState("list");const [title,setTitle]=useState("");const [items,setItems]=useState([]);
  useEffect(()=>{fetch("/JS/adhkar.json").then(r=>r.json()).then(setLocal).catch(()=>setLocal([]));},[]);
  const loadExt=(url,t)=>{fetch(url).then(r=>r.json()).then(res=>{setTitle(t);setItems(res.content?.map(c=>({text:c.zekr,count:c.repeat,bless:c.bless||""}))||[]);setView("content");}).catch(()=>{});};
  const loadLoc=item=>{setTitle(item.category);setItems(item.array.map(a=>({text:a.text,count:a.count,bless:""})));setView("content");};
  if(view==="content")return(<div className="azkar-wrap"><button className="back-btn" style={{marginBottom:10}} onClick={()=>setView("list")}>← رجوع</button><div className="az-head" style={{marginTop:10}}><h2>{title}</h2></div>{items.map((z,i)=><div key={i} className="zekr-box" data-num={i+1}><ul className="zekr-list"><li><span className="lbl">الذكر</span>{z.text}</li>{z.bless&&<li><span className="lbl">الفائدة</span>{z.bless}</li>}<li><span className="lbl">التكرار</span>{z.count}</li></ul></div>)}</div>);
  return(<div className="azkar-wrap"><div className="az-item" onClick={()=>loadExt(S,"أذكار الصباح")}>أذكار الصباح</div><div className="az-item" onClick={()=>loadExt(M,"أذكار المساء")}>أذكار المساء</div><div className="az-item" onClick={()=>loadExt(P,"أذكار بعد الصلاة")}>أذكار بعد الصلاة</div>{local?.slice(1).map((item,i)=><div key={i} className="az-item" onClick={()=>loadLoc(item)}>{item.category}</div>)}{local===null&&<Loading/>}</div>);
}
function QuranSearch(){
  const [q,setQ]=useState("");
  const [results,setResults]=useState([]);
  const [loading,setLoading]=useState(false);
  const [searched,setSearched]=useState(false);
  const [popup,setPopup]=useState(null);

  const search=async(term)=>{
    const txt=(term||q).trim();
    if(!txt)return;
    if(term)setQ(term);
    setLoading(true);setSearched(true);setResults([]);
    try{
      // Try Arabic search first
      const res=await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(txt)}/all/ar`);
      const d=await res.json();
      let matches=d.data?.matches||[];
      // If no results and query looks like English/transliteration, try English translation
      if(matches.length===0){
        const res2=await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(txt)}/all/en.sahih`);
        const d2=await res2.json();
        matches=d2.data?.matches||[];
      }
      setResults(matches);
    }catch{setResults([]);}
    finally{setLoading(false);}
  };

  // Popular searches
  const POPULAR=["الرحمن الرحيم","آية الكرسي","سبحان الله","يا أيها الناس","mercy","paradise","patience"];

  return(
    <div>
      <div className="search-bar">
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&search()}
          placeholder="ابحث بالعربية أو English..."/>
        <button onClick={()=>search()}><i className="fa-solid fa-search"/></button>
      </div>
      {!searched&&(
        <div style={{marginBottom:14}}>
          <div style={{fontSize:"var(--t-xs)",color:"var(--txm)",fontFamily:"Tajawal",marginBottom:8,textAlign:"center"}}>🔍 بحث سريع:</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center"}}>
            {POPULAR.map((p,i)=>(
              <button key={i} onClick={()=>search(p)} style={{
                background:"var(--item)",border:"1.5px solid var(--bdr)",borderRadius:20,
                padding:"4px 11px",fontSize:"var(--t-xs)",fontFamily:"Tajawal",
                color:"var(--ac)",cursor:"pointer",transition:".2s"
              }}>{p}</button>
            ))}
          </div>
        </div>
      )}
      {loading&&<Loading/>}
      {searched&&!loading&&results.length===0&&(
        <div className="s-none">
          <div>لم يتم العثور على نتائج</div>
          <div style={{fontSize:"var(--t-xs)",marginTop:6,color:"var(--txm)",fontFamily:"Tajawal"}}>
            حاول بكلمات أقصر أو بالعربية — مثال: "رحمن" بدلاً من "الرحمن الرحيم"
          </div>
        </div>
      )}
      {results.length>0&&(
        <div style={{marginBottom:8,fontSize:"var(--t-xs)",color:"var(--txm)",fontFamily:"Tajawal",textAlign:"center"}}>
          {results.length} نتيجة — اضغط على أي آية للتفسير والاستماع
        </div>
      )}
      {results.map((m,i)=>(
        <div key={i} className="s-result" onClick={()=>setPopup({text:m.text,surah:m.surah?.number,ayah:m.numberInSurah})} style={{cursor:"pointer"}}>
          {m.text}
          <div className="s-meta">سورة {m.surah?.name||m.surah?.englishName} — الآية {m.numberInSurah}</div>
        </div>
      ))}
      {popup&&<TafsirPopup ayah={popup.text} surahNum={popup.surah} ayahNum={popup.ayah} onClose={()=>setPopup(null)}/>}
    </div>
  );
}
function Tasbih(){
  const [pi,setPi]=useState(()=>LS.get("t_idx",0));const [counts,setCounts]=useState(()=>LS.get("t_counts",TASBIH_PHRASES.map(()=>0)));
  const phrase=TASBIH_PHRASES[pi];const count=counts[pi]||0;const goal=phrase.goal;
  const tap=()=>{const nc=[...counts];nc[pi]=(nc[pi]||0)+1;setCounts(nc);LS.set("t_counts",nc);if(nc[pi]%goal===0&&navigator.vibrate)navigator.vibrate(100);};
  const reset=()=>{const nc=[...counts];nc[pi]=0;setCounts(nc);LS.set("t_counts",nc);};
  const sel=i=>{setPi(i);LS.set("t_idx",i);};
  return(<div className="tasbih-wrap"><div className="tasbih-phrases">{TASBIH_PHRASES.map((p,i)=><button key={i} className={`t-phrase${pi===i?" active":""}`} onClick={()=>sel(i)}>{p.ar}</button>)}</div><div className="t-name">{phrase.ar}</div><div className="t-count">{count}</div><div className="t-info">الهدف: {goal} — الجولة: {Math.floor(count/goal)+1}</div><div className="t-bar-w"><div className="t-bar" style={{width:`${Math.min(100,((count%goal)/goal)*100)}%`}}/></div><button className="t-btn" onClick={tap}>+</button><button className="t-reset" onClick={reset}>إعادة التعيين</button></div>);
}

// ─── Prayer Times (with notification support) ─────────────────────────────────
function PrayerTimes(){
  const [times,setTimes]=useState(null);const [city,setCity]=useState(null);const [err,setErr]=useState(null);const [loading,setLoading]=useState(false);const [notifOn,setNotifOn]=useState(LS.get("notif",false));
  useEffect(()=>{
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async pos=>{
      try{
        const{latitude:lat,longitude:lng}=pos.coords;
        const gc=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
        const gd=await gc.json();setCity(gd.address?.city||gd.address?.town||gd.address?.village||"موقعك");
        const d=new Date();const ds=`${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`;
        const r=await fetch(`https://api.aladhan.com/v1/timings/${ds}?latitude=${lat}&longitude=${lng}&method=4`);
        const rd=await r.json();setTimes(rd.data?.timings);
      }catch{setErr("تعذّر جلب مواقيت الصلاة");}finally{setLoading(false);}
    },()=>{setErr("يرجى السماح بالوصول إلى الموقع");setLoading(false);});
  },[]);
  const enableNotifications=async()=>{
    if(!("Notification" in window)){alert("متصفحك لا يدعم الإشعارات");return;}
    const perm=await Notification.requestPermission();
    if(perm==="granted"){setNotifOn(true);LS.set("notif",true);scheduleNotifications(times);}
    else{alert("لم يتم السماح بالإشعارات");}
  };
  const scheduleNotifications=(t)=>{
    if(!t)return;
    PRAYERS.forEach(p=>{
      const time=t[p.key];if(!time)return;
      const[h,m]=time.split(":").map(Number);
      const now=new Date();const prayerTime=new Date();prayerTime.setHours(h,m,0,0);
      const diff=prayerTime-now-5*60*1000; // 5 min before
      if(diff>0)setTimeout(()=>new Notification(`حان وقت ${p.ar}`,{body:`وقت ${p.ar} الساعة ${time}`,icon:"/Images/faviconLogo.jpg"}),diff);
    });
  };
  const getNext=()=>{if(!times)return null;const now=new Date();const nm=now.getHours()*60+now.getMinutes();for(const p of PRAYERS){const t=times[p.key];if(!t)continue;const[h,m]=t.split(":").map(Number);if(h*60+m>nm)return p.key;}return PRAYERS[0].key;};
  const next=getNext();
  if(loading)return<div className="loading" style={{fontSize:12,padding:10}}><i className="fa-solid fa-spinner fa-spin"/> جاري تحديد الموقع...</div>;
  if(err)return<div style={{background:"rgba(255,255,255,.1)",borderRadius:8,padding:"8px 12px",marginBottom:12,fontSize:12,color:"#fff",textAlign:"center",fontFamily:"Tajawal"}}>{err}</div>;
  if(!times)return null;
  return(
    <div className="pt-card">
      <h3>🕌 مواقيت الصلاة</h3>
      <div className="pt-grid">{PRAYERS.map(p=><div key={p.key} className={`pt-item${next===p.key?" next":""}`}><div className="pt-name">{p.ar}</div><div className="pt-time">{formatTime(times[p.key])}</div></div>)}</div>
      {city&&<div className="pt-loc">📍 {city}</div>}
      <button className={`notif-btn${notifOn?" active":""}`} onClick={enableNotifications}>
        {notifOn?"🔔 الإشعارات مفعّلة":"🔕 تفعيل إشعارات الصلاة"}
      </button>
    </div>
  );
}

// ─── Qibla ────────────────────────────────────────────────────────────────────
function Qibla(){
  const [angle,setAngle]=useState(null);const [compass,setCompass]=useState(0);const [err,setErr]=useState(null);const [loading,setLoading]=useState(false);
  useEffect(()=>{
    setLoading(true);
    navigator.geolocation.getCurrentPosition(pos=>{setAngle(calcQiblaAngle(pos.coords.latitude,pos.coords.longitude));setLoading(false);},()=>{setErr("يرجى السماح بالوصول إلى الموقع");setLoading(false);});
    const h=e=>{const heading=e.webkitCompassHeading??e.alpha;if(heading!=null)setCompass(heading);};
    if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission!=="function")window.addEventListener("deviceorientation",h,true);
    return()=>window.removeEventListener("deviceorientation",h,true);
  },[]);
  const requestIOS=async()=>{try{if((await DeviceOrientationEvent.requestPermission())==="granted")window.addEventListener("deviceorientation",e=>{const h=e.webkitCompassHeading??e.alpha;if(h!=null)setCompass(h);},true);}catch{}};
  if(loading)return<div className="loading"><i className="fa-solid fa-spinner fa-spin"/> جاري تحديد موقعك...</div>;
  return(
    <div className="qibla-wrap">
      <h3>🧭 اتجاه القبلة</h3>
      <p className="qibla-sub">ادر هاتفك حتى تتجه الإبرة نحو الكعبة المشرفة</p>
      {err?<p className="qibla-err">{err}</p>:(
        <>
          <div className="qibla-compass-outer">
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <div style={{position:"relative",width:"100%",height:"100%",transform:`rotate(${-compass}deg)`,transition:"transform .4s ease"}}>
                <span className="qibla-n">N</span><span className="qibla-s">S</span><span className="qibla-e">W</span><span className="qibla-w">E</span>
                <div style={{position:"absolute",width:5,borderRadius:3,top:"12%",bottom:"50%",left:"calc(50% - 2.5px)",background:"linear-gradient(to bottom,#ef4444,#ef4444cc)"}}/>
              </div>
            </div>
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>
              <div style={{position:"relative",width:"100%",height:"100%",transform:`rotate(${(angle??0)-compass}deg)`,transition:"transform .4s ease"}}>
                <div style={{position:"absolute",width:5,borderRadius:3,top:"14%",bottom:"50%",left:"calc(50% - 2.5px)",background:"linear-gradient(to bottom,var(--ac),var(--ac)88)"}}/>
              </div>
            </div>
            <div className="qibla-center"/>
          </div>
          {angle!=null&&<><div className="qibla-deg">{Math.round(angle)}° من الشمال</div><span className="qibla-kaaba">🕋</span></>}
          <p className="qibla-hint" style={{marginTop:8}}>🔴 شمال &nbsp;|&nbsp; 🟢 القبلة</p>
          {typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"&&<button className="back-btn" style={{marginTop:12}} onClick={requestIOS}>السماح بالبوصلة (iOS)</button>}
        </>
      )}
    </div>
  );
}

// ─── Adhan Player ────────────────────────────────────────────────────────────
// Global audio ref so azan keeps playing across tab switches
const _azanAudio = typeof window !== 'undefined' ? new Audio() : null;

function AdhanPlayer(){
  const [playingId, setPlayingId] = useState(null);
  const [vol, setVol] = useState(1.0);
  const [errId, setErrId] = useState(null);
  const [notifOn, setNotifOn] = useState(()=>LS.get("azan_notif", false));
  const [notifStatus, setNotifStatus] = useState(""); // feedback message
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [city, setCity] = useState("");

  // Fetch prayer times for notifications
  useEffect(()=>{
    if(!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async pos=>{
      try{
        const{latitude:lat,longitude:lng}=pos.coords;
        const gc=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
        const gd=await gc.json();
        setCity(gd.address?.city||gd.address?.town||gd.address?.village||"");
        const d=new Date();
        const ds=`${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`;
        const r=await fetch(`https://api.aladhan.com/v1/timings/${ds}?latitude=${lat}&longitude=${lng}&method=4`);
        const rd=await r.json();
        setPrayerTimes(rd.data?.timings);
      }catch{}
    },()=>{});
  },[]);

  // Schedule notifications + auto-play azan at prayer time
  useEffect(()=>{
    if(!notifOn || !prayerTimes) return;
    const PRAYERS = [
      {key:"Fajr",    ar:"الفجر"},
      {key:"Dhuhr",   ar:"الظهر"},
      {key:"Asr",     ar:"العصر"},
      {key:"Maghrib", ar:"المغرب"},
      {key:"Isha",    ar:"العشاء"},
    ];
    const timers = [];
    PRAYERS.forEach(p=>{
      const t = prayerTimes[p.key];
      if(!t) return;
      const [h,m] = t.split(":").map(Number);
      const now = new Date();
      const pTime = new Date(); pTime.setHours(h,m,0,0);

      // 5-min warning
      const warn5 = pTime - now - 5*60*1000;
      if(warn5 > 0){
        const tid5 = setTimeout(()=>{
          // Show notification
          if(Notification.permission==="granted"){
            new Notification(`🕌 ${p.ar} بعد 5 دقائق`, {
              body:`سيحين وقت صلاة ${p.ar} الساعة ${t}`,
              icon:"/Images/faviconLogo.jpg",
              tag:`warn_${p.key}`,
            });
          }
          // Also show in-app alert via custom event
          document.dispatchEvent(new CustomEvent("prayerWarning",{detail:{prayer:p.ar, time:t, mins:5}}));
        }, warn5);
        timers.push(tid5);
      }

      // On prayer time — play azan + notification
      const onTime = pTime - now;
      if(onTime > 0 && onTime < 24*60*60*1000){
        const tid = setTimeout(()=>{
          // Notification
          if(Notification.permission==="granted"){
            new Notification(`🕌 حان وقت صلاة ${p.ar}`, {
              body:`الآن ${t} — ${city}`,
              icon:"/Images/faviconLogo.jpg",
              tag:`azan_${p.key}`,
            });
          }
          document.dispatchEvent(new CustomEvent("prayerWarning",{detail:{prayer:p.ar, time:t, mins:0}}));
          // Auto-play adhan 1 (Mecca)
          if(_azanAudio){
            _azanAudio.src = ADHANS[0].url;
            _azanAudio.volume = vol;
            _azanAudio.play().catch(()=>{});
            setPlayingId(1);
          }
        }, onTime);
        timers.push(tid);
      }
    });
    return ()=>timers.forEach(clearTimeout);
  },[notifOn, prayerTimes, vol, city]);

  const enableNotif = async ()=>{
    if(!("Notification" in window)){
      setNotifStatus("متصفحك لا يدعم الإشعارات"); return;
    }
    const perm = await Notification.requestPermission();
    if(perm==="granted"){
      setNotifOn(true); LS.set("azan_notif",true);
      setNotifStatus("✅ سيتم تذكيرك قبل كل صلاة بـ 5 دقائق");
    } else {
      setNotifStatus("❌ لم يتم السماح بالإشعارات — تحقق من إعدادات المتصفح");
    }
  };

  const play=(a)=>{
    if(!_azanAudio) return;
    setErrId(null);
    if(playingId===a.id){ _azanAudio.pause(); setPlayingId(null); return; }
    _azanAudio.src = a.url;
    _azanAudio.volume = vol;
    _azanAudio.load();
    _azanAudio.play().catch(()=>setErrId(a.id));
    setPlayingId(a.id);
  };

  useEffect(()=>{ if(_azanAudio) _azanAudio.volume=vol; },[vol]);
  useEffect(()=>{
    if(!_azanAudio) return;
    const h=()=>setPlayingId(null);
    _azanAudio.addEventListener("ended",h);
    return()=>_azanAudio.removeEventListener("ended",h);
  },[]);

  const PRAYERS_DISPLAY = [
    {key:"Fajr",ar:"الفجر",icon:"🌙"},
    {key:"Dhuhr",ar:"الظهر",icon:"☀️"},
    {key:"Asr",ar:"العصر",icon:"🌤"},
    {key:"Maghrib",ar:"المغرب",icon:"🌅"},
    {key:"Isha",ar:"العشاء",icon:"🌙"},
  ];

  return(
    <div className="adhan-wrap">
      <h3>الأذان</h3>
      <p style={{fontSize:"var(--t-xs)",color:"var(--txm)",fontFamily:"Tajawal",marginBottom:14}}>
        استمع للأذان — الأذان يستمر حتى لو انتقلت لصفحة أخرى
      </p>

      {/* Prayer times mini-bar */}
      {prayerTimes && (
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14,background:"var(--item)",borderRadius:10,padding:"10px 12px"}}>
          {PRAYERS_DISPLAY.map(p=>(
            <div key={p.key} style={{flex:"1 1 70px",minWidth:70,textAlign:"center",fontFamily:"Tajawal",padding:"4px 2px"}}>
              <div style={{fontSize:"var(--t-xs)",color:"var(--txm)"}}>{p.icon} {p.ar}</div>
              <div style={{fontSize:"var(--t-sm)",color:"var(--ac)",fontWeight:700}}>{prayerTimes[p.key]||"--"}</div>
            </div>
          ))}
          {city&&<div style={{width:"100%",fontSize:10,color:"var(--txm)",fontFamily:"Tajawal",textAlign:"center",marginTop:4}}>📍 {city}</div>}
        </div>
      )}

      {/* Notification toggle */}
      <div style={{background:"var(--item)",borderRadius:10,padding:"12px 14px",marginBottom:14,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
        <div>
          <div style={{fontFamily:"Tajawal",fontSize:"var(--t-sm)",color:"var(--tx)",fontWeight:600}}>🔔 تذكير بمواقيت الصلاة</div>
          <div style={{fontFamily:"Tajawal",fontSize:10,color:"var(--txm)",marginTop:2}}>تنبيه قبل كل صلاة بـ 5 دقائق + تشغيل الأذان تلقائياً</div>
        </div>
        {notifOn ? (
          <button onClick={()=>{setNotifOn(false);LS.set("azan_notif",false);setNotifStatus("تم إيقاف التذكيرات");}} style={{background:"#e11d48",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",fontFamily:"Tajawal",fontSize:"var(--t-xs)",cursor:"pointer"}}>
            إيقاف التذكيرات
          </button>
        ) : (
          <button onClick={enableNotif} style={{background:"var(--ac)",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",fontFamily:"Tajawal",fontSize:"var(--t-xs)",cursor:"pointer"}}>
            تفعيل التذكيرات
          </button>
        )}
      </div>
      {notifStatus&&<div style={{fontSize:"var(--t-xs)",fontFamily:"Tajawal",color:"var(--ac)",marginBottom:10,textAlign:"center"}}>{notifStatus}</div>}

      {/* Volume control */}
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,flexWrap:"wrap",background:"var(--item)",borderRadius:8,padding:"8px 12px"}}>
        <span style={{fontSize:"var(--t-xs)",fontFamily:"Tajawal",color:"var(--txm)"}}>🔊 الصوت</span>
        <input type="range" min={0} max={1} step={.05} value={vol}
          onChange={e=>setVol(+e.target.value)}
          style={{flex:1,maxWidth:180,accentColor:"var(--ac)"}}/>
        <span style={{fontSize:"var(--t-xs)",color:"var(--ac)",fontFamily:"Tajawal",minWidth:32}}>{Math.round(vol*100)}%</span>
      </div>

      {/* Adhan cards */}
      <div className="adhan-grid">
        {ADHANS.map(a=>(
          <div key={a.id} className={`adhan-card${playingId===a.id?" playing":""}`} onClick={()=>play(a)}>
            <div className="adhan-card-name">{a.name}</div>
            <div className="adhan-card-sub">{a.sub}</div>
            {errId===a.id&&<div style={{fontSize:10,color:"#e55"}}>تعذّر التشغيل</div>}
            <button className="adhan-play-btn" onClick={e=>{e.stopPropagation();play(a);}}>
              <i className={`fa-solid ${playingId===a.id?"fa-stop":"fa-play"}`}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Global prayer warning toast ─────────────────────────────────────────────
function PrayerWarningToast(){
  const [warn,setWarn]=useState(null);
  useEffect(()=>{
    const h=e=>{ setWarn(e.detail); setTimeout(()=>setWarn(null),8000); };
    document.addEventListener("prayerWarning",h);
    return()=>document.removeEventListener("prayerWarning",h);
  },[]);
  if(!warn) return null;
  const isNow = warn.mins===0;
  return(
    <div style={{
      position:"fixed",top:70,left:"50%",transform:"translateX(-50%)",
      background: isNow ? "var(--ac)" : "#1e293b",
      color:"#fff",borderRadius:14,padding:"12px 20px",
      fontFamily:"Tajawal",fontSize:"var(--t-sm)",
      zIndex:9000,boxShadow:"0 6px 24px rgba(0,0,0,.4)",
      display:"flex",alignItems:"center",gap:10,
      animation:"slideDown .4s ease",textAlign:"center",direction:"rtl",
      minWidth:240,justifyContent:"center",
    }}>
      🕌 {isNow ? `حان وقت صلاة ${warn.prayer} — ${warn.time}` : `صلاة ${warn.prayer} بعد 5 دقائق — ${warn.time}`}
    </div>
  );
}


// ─── NEW: Reading Tracker ─────────────────────────────────────────────────────
function ReadingTracker(){
  const [readDays,setReadDays]=useState(()=>LS.get("read_days",{}));
  const [goal,setGoal]=useState(()=>LS.get("read_goal",1));
  const [todayPages,setTodayPages]=useState(()=>LS.get("read_today_pages",{date:"",count:0}));
  const today=todayKey();
  const todayRead=readDays[today]||0;
  const todayDone=todayRead>=goal;

  // Streak calc
  const calcStreak=()=>{
    let streak=0;const d=new Date();
    while(true){const k=`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;if(!readDays[k])break;streak++;d.setDate(d.getDate()-1);}
    return streak;
  };
  const totalDays=Object.keys(readDays).filter(k=>readDays[k]>=goal).length;
  const streak=calcStreak();

  const logPage=()=>{
    const rd={...readDays,[today]:(readDays[today]||0)+1};
    setReadDays(rd);LS.set("read_days",rd);
  };

  // Calendar — last 35 days
  const calDays=[];
  const now=new Date();
  const firstDay=new Date(now);firstDay.setDate(firstDay.getDate()-34);
  const startDow=firstDay.getDay();
  for(let i=0;i<startDow;i++)calDays.push(null);
  for(let i=0;i<35;i++){const d=new Date(firstDay);d.setDate(d.getDate()+i);calDays.push(d);}

  const todayProgress=Math.min(100,(todayRead/goal)*100);

  return(
    <div className="tracker-wrap">
      <div className="tracker-stats">
        <div className="tracker-stat"><div className="tracker-stat-num">{streak}</div><div className="tracker-stat-lbl">🔥 يوم متواصل</div></div>
        <div className="tracker-stat"><div className="tracker-stat-num">{todayRead}</div><div className="tracker-stat-lbl">📖 صفحات اليوم</div></div>
        <div className="tracker-stat"><div className="tracker-stat-num">{totalDays}</div><div className="tracker-stat-lbl">⭐ أيام مكتملة</div></div>
      </div>

      {streak>=3&&<span className="tracker-streak-fire">🔥</span>}

      <div className="tracker-goal-row">
        <label>هدف يومي (صفحات)</label>
        <input type="number" min={1} max={50} value={goal} onChange={e=>{const v=Math.max(1,+e.target.value);setGoal(v);LS.set("read_goal",v);}}/>
      </div>

      <div className="tracker-progress-lbl">{todayRead} / {goal} صفحات اليوم {todayDone?"✅":""}</div>
      <div className="tracker-bar-wrap"><div className="tracker-bar" style={{width:`${todayProgress}%`}}/></div>

      <button className="tracker-log-btn" onClick={logPage}>+ تسجيل صفحة مقروءة</button>

      <div style={{fontSize:"var(--t-xs)",color:"var(--txm)",fontFamily:"Tajawal",marginBottom:8,textAlign:"center"}}>تقويم القراءة — آخر 5 أسابيع</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:4}}>
        {DAY_NAMES_AR.map(d=><div key={d} style={{fontSize:9,color:"var(--txm)",fontFamily:"Tajawal",textAlign:"center"}}>{d}</div>)}
      </div>
      <div className="tracker-calendar">
        {calDays.map((d,i)=>{
          if(!d)return<div key={i} className="cal-day empty"/>;
          const k=`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
          const isToday=k===today;const didRead=(readDays[k]||0)>=goal;
          return<div key={i} className={`cal-day${didRead?" read":""}${isToday?" today":""}`} title={`${d.getDate()} ${MONTH_NAMES_AR[d.getMonth()]}${didRead?" ✓":""}`}>{d.getDate()}</div>;
        })}
      </div>
      <div style={{fontSize:"var(--t-xs)",color:"var(--txm)",fontFamily:"Tajawal",textAlign:"center",marginTop:6}}>
        🟦 يوم مكتمل &nbsp;|&nbsp; ⬜ لم تُقرأ
      </div>
    </div>
  );
}

// ─── NEW: Ramadan Schedule ────────────────────────────────────────────────────
function RamadanSchedule(){
  const [times,setTimes]=useState(null);const [city,setCity]=useState(null);const [loading,setLoading]=useState(false);const [err,setErr]=useState(null);const [schedule,setSchedule]=useState([]);const [countdown,setCountdown]=useState(null);

  // Ramadan 2025 — approximate start (1 Ramadan 1446H)
  const RAMADAN_START=new Date("2025-03-01");
  const RAMADAN_END  =new Date("2025-03-30");
  const today=new Date();
  const inRamadan=today>=RAMADAN_START&&today<=RAMADAN_END;
  const dayOfRamadan=inRamadan?Math.floor((today-RAMADAN_START)/(1000*60*60*24))+1:0;

  // Countdown to next Ramadan
  useEffect(()=>{
    const next=new Date("2026-02-18"); // approximate 1446→1447
    const tick=()=>{const diff=next-new Date();if(diff>0){const d=Math.floor(diff/(1000*60*60*24));const h=Math.floor((diff%(1000*60*60*24))/(1000*60*60));const m=Math.floor((diff%(1000*60*60))/(1000*60));const s=Math.floor((diff%1000*60)/1000);setCountdown({d,h,m,s});}};
    tick();const t=setInterval(tick,1000);return()=>clearInterval(t);
  },[]);

  useEffect(()=>{
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async pos=>{
      try{
        const{latitude:lat,longitude:lng}=pos.coords;
        const gc=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
        const gd=await gc.json();setCity(gd.address?.city||gd.address?.town||"موقعك");
        // Fetch today's times
        const d=today;const ds=`${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`;
        const r=await fetch(`https://api.aladhan.com/v1/timings/${ds}?latitude=${lat}&longitude=${lng}&method=4`);
        const rd=await r.json();setTimes(rd.data?.timings);
        // Fetch full Ramadan calendar
        const cal=await fetch(`https://api.aladhan.com/v1/calendar/2025/3?latitude=${lat}&longitude=${lng}&method=4`);
        const cald=await cal.json();
        setSchedule(cald.data||[]);
      }catch{setErr("تعذّر جلب البيانات");}finally{setLoading(false);}
    },()=>{setErr("يرجى السماح بالوصول إلى الموقع");setLoading(false);});
  },[]);

  if(loading)return<Loading/>;

  const suhoor=times?.Fajr;const iftar=times?.Maghrib;

  return(
    <div className="ramadan-wrap">
      <div className="ramadan-banner">
        <h2>رمضان كريم 🌙</h2>
        {inRamadan?<p>اليوم {dayOfRamadan} من رمضان</p>:<p>العد التنازلي لرمضان القادم</p>}
      </div>

      {!inRamadan&&countdown&&(
        <div className="ramadan-countdown">
          <div className="rc-box"><div className="rc-num">{countdown.d}</div><div className="rc-lbl">يوم</div></div>
          <div className="rc-box"><div className="rc-num">{countdown.h}</div><div className="rc-lbl">ساعة</div></div>
          <div className="rc-box"><div className="rc-num">{countdown.m}</div><div className="rc-lbl">دقيقة</div></div>
          <div className="rc-box"><div className="rc-num">{countdown.s}</div><div className="rc-lbl">ثانية</div></div>
        </div>
      )}

      {times&&(
        <div className="ramadan-times-grid">
          <div className="ramadan-time-card">
            <div className="rtc-icon">🌅</div>
            <div className="rtc-label">السحور (قبل الفجر)</div>
            <div className="rtc-time">{formatTime(suhoor)}</div>
          </div>
          <div className="ramadan-time-card">
            <div className="rtc-icon">🌄</div>
            <div className="rtc-label">الإفطار (المغرب)</div>
            <div className="rtc-time">{formatTime(iftar)}</div>
          </div>
        </div>
      )}
      {city&&<div className="location-note">📍 {city}</div>}

      {err&&<div className="pt-note" style={{color:"var(--txm)"}}>{err}</div>}

      {schedule.length>0&&(
        <>
          <div style={{fontFamily:"Tajawal",fontSize:"var(--t-sm)",color:"var(--txm)",marginBottom:8,marginTop:14}}>جدول رمضان كامل — مارس 2025</div>
          <div className="ramadan-days-list">
            {schedule.map((day,i)=>{
              const isToday=inRamadan&&i===dayOfRamadan-1;
              return(
                <div key={i} className={`ramadan-day-row${isToday?" today-row":""}`}>
                  <span className="rdr-num">{i+1}</span>
                  <span>{day.date?.readable}</span>
                  <span>🌅 {formatTime(day.timings?.Fajr)}</span>
                  <span>🌄 {formatTime(day.timings?.Maghrib)}</span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────

// ─── متشابهات القرآن الكريم ──────────────────────────────────────────────────
// Searches Quran text for similar/repeated phrases across surahs.
// Uses the alquran.cloud search API to find all occurrences of a phrase.
function Mutashabihat() {
  const [q, setQ] = useState("");
  const [inputQ, setInputQ] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(null);
  const [history, setHistory] = useState([]); // breadcrumb stack

  const EXAMPLES = [
    "إن الله غفور رحيم",
    "إن الله على كل شيء قدير",
    "والله بما تعملون خبير",
    "يا أيها الذين آمنوا",
    "سبحان الله",
    "الله أكبر",
  ];

  const doSearch = async (term) => {
    const text = term.trim();
    if (!text) return;
    setInputQ(text);
    setLoading(true);
    setResults(null);
    try {
      const r = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(text)}/all/ar`);
      const d = await r.json();
      const matches = d.data?.matches || [];
      setResults({ term: text, matches });
      setQ(text);
    } catch {
      setResults({ term: text, matches: [] });
    } finally {
      setLoading(false);
    }
  };

  // When user clicks an ayah → find its similar occurrences
  // We pick the most DISTINCTIVE phrase (words 2–5, skipping opening words like "إن","و","لا")
  const COMMON_OPENERS = new Set(["إن","إنّ","وَ","و","لا","قُل","قل","يا","ما","هو","هي","أن","الَّذِينَ","الذين"]);
  const findSimilar = (ayahText) => {
    const words = ayahText.trim().split(/\s+/).filter(w => !COMMON_OPENERS.has(w.replace(/[ًٌٍَُِّْ]/g,"")));
    // Take 4 distinctive words from middle of the filtered list
    const start = Math.min(1, Math.max(0, Math.floor(words.length/4)));
    const phrase = words.slice(start, start+4).join(" ");
    if(phrase.split(/\s+/).length < 2){ 
      // fallback to first 4 words of original
      const fb = ayahText.trim().split(/\s+/).slice(1,5).join(" ");
      setHistory(h=>[...h,{q,results}]);
      doSearch(fb);
      return;
    }
    setHistory(h=>[...h,{q,results}]);
    doSearch(phrase);
  };

  const goBack = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory(h => h.slice(0, -1));
    setInputQ(prev.q);
    setQ(prev.q);
    setResults(prev.results);
  };

  // Group results by surah
  const grouped = {};
  (results?.matches || []).forEach(m => {
    const sn = m.surah?.name || "غير محدد";
    if (!grouped[sn]) grouped[sn] = [];
    grouped[sn].push(m);
  });

  return (
    <div className="mutashabihat-wrap">
      {/* Header banner */}
      <div style={{
        background: "linear-gradient(135deg,var(--ac),var(--ac2))",
        borderRadius: 12, padding: "14px 16px", color: "#fff",
        marginBottom: 14, textAlign: "center"
      }}>
        <div style={{fontSize:"clamp(17px,5vw,22px)",fontFamily:"'Amiri',serif",fontWeight:700,marginBottom:3}}>
          متشابهات القرآن الكريم
        </div>
        <div style={{fontSize:"var(--t-xs)",opacity:.9,fontFamily:"'Tajawal',sans-serif"}}>
          ابحث عن الآيات المتشابهة والمتكررة — اضغط على أي آية لعرض تشابهاتها
        </div>
      </div>

      {/* Search bar */}
      <div className="ms-search">
        <input
          value={inputQ}
          onChange={e => setInputQ(e.target.value)}
          onKeyDown={e => e.key === "Enter" && doSearch(inputQ)}
          placeholder="اكتب عبارة قرآنية..."
        />
        <button onClick={() => doSearch(inputQ)}>
          <i className="fa-solid fa-search" /> بحث
        </button>
      </div>

      {/* Back button + breadcrumb */}
      {history.length > 0 && (
        <button onClick={goBack} style={{
          display:"flex",alignItems:"center",gap:6,
          background:"var(--item)",border:"1px solid var(--bdr)",
          borderRadius:8,padding:"6px 12px",
          fontSize:"var(--t-xs)",fontFamily:"'Tajawal',sans-serif",
          color:"var(--ac)",cursor:"pointer",marginBottom:10,transition:".2s"
        }}>
          ← رجوع للبحث السابق: "{history[history.length-1]?.q}"
        </button>
      )}

      {/* Example chips — always shown when no results */}
      {!results && !loading && (
        <div style={{marginBottom:14}}>
          <div style={{fontSize:"var(--t-xs)",color:"var(--txm)",fontFamily:"'Tajawal',sans-serif",marginBottom:8,textAlign:"center"}}>
            📌 اضغط على مثال للبحث:
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center"}}>
            {EXAMPLES.map((ex, i) => (
              <button key={i} onClick={() => doSearch(ex)} style={{
                background:"var(--item)",color:"var(--ac)",
                border:"1.5px solid var(--ac)",borderRadius:20,
                padding:"5px 13px",fontSize:"var(--t-xs)",
                fontFamily:"'Amiri',serif",cursor:"pointer",transition:".2s"
              }}>
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && <Loading />}

      {/* No results */}
      {results && !loading && results.matches.length === 0 && (
        <div className="ms-empty">لم يتم العثور على نتائج لـ "{results.term}"</div>
      )}

      {/* Results */}
      {results && results.matches.length > 0 && (
        <>
          {/* Summary row */}
          <div style={{
            background:"var(--item)",borderRadius:8,padding:"9px 14px",
            marginBottom:12,display:"flex",alignItems:"center",
            justifyContent:"space-between",flexWrap:"wrap",gap:6
          }}>
            <span style={{fontFamily:"'Tajawal',sans-serif",fontSize:"var(--t-sm)",color:"var(--ac)",fontWeight:700}}>
              🔍 "{results.term}" — {results.matches.length} موضع في {Object.keys(grouped).length} سورة
            </span>
            <button onClick={() => { setResults(null); setInputQ(""); setQ(""); setHistory([]); }} style={{
              background:"transparent",border:"1px solid var(--bdr)",
              borderRadius:6,padding:"3px 10px",
              fontSize:"var(--t-xs)",fontFamily:"'Tajawal',sans-serif",
              color:"var(--txm)",cursor:"pointer"
            }}>
              ✕ مسح
            </button>
          </div>

          {/* Grouped by surah */}
          {Object.entries(grouped).map(([surahName, ayahs]) => (
            <div key={surahName} className="ms-result-group">
              <div className="ms-group-title">
                📖 {surahName} — {ayahs.length} موضع
              </div>
              {ayahs.map((m, i) => (
                <div key={i} className="ms-card">
                  {/* Ayah text */}
                  <div className="ms-card-text" dir="rtl">
                    {m.text} <AyahNum n={m.numberInSurah} />
                  </div>
                  <div className="ms-card-meta" style={{marginBottom:9}}>
                    سورة {surahName} — الآية {m.numberInSurah}
                    {m.juz?.number ? ` — الجزء ${m.juz.number}` : ""}
                  </div>
                  {/* Two actions: find similar OR open tafsir */}
                  <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                    <button
                      onClick={() => findSimilar(m.text)}
                      style={{
                        background:"var(--ac)",color:"#fff",border:"none",
                        borderRadius:7,padding:"5px 13px",
                        fontSize:"var(--t-xs)",fontFamily:"'Tajawal',sans-serif",
                        cursor:"pointer",transition:".2s",display:"flex",alignItems:"center",gap:5
                      }}
                    >
                      🔍 اعرض متشابهاتها
                    </button>
                    <button
                      onClick={() => setPopup({text:m.text, surah:m.surah?.number, ayah:m.numberInSurah})}
                      style={{
                        background:"var(--item)",color:"var(--tx)",
                        border:"1.5px solid var(--bdr)",
                        borderRadius:7,padding:"5px 13px",
                        fontSize:"var(--t-xs)",fontFamily:"'Tajawal',sans-serif",
                        cursor:"pointer",transition:".2s",display:"flex",alignItems:"center",gap:5
                      }}
                    >
                      📖 تفسير / استماع
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </>
      )}

      {/* Tafsir/Listen/Translate popup */}
      {popup && (
        <TafsirPopup
          ayah={popup.text}
          surahNum={popup.surah}
          ayahNum={popup.ayah}
          onClose={() => setPopup(null)}
        />
      )}
    </div>
  );
}


export default function App(){
  const [tab,setTab]=useState(0);const [navOpen,setNavOpen]=useState(false);const [showScroll,setShowScroll]=useState(false);
  const [dark,setDark]=useState(()=>LS.get("darkMode",false));const [themeId,setThemeId]=useState(()=>LS.get("themeId","blue"));
  const [showThemes,setShowThemes]=useState(false);const [offline,setOffline]=useState(!navigator.onLine);
  const theme=THEMES.find(t=>t.id===themeId)||THEMES[0];
  useEffect(()=>{LS.set("darkMode",dark);},[dark]);useEffect(()=>{LS.set("themeId",themeId);},[themeId]);
  useEffect(()=>{const h=()=>setShowScroll(window.scrollY>400);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h);},[]);
  useEffect(()=>{if(!showThemes)return;const h=e=>{if(!e.target.closest(".theme-panel")&&!e.target.closest(".hdr-btn"))setShowThemes(false);};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h);},[showThemes]);
  useEffect(()=>{const on=()=>setOffline(false);const off=()=>setOffline(true);window.addEventListener("online",on);window.addEventListener("offline",off);return()=>{window.removeEventListener("online",on);window.removeEventListener("offline",off);};},[]);
  const SECTIONS=[<QuranParts/>,<Surahs/>,<Pages/>,<Sajda/>,<AudioSection/>,<Radio/>,<Live/>,<Tafasir/>,<Hadith/>,<Azkar/>,<QuranSearch/>,<Tasbih/>,<PrayerTimes/>,<Qibla/>,<AdhanPlayer/>,<ReadingTracker/>,<RamadanSchedule/>,<Mutashabihat/>];
  return(
    <>
      <style>{buildStyles(theme,dark)}</style>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
      {offline&&<div className="offline-toast">⚡ وضع عدم الاتصال — المحتوى المحفوظ متاح</div>}
      <PrayerWarningToast/>
      <PWAInstallBanner/>
      <header className="app-header">
        <div className="header-inner">
          <a className="logo" onClick={()=>setTab(0)}>الْقُرْآن الْكَرِيْم</a>
          <div className="header-right">
            <button className="hdr-btn" onClick={()=>setShowThemes(s=>!s)}><span className="ico">🎨</span><span className="lbl"> الألوان</span></button>
            <button className="hdr-btn" onClick={()=>setDark(d=>!d)}><span className="ico">{dark?"☀️":"🌙"}</span><span className="lbl">{dark?" فاتح":" داكن"}</span></button>
            {showThemes&&(
              <div className="theme-panel">
                <h3>اختر لون التطبيق</h3>
                <div className="theme-swatches">{THEMES.map(t=><div key={t.id} className={`swatch${themeId===t.id?" active":""}`} style={{background:t.accent}} onClick={()=>{setThemeId(t.id);setShowThemes(false);}}>{themeId===t.id&&<span className="swatch-check">✓</span>}</div>)}</div>
                <div className="theme-labels">{THEMES.map(t=><button key={t.id} className="tlbl" onClick={()=>{setThemeId(t.id);setShowThemes(false);}} style={{border:`2px solid ${t.accent}`,background:themeId===t.id?t.accent:"transparent",color:themeId===t.id?"#fff":t.accent}}>{t.label}</button>)}</div>
              </div>
            )}
            <button className="toggler" onClick={()=>setNavOpen(o=>!o)}><span/><span/><span/></button>
            <nav className={navOpen?"open":"closed"}>
              <ul>{NAV.map((label,i)=><li key={i}><button className={tab===i?"active":""} onClick={()=>{setTab(i);setNavOpen(false);}}>{label}</button></li>)}</ul>
            </nav>
          </div>
        </div>
      </header>
      <div className="landing">
        <div className="main-card">
          <div className="sec-heading"><h2>بِسْمِ ٱللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</h2></div>
          {tab!==12&&<PrayerTimes/>}
          {SECTIONS[tab]}
        </div>
      </div>
      {showScroll&&<button id="scroll-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>}
    </>
  );
}
