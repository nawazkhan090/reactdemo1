import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════
//  ZAFRAN · ULTRA LUXURY EDITION
//  Theme switcher · Cart · Payment · Hover dropdowns · WOW
// ═══════════════════════════════════════════════════════════

// ── THEMES ────────────────────────────────────────────────
const THEMES = {
  midnight: {
    name: "Midnight Blue",
    b1: "#04060F", b2: "#080C1A", b3: "#0C1228",
    accent: "#2B7FFF", accentL: "#6AACFF", accentDim: "#0A2A6A",
    gold: "#C8972A", goldL: "#F0C060",
    text: "#E8F0FF", textDim: "#7A9AC0",
    grad1: "210", grad2: "225",
  },
  crimson: {
    name: "Crimson Gold",
    b1: "#0C0604", b2: "#180C08", b3: "#1E1008",
    accent: "#C0392B", accentL: "#E85B4A", accentDim: "#5A1A10",
    gold: "#D4A853", goldL: "#F0CC7A",
    text: "#FFF0EA", textDim: "#A07060",
    grad1: "0", grad2: "20",
  },
  emerald: {
    name: "Emerald Night",
    b1: "#030A06", b2: "#060F08", b3: "#081408",
    accent: "#0E8A4A", accentL: "#2ABD72", accentDim: "#053A1E",
    gold: "#B8962A", goldL: "#E0BA60",
    text: "#E0FFE8", textDim: "#60A070",
    grad1: "140", grad2: "160",
  },
  violet: {
    name: "Violet Dusk",
    b1: "#07040F", b2: "#0E0818", b3: "#130A20",
    accent: "#7C3AED", accentL: "#A87BFF", accentDim: "#3A1580",
    gold: "#D4A853", goldL: "#F0CC7A",
    text: "#F0EAFF", textDim: "#907AB0",
    grad1: "270", grad2: "290",
  },
};

const NAV = ["Home", "About", "Menu", "Gallery", "Contact"];

const DISHES = [
  { name:"Royal Dum Biryani",       desc:"48-hr marinated lamb, saffron-infused basmati, sealed in dough, slow-cooked in a sealed handi",            tag:"Signature",      icon:"🍚", cuisine:"Indian",         img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700&q=85", price:980,  priceStr:"₹980"  },
  { name:"Shawarma Grand Platter",  desc:"Charcoal-rotisserie chicken, toum, pickled turnip, fattoush, mezze board, warm lavash",                     tag:"Bestseller",     icon:"🫙", cuisine:"Middle Eastern", img:"https://images.unsplash.com/photo-1561651823-34feb02250e4?w=700&q=85", price:720,  priceStr:"₹720"  },
  { name:"Butter Chicken Royale",   desc:"Free-range chicken, Rajasthani spice, smoked tomato makhani, fenugreek cream, charcoal naan",               tag:"Classic",        icon:"🍛", cuisine:"Indian",         img:"https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=700&q=85", price:860,  priceStr:"₹860"  },
  { name:"Truffle Pasta Nero",      desc:"Hand-rolled tagliatelle, Alba black truffle, Parmigiano 36-month, brown butter, crispy shallots",            tag:"European",       icon:"🍝", cuisine:"European",       img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=85", price:1100, priceStr:"₹1,100"},
  { name:"Coastal Tiger Prawn",     desc:"Wild tiger prawns, kokum curry, kaffir lime, coconut milk, appam, curry leaf temper",                       tag:"Coastal",        icon:"🦐", cuisine:"Indian",         img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=85", price:1200, priceStr:"₹1,200"},
  { name:"Arabic Mezze Board",      desc:"Creamy hummus, mutabbal, stuffed vine leaves, falafel, tabbouleh, warm pita, pomegranate",                   tag:"Sharing",        icon:"🥙", cuisine:"Middle Eastern", img:"https://images.unsplash.com/photo-1542528180-1c2803fa048c?w=700&q=85", price:680,  priceStr:"₹680"  },
  { name:"Viennese Schnitzel",      desc:"Free-range veal, golden breadcrumb, lemon caper butter, Austrian potato salad, lingonberry",                 tag:"European",       icon:"🥩", cuisine:"European",       img:"https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=700&q=85", price:1350, priceStr:"₹1,350"},
  { name:"Crème Brûlée Royale",     desc:"Madagascan vanilla custard, copper-torched caramel, fresh seasonal berries, lemon verbena",                  tag:"Dessert",        icon:"🍮", cuisine:"European",       img:"https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=700&q=85", price:560,  priceStr:"₹560"  },
  { name:"Dal Makhani Black",       desc:"24-hr slow-cooked black lentils, tomato, cream, cardamom butter, gilded with gold leaf",                     tag:"Vegetarian",     icon:"🫕", cuisine:"Indian",         img:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=85", price:480,  priceStr:"₹480"  },
  { name:"Levantine Lamb Kofta",    desc:"Spiced minced lamb, pomegranate molasses glaze, tahini, dukkah, pomegranate seeds, fresh herbs",             tag:"Grilled",        icon:"🍢", cuisine:"Middle Eastern", img:"https://images.unsplash.com/photo-1529042410759-befb1204b468?w=700&q=85", price:920,  priceStr:"₹920"  },
  { name:"Bouillabaisse Marseille", desc:"Saffron-infused Provençal fish stew, rouille, gruyère croûton, fennel, wild-caught Mediterranean fish",     tag:"French",         icon:"🐟", cuisine:"European",       img:"https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=700&q=85", price:1450, priceStr:"₹1,450"},
  { name:"Mango Shrikhand Tower",   desc:"Alphonso mango, hung curd, cardamom, rose-water gelée, pistachio crumb, edible silver leaf",                 tag:"Dessert",        icon:"🥭", cuisine:"Indian",         img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=85", price:420,  priceStr:"₹420"  },
];

const GALLERY = [
  { cat:"Food",     img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700&q=85", title:"Royal Biryani"       },
  { cat:"Interior", img:"https://images.unsplash.com/photo-1552566626-52f8b828add9?w=700&q=85",    title:"The Dining Hall"     },
  { cat:"Food",     img:"https://images.unsplash.com/photo-1561651823-34feb02250e4?w=700&q=85",    title:"Shawarma Perfection" },
  { cat:"Events",   img:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&q=85", title:"Gala Evening"        },
  { cat:"Interior", img:"https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=85", title:"The Lounge"          },
  { cat:"Food",     img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=85", title:"Viennese Coffee"     },
  { cat:"Events",   img:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=85", title:"Corporate Dinner"    },
  { cat:"Interior", img:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=85", title:"The Bar"             },
  { cat:"Food",     img:"https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=700&q=85", title:"Butter Chicken"      },
];

const REVIEWS = [
  { name:"Riya Sharma",     role:"Food Critic, Condé Nast India", text:"Zafran orchestrates a sensory journey across continents. The shawarma alone is worth the trip.",stars:5 },
  { name:"Omar Al-Rashid",  role:"CEO, Gulf Ventures",            text:"The biryani rivals Hyderabad. The coffee rivals Vienna. Impossible — yet here it is.",          stars:5 },
  { name:"Elena Marchetti", role:"Travel Blogger, Italy",         text:"I came for Indian food and left stunned by how beautifully they honour European tradition.",      stars:5 },
  { name:"Arjun Kapoor",    role:"Executive Chef, The Taj",       text:"Zafran treats every cuisine with genuine respect. No shortcuts. No compromises.",                stars:5 },
];

const TIMELINE = [
  { year:"2010", title:"The Beginning",        desc:"Chef Aarav Mehta opens Zafran as a 20-seat kitchen — the world on one plate." },
  { year:"2014", title:"Middle Eastern Magic", desc:"Legendary shawarma debuts. Instantly the talk of all Karnataka."                },
  { year:"2018", title:"European Chapter",     desc:"Chef Sophie Blanc brings Michelin-trained European tradition to Zafran."        },
  { year:"2023", title:"Asia's Best Fusion",   desc:"Recognised among Asia's Top 10 fusion restaurants. Global reputation cemented." },
];

const CUISINE_ITEMS = {
  Indian:         DISHES.filter(d=>d.cuisine==="Indian"),
  "Middle Eastern": DISHES.filter(d=>d.cuisine==="Middle Eastern"),
  European:       DISHES.filter(d=>d.cuisine==="European"),
};

// ── GLOBAL CSS ────────────────────────────────────────────
const BASE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@200;300;400;500;600&family=Crimson+Pro:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--b1);color:var(--text);font-family:'Inter',sans-serif;overflow-x:hidden}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:var(--b1)}
::-webkit-scrollbar-thumb{background:var(--accentDim)}

@keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
@keyframes shimmer{0%{background-position:0% center}100%{background-position:200% center}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(var(--accentRGB),0)}50%{box-shadow:0 0 22px 8px rgba(var(--accentRGB),.25)}}
@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes cartBounce{0%{transform:scale(1)}30%{transform:scale(1.4)}60%{transform:scale(.9)}100%{transform:scale(1)}}
@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}
@keyframes toastIn{from{transform:translateY(-30px) translateX(-50%);opacity:0}to{transform:translateY(0) translateX(-50%);opacity:1}}
@keyframes floatUp{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-60px) scale(.3);opacity:0}}
@keyframes dropHover{from{opacity:0;transform:translateY(-10px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes modalIn{from{opacity:0;transform:translate(-50%,-46%) scale(.95)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
@keyframes overlayIn{from{opacity:0}to{opacity:1}}
@keyframes glowPulse{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes cardReveal{from{opacity:0;transform:translateY(28px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes sparkle{0%,100%{transform:scale(0) rotate(0deg);opacity:0}50%{transform:scale(1) rotate(180deg);opacity:1}}

.cg{
  border:1px solid rgba(var(--accentRGB),.12);
  background:var(--b2);
  position:relative;overflow:hidden;
  transition:border-color .4s,box-shadow .5s,transform .45s cubic-bezier(.16,1,.3,1)
}
.cg:hover{border-color:rgba(var(--accentRGB),.5);box-shadow:0 24px 65px rgba(0,0,0,.65),0 0 48px rgba(var(--accentRGB),.12),inset 0 1px 0 rgba(255,255,255,.05);transform:translateY(-9px)}
.cg::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--accentL),var(--goldL),var(--accentL),transparent);transform:scaleX(0);transition:transform .55s ease;z-index:2}
.cg:hover::before{transform:scaleX(1)}
.cg::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,rgba(var(--accentRGB),.06),transparent 70%);opacity:0;transition:opacity .4s}
.cg:hover::after{opacity:1}
.cg img{transition:transform .8s cubic-bezier(.16,1,.3,1)}
.cg:hover img{transform:scale(1.1)}

.shim{
  background:linear-gradient(90deg,var(--accentDim),var(--accentL),#fff,var(--accentL),var(--accentDim));
  background-size:200% auto;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  animation:shimmer 3s linear infinite
}
.shim-gold{
  background:linear-gradient(90deg,#6A4A10,var(--goldL),var(--gold),var(--goldL),#6A4A10);
  background-size:200% auto;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  animation:shimmer 3.5s linear infinite
}

.btn-p{
  position:relative;overflow:hidden;
  background:linear-gradient(135deg,var(--accent),var(--accentL));
  color:#fff;padding:14px 36px;border:none;cursor:pointer;
  font-family:'Inter',sans-serif;font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;font-weight:600;
  transition:all .35s ease;
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 100%,12px 100%)
}
.btn-p::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.25),transparent);transform:translateX(-100%);transition:transform .5s ease}
.btn-p:hover::after{transform:translateX(100%)}
.btn-p:hover{transform:translateY(-2px);box-shadow:0 18px 48px rgba(var(--accentRGB),.45)}

.btn-o{
  background:transparent;
  border:1px solid rgba(var(--accentRGB),.45);
  color:var(--accentL);
  padding:14px 36px;cursor:pointer;
  font-family:'Inter',sans-serif;font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;font-weight:300;
  transition:all .35s ease;
  clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)
}
.btn-o:hover{border-color:var(--accentL);background:rgba(var(--accentRGB),.08);transform:translateY(-2px)}

.nav-item{position:relative}
.nav-item .drop{
  position:absolute;top:calc(100% + 14px);left:50%;transform:translateX(-50%);
  background:rgba(var(--b2RGB),.97);backdrop-filter:blur(28px);
  border:1px solid rgba(var(--accentRGB),.2);
  min-width:220px;padding:8px;
  opacity:0;pointer-events:none;
  transition:all .3s ease;
  animation:none;
  z-index:200;
  box-shadow:0 28px 70px rgba(0,0,0,.7),0 0 0 1px rgba(var(--accentRGB),.1)
}
.nav-item:hover .drop{opacity:1;pointer-events:all;animation:dropHover .3s ease both}
.drop-item{
  display:block;width:100%;background:none;border:none;cursor:pointer;
  font-family:'Inter',sans-serif;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;
  color:var(--textDim);padding:10px 14px;text-align:left;
  transition:all .25s ease;border-left:2px solid transparent
}
.drop-item:hover{color:var(--accentL);background:rgba(var(--accentRGB),.08);border-left-color:var(--accentL);padding-left:20px}

.nl{position:relative}
.nl::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1px;background:var(--accentL);transition:width .35s ease}
.nl:hover::after,.nl.act::after{width:100%}

.tag{
  font-family:'Inter',sans-serif;font-size:.48rem;letter-spacing:.18em;text-transform:uppercase;
  background:linear-gradient(135deg,var(--accent),var(--accentL));
  color:#fff;font-weight:600;padding:4px 12px;
  clip-path:polygon(0 0,calc(100% - 6px) 0,100% 100%,6px 100%)
}

.gi{overflow:hidden;position:relative;cursor:zoom-in}
.gi img{transition:transform .8s cubic-bezier(.16,1,.3,1)}
.gi:hover img{transform:scale(1.1)}
.gov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.92),rgba(0,0,0,.2));opacity:0;transition:opacity .4s;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:22px}
.gi:hover .gov{opacity:1}

.inp{width:100%;background:transparent;border:none;border-bottom:1px solid rgba(var(--accentRGB),.2);color:var(--text);padding:12px 0;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:300;outline:none;transition:border-color .3s;transition:border-color .35s,transform .2s}
.inp::placeholder{color:rgba(var(--accentRGB),.25)}
.inp:focus{border-color:var(--accentL);padding-left:4px}

.mtab{font-family:'Inter',sans-serif;font-size:.58rem;letter-spacing:.18em;text-transform:uppercase;padding:8px 24px;border:1px solid transparent;cursor:pointer;color:var(--textDim);background:transparent;transition:all .3s ease}
.mtab.act,.mtab:hover{border-color:var(--accentL);color:var(--accentL);background:rgba(var(--accentRGB),.08)}

.cart-panel{
  position:fixed;top:0;right:0;bottom:0;width:420px;max-width:100vw;
  background:var(--b2);border-left:1px solid rgba(var(--accentRGB),.2);
  z-index:500;overflow-y:auto;
  animation:slideIn .4s cubic-bezier(.16,1,.3,1)
}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(8px);z-index:499}

.ticker-in{display:flex;animation:ticker 32s linear infinite;white-space:nowrap}
.ticker-in:hover{animation-play-state:paused}

.qty-btn{background:transparent;border:1px solid rgba(var(--accentRGB),.3);color:var(--accentL);width:30px;height:30px;cursor:pointer;font-size:1rem;transition:all .25s ease;display:flex;align-items:center;justify-content:center}
.qty-btn:hover{background:var(--accent);border-color:var(--accent);color:#fff}

.pay-method{border:1px solid rgba(var(--accentRGB),.2);padding:16px 20px;cursor:pointer;background:transparent;transition:all .3s ease;text-align:left;width:100%}
.pay-method.sel{border-color:var(--accentL);background:rgba(var(--accentRGB),.1)}
.pay-method:hover{border-color:rgba(var(--accentRGB),.5)}

@media(max-width:768px){.hm{display:none!important}.tc{grid-template-columns:1fr!important}.cart-panel{width:100vw}}
@media(min-width:769px){.sm{display:none!important}}
`;

function GlobalStyles({ theme }) {
  const t = THEMES[theme];
  useEffect(() => {
    const style = document.createElement("style");
    style.id = "zafran-styles";
    const accentRGB = hexToRGB(t.accent);
    const b2RGB = hexToRGB(t.b2);
    style.textContent = `
      :root{
        --b1:${t.b1};--b2:${t.b2};--b3:${t.b3};
        --accent:${t.accent};--accentL:${t.accentL};--accentDim:${t.accentDim};
        --gold:${t.gold};--goldL:${t.goldL};
        --text:${t.text};--textDim:${t.textDim};
        --accentRGB:${accentRGB};
        --b2RGB:${b2RGB};
      }
      ${BASE_CSS}
    `;
    const old = document.getElementById("zafran-styles");
    if (old) old.remove();
    document.head.prepend(style);
    return () => style.remove();
  }, [theme]);
  return null;
}

function hexToRGB(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}

// ── ANIMATED BACKGROUND ───────────────────────────────────
function AnimatedBg({ dim = false, theme }) {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const t = THEMES[theme];

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 1, H = 1, tick = 0;
    const resize = () => {
      const p = canvas.parentElement;
      W = canvas.width  = p ? p.offsetWidth  : window.innerWidth;
      H = canvas.height = p ? p.offsetHeight : window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const STARS = Array.from({ length: 200 }, () => ({
      x: Math.random(), y: Math.random() * .9,
      r: Math.random() * 1.8 + .3,
      phase: Math.random() * Math.PI * 2,
      speed: .015 + Math.random() * .04,
    }));

    const ORBS = [
      { x:.15, y:.3, hue:parseInt(t.grad1), sp:.00020, ph:0 },
      { x:.80, y:.55, hue:parseInt(t.grad2), sp:.00028, ph:2.2 },
      { x:.50, y:.15, hue:parseInt(t.grad1)+10, sp:.00016, ph:4.1 },
      { x:.05, y:.7, hue:parseInt(t.grad2)+5, sp:.00034, ph:1.4 },
      { x:.9, y:.3, hue:parseInt(t.grad1)-10, sp:.00022, ph:3.3 },
    ];

    const SHAFTS = Array.from({ length: 6 }, (_,i) => ({
      x: .05 + i * .19, angle: -.22 + (Math.random()-.5)*.12,
      width: 70 + Math.random()*90, speed: .00012 + Math.random()*.00018,
      phase: Math.random() * Math.PI * 2,
    }));

    function draw() {
      tick++;
      ctx.clearRect(0,0,W,H);
      const bg = ctx.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#020408");
      bg.addColorStop(.5,`hsla(${t.grad1},60%,4%,1)`);
      bg.addColorStop(1,`hsla(${t.grad2},55%,5%,1)`);
      ctx.fillStyle = bg;
      ctx.fillRect(0,0,W,H);

      ORBS.forEach(b => {
        const px = (b.x + Math.sin(tick*b.sp+b.ph)*.15)*W;
        const py = (b.y + Math.cos(tick*b.sp*.7+b.ph)*.1)*H;
        const r = Math.min(W,H)*.6;
        const g = ctx.createRadialGradient(px,py,0,px,py,r);
        g.addColorStop(0,`hsla(${b.hue},75%,45%,.14)`);
        g.addColorStop(.4,`hsla(${b.hue},70%,30%,.06)`);
        g.addColorStop(1,`hsla(${b.hue},60%,20%,0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0,0,W,H);
      });

      SHAFTS.forEach(s => {
        const alpha = (.02 + Math.sin(tick*s.speed+s.phase)*.015) * (dim?.45:1);
        if (alpha <= 0) return;
        ctx.save(); ctx.translate(s.x*W,0); ctx.rotate(s.angle);
        const sg = ctx.createLinearGradient(0,0,0,H*1.3);
        sg.addColorStop(0,`hsla(${t.grad1},80%,70%,${alpha})`);
        sg.addColorStop(.5,`hsla(${t.grad1},70%,55%,${alpha*.5})`);
        sg.addColorStop(1,`hsla(${t.grad1},60%,40%,0)`);
        ctx.fillStyle = sg;
        ctx.fillRect(-s.width/2,0,s.width,H*1.4);
        ctx.restore();
      });

      STARS.forEach(s => {
        const alpha = .12 + (Math.sin(tick*s.speed+s.phase)*.5+.5)*.88;
        const scale = .65 + Math.sin(tick*s.speed+s.phase)*.35;
        ctx.save(); ctx.translate(s.x*W,s.y*H); ctx.scale(scale,scale);
        if (s.r > 1.3) {
          ctx.strokeStyle = `rgba(230,240,255,${alpha*.55})`;
          ctx.lineWidth = .4;
          ctx.beginPath();
          ctx.moveTo(-s.r*3.5,0); ctx.lineTo(s.r*3.5,0);
          ctx.moveTo(0,-s.r*3.5); ctx.lineTo(0,s.r*3.5);
          ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(0,0,s.r,0,Math.PI*2);
        ctx.fillStyle = `rgba(220,235,255,${alpha})`; ctx.fill();
        ctx.restore();
      });

      // Vignette
      const vig = ctx.createRadialGradient(W/2,H*.4,H*.1,W/2,H*.4,H*.9);
      vig.addColorStop(0,"rgba(0,0,0,0)");
      vig.addColorStop(1,"rgba(0,0,0,.55)");
      ctx.fillStyle = vig; ctx.fillRect(0,0,W,H);

      rafRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize",resize); };
  }, [theme]);

  return <canvas ref={ref} style={{ position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none" }} />;
}

// ── HELPERS ───────────────────────────────────────────────
function GD() {
  return (
    <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:14,margin:"14px 0" }}>
      <div style={{ flex:1,maxWidth:80,height:1,background:"linear-gradient(to right,transparent,var(--accentL))" }} />
      <div style={{ width:5,height:5,background:"var(--goldL)",transform:"rotate(45deg)",boxShadow:"0 0 14px var(--gold)" }} />
      <div style={{ flex:1,maxWidth:80,height:1,background:"linear-gradient(to left,transparent,var(--accentL))" }} />
    </div>
  );
}

function SL({ label }) {
  return (
    <div style={{ display:"inline-flex",alignItems:"center",gap:10,marginBottom:8 }}>
      <div style={{ width:20,height:1,background:"linear-gradient(to right,transparent,var(--accentL))",animation:"glowPulse 2.5s ease-in-out infinite" }} />
      <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".4em",textTransform:"uppercase",color:"var(--accentL)",fontWeight:600 }}>{label}</p>
      <div style={{ width:20,height:1,background:"linear-gradient(to left,transparent,var(--accentL))",animation:"glowPulse 2.5s ease-in-out infinite" }} />
    </div>
  );
}

function RV({ children, delay=0, style={} }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { e.target.style.opacity=1; e.target.style.transform="translateY(0)"; }
    },{ threshold:.08 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  },[]);
  return (
    <div ref={ref} style={{ opacity:0,transform:"translateY(44px)",transition:`opacity .9s ease ${delay}s,transform .9s cubic-bezier(.16,1,.3,1) ${delay}s`,...style }}>
      {children}
    </div>
  );
}

function PH({ label, title, theme }) {
  return (
    <div style={{ position:"relative",height:280,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center" }}>
      <AnimatedBg dim theme={theme} />
      <div style={{ position:"absolute",inset:0,background:"rgba(0,0,0,.5)",zIndex:1 }} />
      <div style={{ position:"relative",zIndex:2,textAlign:"center" }}>
        <SL label={label} />
        <h2 className="fd shim" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.8rem,4.5vw,3.4rem)",fontWeight:700 }}>{title}</h2>
      </div>
    </div>
  );
}

// ── TOAST ─────────────────────────────────────────────────
function Toast({ msg, visible }) {
  if (!visible) return null;
  return (
    <div style={{
      position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",
      background:"linear-gradient(135deg,var(--accent),var(--accentL))",
      color:"#fff",padding:"12px 28px",zIndex:1000,
      fontFamily:"'Inter',sans-serif",fontSize:".68rem",letterSpacing:".18em",textTransform:"uppercase",
      boxShadow:"0 16px 48px rgba(0,0,0,.5)",
      animation:"toastIn .4s ease both",
      clipPath:"polygon(0 0,calc(100% - 10px) 0,100% 100%,10px 100%)"
    }}>
      ✓ {msg}
    </div>
  );
}

// ── CART PANEL ────────────────────────────────────────────
function CartPanel({ cart, setCart, onClose, onCheckout }) {
  const total = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const updateQty = (idx,delta) => setCart(c => {
    const n = [...c]; n[idx].qty += delta;
    if (n[idx].qty <= 0) n.splice(idx,1);
    return n;
  });

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="cart-panel">
        <div style={{ padding:"32px 28px",borderBottom:"1px solid rgba(var(--accentRGB),.15)" }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
            <div>
              <SL label="Your Selection" />
              <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.55rem",fontWeight:700,color:"var(--text)" }}>Cart</h2>
            </div>
            <button onClick={onClose} style={{ background:"rgba(var(--accentRGB),.1)",border:"1px solid rgba(var(--accentRGB),.2)",color:"var(--accentL)",width:40,height:40,cursor:"pointer",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
          </div>
        </div>

        {cart.length === 0 ? (
          <div style={{ padding:"60px 28px",textAlign:"center" }}>
            <p style={{ fontSize:"3rem",marginBottom:16 }}>🍽️</p>
            <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",color:"var(--textDim)" }}>Your cart is empty</p>
            <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".78rem",color:"var(--textDim)",marginTop:8 }}>Browse our menu and add something extraordinary</p>
          </div>
        ) : (
          <div style={{ padding:"20px 28px",flex:1 }}>
            {cart.map((item,i) => (
              <div key={i} style={{ display:"flex",gap:14,padding:"16px 0",borderBottom:"1px solid rgba(var(--accentRGB),.08)" }}>
                <img src={item.img} alt={item.name} style={{ width:64,height:64,objectFit:"cover",flexShrink:0 }} />
                <div style={{ flex:1 }}>
                  <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.05rem",color:"var(--text)",marginBottom:4 }}>{item.name}</p>
                  <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".7rem",color:"var(--textDim)" }}>{item.priceStr}</p>
                  <div style={{ display:"flex",alignItems:"center",gap:10,marginTop:10 }}>
                    <button className="qty-btn" onClick={() => updateQty(i,-1)}>−</button>
                    <span style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",minWidth:24,textAlign:"center" }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(i,1)}>+</button>
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <span className="shim-gold" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",fontWeight:700 }}>₹{(item.price*item.qty).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <div style={{ padding:"24px 28px",borderTop:"1px solid rgba(var(--accentRGB),.15)",position:"sticky",bottom:0,background:"var(--b2)" }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:20 }}>
              <span style={{ fontFamily:"'Inter',sans-serif",fontSize:".7rem",letterSpacing:".18em",textTransform:"uppercase",color:"var(--textDim)" }}>Total</span>
              <span className="shim-gold" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.6rem",fontWeight:700 }}>₹{total.toLocaleString()}</span>
            </div>
            <button className="btn-p" onClick={onCheckout} style={{ width:"100%",padding:"16px",fontSize:".66rem",clipPath:"polygon(0 0,calc(100% - 14px) 0,100% 100%,14px 100%)" }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ── PAYMENT MODAL ─────────────────────────────────────────
function PaymentModal({ cart, onClose, onSuccess }) {
  const [step, setStep] = useState(1); // 1=details 2=payment 3=success
  const [method, setMethod] = useState("upi");
  const [form, setForm] = useState({ name:"",phone:"",address:"",upi:"",card:"",expiry:"",cvv:"" });
  const total = cart.reduce((s,i) => s+i.price*i.qty,0);

  const pay = () => {
    setStep(3);
    setTimeout(() => { onSuccess(); onClose(); }, 3500);
  };

  return (
    <>
      <div onClick={onClose} style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.85)",backdropFilter:"blur(14px)",zIndex:800,animation:"overlayIn .3s ease both" }} />
      <div style={{
        position:"fixed",top:"50%",left:"50%",
        transform:"translate(-50%,-50%)",
        background:"var(--b2)",border:"1px solid rgba(var(--accentRGB),.3)",
        width:"92%",maxWidth:540,maxHeight:"88vh",overflowY:"auto",
        zIndex:900,
        boxShadow:"0 48px 120px rgba(0,0,0,.92),0 0 0 1px rgba(var(--accentRGB),.15)",
        animation:"modalIn .45s cubic-bezier(.16,1,.3,1) both"
      }}>
        {/* Top accent bar */}
        <div style={{ height:3,background:"linear-gradient(90deg,transparent,var(--accentL),var(--gold),var(--accentL),transparent)" }} />

        <div style={{ padding:"32px 36px" }}>
          {step === 1 && (
            <>
              <SL label="Delivery Details" />
              <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.55rem",color:"var(--text)",marginBottom:28 }}>Where to deliver?</h2>
              {[
                { k:"name",  l:"Full Name",    t:"text",  ph:"Aarav Mehta"    },
                { k:"phone", l:"Phone",        t:"tel",   ph:"+91 98765 43210"},
                { k:"address",l:"Address",     t:"text",  ph:"MG Road, Hubballi"},
              ].map(f => (
                <div key={f.k} style={{ marginBottom:22 }}>
                  <label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:"var(--textDim)",display:"block",marginBottom:7 }}>{f.l}</label>
                  <input className="inp" type={f.t} placeholder={f.ph} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})} />
                </div>
              ))}
              <button className="btn-p" style={{ width:"100%",padding:"16px",marginTop:8 }} onClick={()=>setStep(2)}>Continue to Payment →</button>
            </>
          )}

          {step === 2 && (
            <>
              <SL label="Secure Payment" />
              <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.55rem",color:"var(--text)",marginBottom:28 }}>Choose Payment</h2>

              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:28 }}>
                {[
                  { id:"upi",   icon:"📱", label:"UPI / GPay" },
                  { id:"card",  icon:"💳", label:"Card"        },
                  { id:"netbanking", icon:"🏦", label:"Net Banking" },
                  { id:"cash",  icon:"💵", label:"Cash on Delivery" },
                ].map(m => (
                  <button key={m.id} className={`pay-method ${method===m.id?"sel":""}`} onClick={()=>setMethod(m.id)}>
                    <span style={{ fontSize:"1.05rem",display:"block",marginBottom:6 }}>{m.icon}</span>
                    <span style={{ fontFamily:"'Inter',sans-serif",fontSize:".68rem",letterSpacing:".1em",color:method===m.id?"var(--accentL)":"var(--textDim)" }}>{m.label}</span>
                  </button>
                ))}
              </div>

              {method === "upi" && (
                <div style={{ marginBottom:22 }}>
                  <label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:"var(--textDim)",display:"block",marginBottom:7 }}>UPI ID</label>
                  <input className="inp" placeholder="yourname@upi" value={form.upi} onChange={e=>setForm({...form,upi:e.target.value})} />
                </div>
              )}
              {method === "card" && (
                <>
                  <div style={{ marginBottom:18 }}>
                    <label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:"var(--textDim)",display:"block",marginBottom:7 }}>Card Number</label>
                    <input className="inp" placeholder="•••• •••• •••• ••••" value={form.card} onChange={e=>setForm({...form,card:e.target.value})} />
                  </div>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:18 }}>
                    <div><label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:"var(--textDim)",display:"block",marginBottom:7 }}>Expiry</label><input className="inp" placeholder="MM/YY" value={form.expiry} onChange={e=>setForm({...form,expiry:e.target.value})} /></div>
                    <div><label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:"var(--textDim)",display:"block",marginBottom:7 }}>CVV</label><input className="inp" placeholder="•••" value={form.cvv} onChange={e=>setForm({...form,cvv:e.target.value})} /></div>
                  </div>
                </>
              )}

              <div style={{ borderTop:"1px solid rgba(var(--accentRGB),.1)",paddingTop:20,marginTop:20,display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
                <span style={{ fontFamily:"'Inter',sans-serif",fontSize:".7rem",color:"var(--textDim)" }}>Order Total</span>
                <span className="shim-gold" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.6rem",fontWeight:700 }}>₹{total.toLocaleString()}</span>
              </div>

              <div style={{ display:"flex",gap:12 }}>
                <button className="btn-o" style={{ flex:1,padding:"14px" }} onClick={()=>setStep(1)}>← Back</button>
                <button className="btn-p" style={{ flex:2,padding:"14px" }} onClick={pay}>Pay ₹{total.toLocaleString()} →</button>
              </div>
            </>
          )}

          {step === 3 && (
            <div style={{ textAlign:"center",padding:"40px 0" }}>
              <div style={{ fontSize:"4rem",marginBottom:20,animation:"bounce 1s ease infinite" }}>🎉</div>
              <SL label="Order Confirmed" />
              <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.7rem",color:"var(--text)",marginBottom:12 }}>Thank you!</h2>
              <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".88rem",color:"var(--textDim)",lineHeight:1.8,maxWidth:360,margin:"0 auto" }}>
                Your order has been placed. Our kitchen team is preparing your feast. Estimated delivery: 40–50 minutes.
              </p>
              <div style={{ marginTop:28,padding:"18px",background:"rgba(var(--accentRGB),.06)",border:"1px solid rgba(var(--accentRGB),.18)" }}>
                <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".6rem",letterSpacing:".18em",color:"var(--accentL)" }}>ORDER ID</p>
                <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.05rem",color:"var(--text)",letterSpacing:".08em" }}>ZFR-{Math.floor(Math.random()*90000+10000)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── NAVBAR ────────────────────────────────────────────────
function Navbar({ page, go, theme, setTheme, cart, setCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const cartCount = cart.reduce((s,i) => s+i.qty, 0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  },[]);

  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:100,
      display:"flex",alignItems:"center",justifyContent:"space-between",
      padding:scrolled?"12px 48px":"24px 48px",
      background:scrolled?"rgba(2,4,10,0.96)":"transparent",
      backdropFilter:scrolled?"blur(28px)":"none",
      borderBottom:scrolled?"1px solid rgba(var(--accentRGB),0.12)":"1px solid transparent",
      transition:"all .5s ease"
    }}>
      <button onClick={() => go("Home")} style={{ background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"baseline",gap:2 }}>
        <span style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.45rem",fontWeight:700,color:"var(--accentL)",letterSpacing:".12em" }}>ZAFRAN</span>
        <span style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.45rem",fontStyle:"italic",fontWeight:300,color:"var(--text)" }}>.</span>
      </button>

      <ul className="hm" style={{ display:"flex",gap:32,listStyle:"none",alignItems:"center" }}>
        {NAV.map(p => {
          if (p === "Menu") {
            return (
              <li key={p} className="nav-item">
                <button onClick={() => go(p)} className={`nl ${page===p?"act":""}`}
                  style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".6rem",letterSpacing:".22em",textTransform:"uppercase",color:page===p?"var(--accentL)":"var(--textDim)",fontWeight:page===p?600:300,transition:"color .3s",display:"flex",alignItems:"center",gap:5 }}>
                  {p} <span style={{ fontSize:".55rem",opacity:.6 }}>▾</span>
                </button>
                <div className="drop">
                  <div style={{ padding:"8px 14px 12px",borderBottom:"1px solid rgba(var(--accentRGB),.1)",marginBottom:6 }}>
                    <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1rem",color:"var(--text)",fontStyle:"italic" }}>Our Cuisines</p>
                  </div>
                  {Object.keys(CUISINE_ITEMS).map(c => (
                    <button key={c} className="drop-item" onClick={() => go("Menu",c)}>
                      {c === "Indian" ? "🍚" : c === "Middle Eastern" ? "🫙" : "🍷"} {c}
                    </button>
                  ))}
                  <button className="drop-item" onClick={() => go("Menu")} style={{ borderTop:"1px solid rgba(var(--accentRGB),.08)",marginTop:6 }}>View Full Menu →</button>
                </div>
              </li>
            );
          }
          if (p === "Contact") {
            return (
              <li key={p} className="nav-item">
                <button onClick={() => go(p)} className={`nl ${page===p?"act":""}`}
                  style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".6rem",letterSpacing:".22em",textTransform:"uppercase",color:page===p?"var(--accentL)":"var(--textDim)",fontWeight:page===p?600:300,transition:"color .3s",display:"flex",alignItems:"center",gap:5 }}>
                  {p} <span style={{ fontSize:".55rem",opacity:.6 }}>▾</span>
                </button>
                <div className="drop">
                  <div style={{ padding:"8px 14px 12px",borderBottom:"1px solid rgba(var(--accentRGB),.1)",marginBottom:6 }}>
                    <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1rem",color:"var(--text)",fontStyle:"italic" }}>Get In Touch</p>
                  </div>
                  {[["📞","Call Us","+91 836 4001 9999"],["✉️","Email","reserve@zafran.in"],["📍","Address","12, MG Road, Hubballi"],["🕐","Hours","12 PM – 11 PM Daily"]].map(([icon,l,v]) => (
                    <button key={l} className="drop-item" onClick={() => go("Contact")} style={{ display:"flex",alignItems:"center",gap:10 }}>
                      <span style={{ fontSize:".9rem" }}>{icon}</span>
                      <span>
                        <span style={{ display:"block",fontSize:".6rem",color:"var(--accentL)",letterSpacing:".1em",textTransform:"uppercase" }}>{l}</span>
                        <span style={{ fontSize:".72rem",color:"var(--textDim)",textTransform:"none",letterSpacing:"0" }}>{v}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </li>
            );
          }
          return (
            <li key={p}>
              <button onClick={() => go(p)} className={`nl ${page===p?"act":""}`}
                style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".6rem",letterSpacing:".22em",textTransform:"uppercase",color:page===p?"var(--accentL)":"var(--textDim)",fontWeight:page===p?600:300,transition:"color .3s" }}>
                {p}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="hm" style={{ display:"flex",alignItems:"center",gap:14 }}>
        {/* Theme switcher */}
        <div style={{ position:"relative" }}>
          <button onClick={() => setThemeOpen(!themeOpen)} style={{ background:"rgba(var(--accentRGB),.1)",border:"1px solid rgba(var(--accentRGB),.25)",color:"var(--accentL)",padding:"8px 14px",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".2em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:6,transition:"all .3s" }}>
            🎨 Theme
          </button>
          {themeOpen && (
            <div style={{ position:"absolute",top:"calc(100% + 10px)",right:0,background:"rgba(var(--b2RGB),.97)",backdropFilter:"blur(22px)",border:"1px solid rgba(var(--accentRGB),.2)",padding:"8px",minWidth:190,boxShadow:"0 24px 60px rgba(0,0,0,.7)",animation:"dropHover .3s ease both",zIndex:300 }}>
              {Object.entries(THEMES).map(([key,t]) => (
                <button key={key} onClick={() => { setTheme(key); setThemeOpen(false); }}
                  style={{ display:"flex",alignItems:"center",gap:10,width:"100%",background:theme===key?"rgba(var(--accentRGB),.12)":"none",border:"none",cursor:"pointer",padding:"10px 14px",transition:"all .2s" }}>
                  <div style={{ width:14,height:14,borderRadius:"50%",background:t.accent,border:"2px solid rgba(255,255,255,.3)" }} />
                  <span style={{ fontFamily:"'Inter',sans-serif",fontSize:".65rem",letterSpacing:".12em",color:theme===key?"var(--accentL)":"var(--textDim)" }}>{t.name}</span>
                  {theme===key && <span style={{ marginLeft:"auto",color:"var(--accentL)",fontSize:".8rem" }}>✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cart button */}
        <button onClick={() => setCartOpen(true)} style={{ position:"relative",background:"rgba(var(--accentRGB),.1)",border:"1px solid rgba(var(--accentRGB),.3)",color:"var(--accentL)",padding:"8px 16px",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".58rem",letterSpacing:".18em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,transition:"all .3s" }}>
          🛒 Cart
          {cartCount > 0 && (
            <span style={{ position:"absolute",top:-8,right:-8,background:"linear-gradient(135deg,var(--accent),var(--accentL))",color:"#fff",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".6rem",fontWeight:700,animation:"cartBounce .4s ease" }}>{cartCount}</span>
          )}
        </button>

        <button className="btn-p" onClick={() => go("Contact")} style={{ padding:"10px 24px",fontSize:".6rem" }}>Reserve Table</button>
      </div>

      {/* Mobile hamburger */}
      <button className="sm" onClick={() => setOpen(!open)} style={{ background:"none",border:"none",cursor:"pointer",color:"var(--accentL)",fontSize:"1.5rem" }}>{open?"✕":"☰"}</button>
      {open && (
        <div style={{ position:"absolute",top:"100%",left:0,right:0,background:"rgba(2,4,10,.97)",backdropFilter:"blur(28px)",borderTop:"1px solid rgba(var(--accentRGB),.1)",padding:"28px 0",display:"flex",flexDirection:"column",alignItems:"center",gap:22 }}>
          {NAV.map(p => <button key={p} onClick={() => { go(p); setOpen(false); }} style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".7rem",letterSpacing:".22em",textTransform:"uppercase",color:page===p?"var(--accentL)":"var(--textDim)" }}>{p}</button>)}
          <button onClick={() => { setCartOpen(true); setOpen(false); }} style={{ background:"rgba(var(--accentRGB),.1)",border:"1px solid rgba(var(--accentRGB),.3)",color:"var(--accentL)",padding:"10px 24px",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".65rem",letterSpacing:".18em",textTransform:"uppercase" }}>🛒 Cart {cartCount>0?`(${cartCount})`:""}</button>
          <button className="btn-p" style={{ marginTop:4 }} onClick={() => { go("Contact"); setOpen(false); }}>Reserve Table</button>
        </div>
      )}
    </nav>
  );
}

// ── DISH CARD ─────────────────────────────────────────────
function DishCard({ d, i, onAdd, featured=false }) {
  const [added, setAdded] = useState(false);
  const [particles, setParticles] = useState([]);
  const handleAdd = (e) => {
    onAdd(d);
    setAdded(true);
    // spawn sparkle particles
    const rect = e.currentTarget.getBoundingClientRect();
    const pts = Array.from({length:7},(_,k)=>({
      id:Date.now()+k,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      angle: (k/7)*360,
    }));
    setParticles(pts);
    setTimeout(()=>setParticles([]),800);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <RV delay={i * 0.08}>
      <div className="cg" style={{ borderRadius:2,overflow:"hidden",cursor:"default" }}>
        <div style={{ height:featured?300:250,overflow:"hidden",position:"relative" }}>
          <img src={d.img} alt={d.name} style={{ width:"100%",height:"100%",objectFit:"cover" }} loading="lazy" />
          <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.95),transparent 55%)" }} />
          <div style={{ position:"absolute",top:14,left:14 }}><span className="tag">{d.tag}</span></div>
          <div style={{ position:"absolute",top:12,right:14,fontSize:"1.8rem" }}>{d.icon}</div>
        </div>
        <div style={{ padding:"22px 26px 28px" }}>
          <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".5rem",letterSpacing:".24em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:7 }}>{d.cuisine}</p>
          <h3 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",color:"var(--text)",marginBottom:8,fontWeight:600 }}>{d.name}</h3>
          <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:".9rem",color:"var(--textDim)",lineHeight:1.8,marginBottom:20,fontStyle:"italic" }}>{d.desc}</p>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1px solid rgba(var(--accentRGB),.1)",paddingTop:18 }}>
            <span className="shim-gold" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.05rem",fontWeight:700 }}>{d.priceStr}</span>
            <button
              onClick={handleAdd}
              style={{
                position:"relative",overflow:"visible",
                background:added?"linear-gradient(135deg,#22a845,#3dd66f)":"linear-gradient(135deg,var(--accent),var(--accentL))",
                border:"none",color:"#fff",padding:"9px 20px",cursor:"pointer",
                fontFamily:"'Inter',sans-serif",fontSize:".54rem",letterSpacing:".16em",textTransform:"uppercase",fontWeight:600,
                transition:"all .35s cubic-bezier(.16,1,.3,1)",
                clipPath:"polygon(0 0,calc(100% - 8px) 0,100% 100%,8px 100%)",
                transform:added?"scale(1.04)":"scale(1)"
              }}>
              {added ? "✓ Added!" : "+ Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </RV>
  );
}

// ── HOME ──────────────────────────────────────────────────
function Home({ go, onAdd, theme }) {
  const [aT, setAT] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setFading(true);
      setTimeout(() => { setAT(p=>(p+1)%REVIEWS.length); setFading(false); },500);
    },5500);
    return () => clearInterval(id);
  },[]);

  const TICK = "🥙 Authentic Shawarma · 🍚 Dum Biryani · ☕ Viennese Coffee · 🍛 Butter Chicken · 🍝 Truffle Pasta · 🦐 Prawn Masala · 🫙 Mezze Board · 🍮 Crème Brûlée · ";

  return (
    <div style={{ background:"var(--b1)" }}>
      {/* HERO */}
      <section style={{ position:"relative",height:"100vh",minHeight:680,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden" }}>
        <AnimatedBg theme={theme} />
        <div style={{ position:"absolute",inset:0,zIndex:1,pointerEvents:"none" }}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt=""
            style={{ width:"100%",height:"100%",objectFit:"cover",opacity:.08,mixBlendMode:"luminosity" }} />
          <div style={{ position:"absolute",inset:0,background:"linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.0) 40%,rgba(0,0,0,.9) 100%)" }} />
        </div>
        <div style={{ position:"relative",zIndex:2,textAlign:"center",padding:"0 24px",maxWidth:980 }}>
          <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".58rem",letterSpacing:".46em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:22,animation:"fadeUp .8s .1s both" }}>
            ✦ Est. 2010 · World Cuisine · Hubballi, Karnataka ✦
          </p>
          <h1 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(2.8rem,7.5vw,6.5rem)",fontWeight:300,lineHeight:1,color:"var(--text)",marginBottom:4,animation:"fadeUp .8s .22s both",letterSpacing:"-.01em" }}>
            WHERE THE
          </h1>
          <h1 className="shim" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(2.8rem,7.5vw,6.5rem)",fontWeight:700,fontStyle:"italic",lineHeight:1.08,marginBottom:36,animation:"fadeUp .8s .38s both",letterSpacing:"-.02em" }}>
            WORLD DINES
          </h1>
          <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:"0.95rem",color:"var(--textDim)",maxWidth:560,margin:"0 auto 44px",lineHeight:2,fontStyle:"italic",animation:"fadeUp .8s .52s both" }}>
            Shawarma from the Levant. Biryani from the subcontinent. Coffee from Vienna.<br />Three continents. One extraordinary table.
          </p>
          <div style={{ display:"flex",gap:18,justifyContent:"center",flexWrap:"wrap",animation:"fadeUp .8s .66s both" }}>
            <button className="btn-p" onClick={() => go("Contact")}>Reserve a Table</button>
            <button className="btn-o" onClick={() => go("Menu")}>Explore Menu</button>
          </div>
        </div>
        <div style={{ position:"absolute",bottom:36,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:2,animation:"fadeUp .8s .8s both" }}>
          <div style={{ width:1,height:56,background:"linear-gradient(to bottom,var(--accentL),transparent)",animation:"bounce 2.2s ease-in-out infinite" }} />
          <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".5rem",letterSpacing:".36em",textTransform:"uppercase",color:"var(--accentL)" }}>Scroll</p>
        </div>
      </section>

      {/* TICKER */}
      <div style={{ background:"var(--b3)",borderTop:"1px solid rgba(var(--accentRGB),.1)",borderBottom:"1px solid rgba(var(--accentRGB),.1)",padding:"20px 0",overflow:"hidden" }}>
        <div className="ticker-in">
          {(TICK+TICK).split("·").filter(Boolean).map((item,i) => (
            <span key={i} style={{ fontFamily:"'Inter',sans-serif",fontSize:".62rem",letterSpacing:".24em",textTransform:"uppercase",color:"var(--textDim)",fontWeight:300,padding:"0 22px",flexShrink:0 }}>
              {item.trim()} <span style={{ color:"var(--accentDim)" }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* FEATURED DISHES */}
      <section style={{ padding:"110px 24px",maxWidth:1340,margin:"0 auto" }}>
        <RV>
          <div style={{ textAlign:"center",marginBottom:64 }}>
            <SL label="Our Creations" />
            <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.6rem,3.5vw,2.8rem)",color:"var(--text)",marginBottom:8,fontWeight:300 }}>
              Featured <em style={{ color:"var(--accentL)",fontWeight:700 }}>Dishes</em>
            </h2>
            <GD />
            <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:"1rem",color:"var(--textDim)",marginTop:16,fontStyle:"italic" }}>Crafted with tradition. Served with passion.</p>
          </div>
        </RV>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:28 }}>
          {DISHES.slice(0,4).map((d,i) => <DishCard key={i} d={d} i={i} onAdd={onAdd} featured />)}
        </div>
        <RV delay={.3} style={{ textAlign:"center",marginTop:54 }}>
          <button className="btn-o" onClick={() => go("Menu")}>View Full Menu</button>
        </RV>
      </section>

      {/* WHY US */}
      <section style={{ background:"var(--b3)",borderTop:"1px solid rgba(var(--accentRGB),.08)",borderBottom:"1px solid rgba(var(--accentRGB),.08)",padding:"90px 24px" }}>
        <div style={{ maxWidth:1340,margin:"0 auto" }}>
          <RV>
            <div style={{ textAlign:"center",marginBottom:54 }}>
              <SL label="The Zafran Promise" />
              <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.5rem,3vw,2.4rem)",color:"var(--text)",fontWeight:300 }}>
                Why Choose <em style={{ color:"var(--accentL)",fontWeight:700 }}>Us</em>
              </h2>
              <GD />
            </div>
          </RV>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:26 }}>
            {[
              { icon:"🌿",title:"Farm-to-Table",     desc:"Every ingredient sourced daily from certified organic farms and artisan producers in Karnataka." },
              { icon:"🏆",title:"Award-Winning",      desc:"Our chefs trained across Michelin-starred kitchens in Paris, Istanbul, Mumbai and Dubai."        },
              { icon:"✨",title:"World Fusion",        desc:"India, Middle East and Europe — authentic flavours crafted together at one extraordinary table."  },
              { icon:"☕",title:"Premium Coffee Bar", desc:"Single-origin arabica, expert baristas, and Viennese coffee culture in every cup we serve."       },
            ].map((u,i) => (
              <RV key={i} delay={i*.1}>
                <div className="cg" style={{ padding:"44px 32px",textAlign:"center",borderRadius:2 }}>
                  <div style={{ fontSize:"2.1rem",marginBottom:22 }}>{u.icon}</div>
                  <h3 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.05rem",color:"var(--accentL)",marginBottom:14,fontWeight:600 }}>{u.title}</h3>
                  <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:".95rem",color:"var(--textDim)",lineHeight:1.85,fontStyle:"italic" }}>{u.desc}</p>
                </div>
              </RV>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding:"90px 24px" }}>
        <div style={{ maxWidth:1000,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:44,textAlign:"center" }}>
          {[["14+","Years of Excellence"],["3","Global Cuisines"],["80K+","Happy Guests"],["200+","Dishes Crafted"]].map(([n,l]) => (
            <RV key={l}>
              <div className="shim" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"2.8rem",fontWeight:700 }}>{n}</div>
              <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".56rem",letterSpacing:".28em",textTransform:"uppercase",color:"var(--textDim)",marginTop:10 }}>{l}</p>
            </RV>
          ))}
        </div>
      </section>

      {/* CHEF */}
      <section style={{ padding:"0 24px 110px",maxWidth:1340,margin:"0 auto" }}>
        <div className="tc" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center" }}>
          <RV>
            <div style={{ position:"relative" }}>
              <div style={{ position:"absolute",inset:-1,background:`linear-gradient(135deg,var(--accent),transparent,var(--gold))`,padding:2,zIndex:0 }}>
                <div style={{ background:"var(--b1)",width:"100%",height:"100%" }} />
              </div>
              <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=85" alt="Chef"
                style={{ width:"100%",height:520,objectFit:"cover",position:"relative",zIndex:1,display:"block" }} loading="lazy" />
              <div style={{ position:"absolute",bottom:-28,right:-28,background:"linear-gradient(135deg,var(--accent),var(--accentL))",padding:"22px 30px",zIndex:2 }}>
                <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"2.6rem",fontWeight:700,color:"#fff" }}>2010</p>
                <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".56rem",letterSpacing:".22em",textTransform:"uppercase",color:"rgba(255,255,255,.8)" }}>Est.</p>
              </div>
            </div>
          </RV>
          <RV delay={.2}>
            <SL label="The Visionary" />
            <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.5rem,3vw,2.4rem)",color:"var(--text)",marginBottom:8,fontWeight:300 }}>
              Chef <em className="shim" style={{ fontWeight:700 }}>Aarav Mehta</em>
            </h2>
            <GD />
            <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:"1rem",color:"var(--textDim)",lineHeight:2,marginTop:20,fontStyle:"italic" }}>
              Trained in the grand kitchens of Paris, Istanbul, and Mumbai, Chef Aarav Mehta returned to Hubballi with one bold vision: to bring the world's greatest flavours to a single extraordinary table.
            </p>
            <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:"1rem",color:"var(--textDim)",lineHeight:2,marginTop:16,fontStyle:"italic" }}>
              Every dish at Zafran reflects 14 years of obsessive pursuit — no shortcuts, no compromises, only the finest ingredients and techniques refined through decades.
            </p>
            <button className="btn-o" style={{ marginTop:32 }} onClick={() => {}}>Read His Story</button>
          </RV>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ background:"var(--b3)",borderTop:"1px solid rgba(var(--accentRGB),.08)",padding:"90px 24px" }}>
        <div style={{ maxWidth:800,margin:"0 auto",textAlign:"center" }}>
          <RV>
            <SL label="Guest Voices" />
            <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.5rem,3vw,2.4rem)",color:"var(--text)",fontWeight:300,marginBottom:52 }}>
              What They <em style={{ color:"var(--accentL)",fontWeight:700 }}>Say</em>
            </h2>
          </RV>
          <RV delay={.2}>
            <div style={{ opacity:fading?0:1,transition:"opacity .5s ease",padding:"0 20px" }}>
              <div style={{ fontSize:"3rem",color:"var(--gold)",marginBottom:20,letterSpacing:".05em" }}>
                {"★".repeat(REVIEWS[aT].stars)}
              </div>
              <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.15rem",color:"var(--text)",lineHeight:1.85,fontStyle:"italic",marginBottom:28 }}>
                "{REVIEWS[aT].text}"
              </p>
              <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".7rem",letterSpacing:".2em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:4 }}>{REVIEWS[aT].name}</p>
              <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:".88rem",color:"var(--textDim)",fontStyle:"italic" }}>{REVIEWS[aT].role}</p>
            </div>
          </RV>
          <div style={{ display:"flex",justifyContent:"center",gap:10,marginTop:36 }}>
            {REVIEWS.map((_,i) => (
              <div key={i} style={{ width:i===aT?32:8,height:3,background:i===aT?"var(--accentL)":"rgba(var(--accentRGB),.25)",transition:"width .4s ease,background .4s ease",cursor:"pointer" }} onClick={() => setAT(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section style={{ padding:"90px 24px" }}>
        <div style={{ maxWidth:1340,margin:"0 auto" }}>
          <RV><div style={{ textAlign:"center",marginBottom:54 }}><SL label="Recognition" /><h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"2.1rem",color:"var(--text)",fontWeight:300 }}>Awards & <em style={{ color:"var(--accentL)",fontWeight:700 }}>Acclaim</em></h2><GD /></div></RV>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:22 }}>
            {[["⭐","Best Fusion Restaurant","Karnataka Food Awards, 2023"],["🥇","Top World Cuisine","South India Dining, 2022"],["☕","Best Coffee Bar","Café Excellence, 2021"],["🏛️","Luxury Dining Award","Condé Nast India, 2024"]].map(([icon,award,org]) => (
              <RV key={award}>
                <div className="cg" style={{ padding:"38px 26px",textAlign:"center",borderRadius:2 }}>
                  <div style={{ fontSize:"1.7rem",marginBottom:18 }}>{icon}</div>
                  <p style={{ fontFamily:"'DM Serif Display',serif",color:"var(--accentL)",marginBottom:8,fontSize:"0.95rem",fontWeight:600 }}>{award}</p>
                  <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".2em",textTransform:"uppercase",color:"var(--textDim)" }}>{org}</p>
                </div>
              </RV>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ── ABOUT ─────────────────────────────────────────────────
function About({ theme }) {
  return (
    <div style={{ background:"var(--b1)",paddingTop:80 }}>
      <PH label="Our Story" title="About Zafran" theme={theme} />
      <section style={{ maxWidth:1340,margin:"0 auto",padding:"90px 24px" }}>
        <div className="tc" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"start" }}>
          <RV>
            <SL label="Est. 2010" />
            <h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.5rem,3vw,2.4rem)",color:"var(--text)",fontWeight:300,marginBottom:8 }}>
              A Journey Across <em className="shim" style={{ fontWeight:700 }}>Continents</em>
            </h2>
            <GD />
            <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:"1rem",color:"var(--textDim)",lineHeight:2,marginTop:20,fontStyle:"italic" }}>
              Zafran was born from a dream — to place the world's most extraordinary cuisines under one roof in the heart of Hubballi. What started as a 20-seat passion project in 2010 has grown into Karnataka's most celebrated world-cuisine destination.
            </p>
            <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:"1rem",color:"var(--textDim)",lineHeight:2,marginTop:16,fontStyle:"italic" }}>
              The name 'Zafran' — meaning saffron in Persian and Arabic — speaks to our soul: rare, precious, and transformative. Like saffron, we elevate everything we touch.
            </p>
          </RV>
          <RV delay={.2}>
            <div style={{ position:"relative" }}>
              <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=85" alt="Interior"
                style={{ width:"100%",height:460,objectFit:"cover" }} loading="lazy" />
              <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.6),transparent)" }} />
            </div>
          </RV>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ background:"var(--b3)",borderTop:"1px solid rgba(var(--accentRGB),.08)",padding:"90px 24px" }}>
        <div style={{ maxWidth:900,margin:"0 auto" }}>
          <RV><div style={{ textAlign:"center",marginBottom:64 }}><SL label="Our Journey" /><h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"clamp(1.5rem,3vw,2.4rem)",color:"var(--text)",fontWeight:300 }}>The <em style={{ color:"var(--accentL)",fontWeight:700 }}>Timeline</em></h2><GD /></div></RV>
          {TIMELINE.map((item,i) => (
            <RV key={i} delay={i*.12}>
              <div style={{ display:"flex",gap:40,alignItems:"flex-start",paddingBottom:44,position:"relative" }}>
                <div style={{ width:80,flexShrink:0,textAlign:"right" }}>
                  <span className="shim-gold" style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.05rem",fontWeight:700 }}>{item.year}</span>
                </div>
                <div style={{ position:"relative" }}>
                  <div style={{ width:14,height:14,background:"var(--accentL)",transform:"rotate(45deg)",position:"absolute",left:-47,top:4,boxShadow:"0 0 20px var(--accent)" }} />
                  {i < TIMELINE.length-1 && <div style={{ position:"absolute",left:-41,top:18,width:1,height:"calc(100% + 44px)",background:"linear-gradient(to bottom,var(--accentDim),transparent)" }} />}
                  <h3 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.05rem",color:"var(--text)",marginBottom:8,fontWeight:600 }}>{item.title}</h3>
                  <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:".95rem",color:"var(--textDim)",lineHeight:1.85,fontStyle:"italic" }}>{item.desc}</p>
                </div>
              </div>
            </RV>
          ))}
        </div>
      </section>

      {/* AWARDS */}
      <section style={{ padding:"90px 24px" }}>
        <div style={{ maxWidth:1340,margin:"0 auto" }}>
          <RV><div style={{ textAlign:"center",marginBottom:54 }}><SL label="Recognition" /><h2 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"2.1rem",color:"var(--text)",fontWeight:300 }}>Awards & <em style={{ color:"var(--accentL)",fontWeight:700 }}>Acclaim</em></h2><GD /></div></RV>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:22 }}>
            {[["⭐","Best Fusion Restaurant","Karnataka Food Awards, 2023"],["🥇","Top World Cuisine","South India Dining, 2022"],["☕","Best Coffee Bar","Café Excellence, 2021"],["🏛️","Luxury Dining Award","Condé Nast India, 2024"]].map(([icon,award,org]) => (
              <RV key={award}>
                <div className="cg" style={{ padding:"38px 26px",textAlign:"center",borderRadius:2 }}>
                  <div style={{ fontSize:"1.7rem",marginBottom:18 }}>{icon}</div>
                  <p style={{ fontFamily:"'DM Serif Display',serif",color:"var(--accentL)",marginBottom:8,fontSize:"0.95rem",fontWeight:600 }}>{award}</p>
                  <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".2em",textTransform:"uppercase",color:"var(--textDim)" }}>{org}</p>
                </div>
              </RV>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ── MENU ──────────────────────────────────────────────────
function Menu({ go, onAdd, initialFilter, theme }) {
  const [filter, setFilter] = useState(initialFilter || "All");
  const CATS = ["All","Indian","Middle Eastern","European"];
  const list = filter === "All" ? DISHES : DISHES.filter(d=>d.cuisine===filter);

  useEffect(() => { if (initialFilter) setFilter(initialFilter); },[initialFilter]);

  return (
    <div style={{ background:"var(--b1)",paddingTop:80 }}>
      <PH label="What We Serve" title="Our Menu" theme={theme} />

      {/* Cuisine showcase */}
      <div style={{ maxWidth:1340,margin:"0 auto",padding:"60px 24px 0" }}>
        <RV>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16,marginBottom:52 }}>
            {Object.entries(CUISINE_ITEMS).map(([cuisine,dishes]) => (
              <button key={cuisine} onClick={()=>setFilter(cuisine)}
                style={{ position:"relative",height:160,overflow:"hidden",cursor:"pointer",border:filter===cuisine?"2px solid var(--accentL)":"1px solid rgba(var(--accentRGB),.15)",background:"none",transition:"all .35s ease" }}>
                <img src={dishes[0].img} alt={cuisine} style={{ width:"100%",height:"100%",objectFit:"cover",opacity:.6,transition:"opacity .4s,transform .6s",transform:filter===cuisine?"scale(1.08)":"scale(1)" }} />
                <div style={{ position:"absolute",inset:0,background:filter===cuisine?"rgba(var(--accentRGB),.35)":"rgba(0,0,0,.5)",transition:"background .35s" }} />
                <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
                  <p style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",color:"#fff",fontWeight:filter===cuisine?700:400,letterSpacing:".05em" }}>{cuisine}</p>
                  <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".2em",color:"rgba(255,255,255,.7)",textTransform:"uppercase",marginTop:4 }}>{dishes.length} dishes</p>
                </div>
              </button>
            ))}
          </div>
        </RV>
      </div>

      <div style={{ display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap",padding:"0 24px 36px" }}>
        {CATS.map(f => <button key={f} className={`mtab ${filter===f?"act":""}`} onClick={()=>setFilter(f)}>{f}</button>)}
      </div>

      <div style={{ maxWidth:1340,margin:"0 auto",padding:"0 24px 110px",display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:30 }}>
        {list.map((d,i) => <DishCard key={`${filter}-${i}`} d={d} i={i} onAdd={onAdd} />)}
      </div>
    </div>
  );
}

// ── GALLERY ───────────────────────────────────────────────
function Gallery({ theme }) {
  const [filter, setFilter] = useState("All");
  const [lb, setLb] = useState(null);
  const list = filter === "All" ? GALLERY : GALLERY.filter(i=>i.cat===filter);

  return (
    <div style={{ background:"var(--b1)",paddingTop:80 }}>
      <PH label="Visual Story" title="Our Gallery" theme={theme} />
      <div style={{ display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap",padding:"44px 24px 36px" }}>
        {["All","Food","Interior","Events"].map(f => <button key={f} className={`mtab ${filter===f?"act":""}`} onClick={()=>setFilter(f)}>{f}</button>)}
      </div>
      <div style={{ maxWidth:1340,margin:"0 auto",padding:"0 24px 110px",columns:"3 260px",gap:14 }}>
        {list.map((item,i) => (
          <RV key={`${filter}-${i}`} delay={i*.05} style={{ marginBottom:14,breakInside:"avoid" }}>
            <div className="gi" onClick={()=>setLb(item)} style={{ border:"1px solid rgba(var(--accentRGB),.1)" }}>
              <img src={item.img} alt={item.title} style={{ width:"100%",display:"block" }} loading="lazy" />
              <div className="gov">
                <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".5rem",letterSpacing:".22em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:6 }}>{item.cat}</p>
                <p style={{ fontFamily:"'DM Serif Display',serif",color:"#fff",fontSize:"0.95rem",fontWeight:600 }}>{item.title}</p>
              </div>
            </div>
          </RV>
        ))}
      </div>
      {lb && (
        <div onClick={()=>setLb(null)} style={{ position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.96)",backdropFilter:"blur(28px)",display:"flex",alignItems:"center",justifyContent:"center",padding:24 }}>
          <button onClick={()=>setLb(null)} style={{ position:"absolute",top:24,right:32,background:"rgba(var(--accentRGB),.1)",border:"1px solid rgba(var(--accentRGB),.3)",cursor:"pointer",color:"var(--accentL)",fontSize:"0.95rem",width:40,height:40,display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
          <div onClick={e=>e.stopPropagation()} style={{ maxWidth:960,width:"100%" }}>
            <img src={lb.img} alt={lb.title} style={{ width:"100%",maxHeight:"80vh",objectFit:"contain" }} />
            <div style={{ textAlign:"center",marginTop:22 }}>
              <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".22em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:8 }}>{lb.cat}</p>
              <p style={{ fontFamily:"'DM Serif Display',serif",color:"#fff",fontSize:"1.5rem",fontWeight:600 }}>{lb.title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── CONTACT ───────────────────────────────────────────────
function Contact({ theme }) {
  const [form, setForm] = useState({ name:"",email:"",phone:"",date:"",msg:"" });
  const [sent, setSent] = useState(false);
  const [focus, setFocus] = useState(null);
  const sub = e => {
    e.preventDefault(); setSent(true);
    setTimeout(()=>setSent(false),5000);
    setForm({ name:"",email:"",phone:"",date:"",msg:"" });
  };

  return (
    <div style={{ background:"var(--b1)",paddingTop:80 }}>
      <PH label="Get In Touch" title="Reservations" theme={theme} />
      <section className="tc" style={{ maxWidth:1200,margin:"0 auto",padding:"80px 24px 110px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:72 }}>
        <RV>
          <div style={{ background:"var(--b3)",border:"1px solid rgba(var(--accentRGB),.15)",padding:"52px 44px",position:"relative" }}>
            <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,var(--accentL),var(--gold),var(--accentL),transparent)" }} />
            <SL label="Reserve Your Experience" />
            <h3 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.55rem",color:"var(--text)",marginBottom:8,fontWeight:300 }}>
              Book a <em style={{ color:"var(--accentL)",fontWeight:700 }}>Table</em>
            </h3>
            <GD />
            <div style={{ height:24 }} />

            {sent && (
              <div style={{ marginBottom:26,padding:"18px 22px",border:"1px solid rgba(var(--accentRGB),.4)",background:"rgba(var(--accentRGB),.08)",fontFamily:"'Inter',sans-serif",fontSize:".72rem",letterSpacing:".12em",color:"var(--accentL)" }}>
                ✓ Reservation received. We'll confirm within 24 hours.
              </div>
            )}

            <form onSubmit={sub} style={{ display:"flex",flexDirection:"column",gap:28 }}>
              {[
                { k:"name",  l:"Full Name",      t:"text",  ph:"Aarav Mehta",        req:true  },
                { k:"email", l:"Email Address",  t:"email", ph:"hello@example.com",  req:true  },
                { k:"phone", l:"Phone",          t:"tel",   ph:"+91 98765 43210",    req:false },
                { k:"date",  l:"Preferred Date", t:"date",  ph:"",                   req:false },
              ].map(f => (
                <div key={f.k}>
                  <label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:focus===f.k?"var(--accentL)":"var(--textDim)",display:"block",marginBottom:8,transition:"color .3s" }}>{f.l}</label>
                  <input type={f.t} placeholder={f.ph} className="inp" required={f.req} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})} onFocus={()=>setFocus(f.k)} onBlur={()=>setFocus(null)} />
                </div>
              ))}
              <div>
                <label style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".28em",textTransform:"uppercase",color:focus==="msg"?"var(--accentL)":"var(--textDim)",display:"block",marginBottom:8,transition:"color .3s" }}>Special Requests</label>
                <textarea rows={4} placeholder="Dietary requirements, occasion, seating preferences..." className="inp" style={{ resize:"none" }} value={form.msg} onChange={e=>setForm({...form,msg:e.target.value})} onFocus={()=>setFocus("msg")} onBlur={()=>setFocus(null)} />
              </div>
              <button type="submit" className="btn-p" style={{ width:"100%",padding:"18px",fontSize:".66rem",clipPath:"polygon(0 0,calc(100% - 16px) 0,100% 100%,16px 100%)" }}>Confirm Reservation</button>
            </form>
          </div>
        </RV>

        <RV delay={.2}>
          <div style={{ display:"flex",flexDirection:"column",gap:28 }}>
            <div style={{ background:"var(--b3)",border:"1px solid rgba(var(--accentRGB),.15)",padding:"38px",position:"relative" }}>
              <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,var(--accentL),transparent)" }} />
              <h3 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",color:"var(--accentL)",marginBottom:22,fontWeight:600 }}>Opening Hours</h3>
              {[["Monday – Friday","12:00 PM – 11:00 PM"],["Saturday","11:00 AM – 11:30 PM"],["Sunday","11:00 AM – 10:00 PM"]].map(([day,time]) => (
                <div key={day} style={{ display:"flex",justifyContent:"space-between",padding:"14px 0",borderBottom:"1px solid rgba(var(--accentRGB),.08)" }}>
                  <span style={{ fontFamily:"'Inter',sans-serif",fontSize:".82rem",color:"var(--textDim)",fontWeight:300 }}>{day}</span>
                  <span style={{ fontFamily:"'DM Serif Display',serif",fontSize:".92rem",color:"var(--text)",fontWeight:600 }}>{time}</span>
                </div>
              ))}
            </div>

            <div style={{ background:"var(--b3)",border:"1px solid rgba(var(--accentRGB),.15)",padding:"38px",position:"relative" }}>
              <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,var(--gold),transparent)" }} />
              <h3 style={{ fontFamily:"'DM Serif Display',serif",fontSize:"0.95rem",color:"var(--goldL)",marginBottom:22,fontWeight:600 }}>Find Us</h3>
              {[["📍","Address","12, MG Road, Hubballi, Karnataka 580 020"],["📞","Reservations","+91 836 4001 9999"],["✉️","Email","reserve@zafran.in"],["📸","Instagram","@zafran.hubballi"]].map(([icon,label,val]) => (
                <div key={label} style={{ display:"flex",alignItems:"flex-start",gap:16,marginBottom:20 }}>
                  <div className="cg" style={{ width:44,height:44,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",flexShrink:0,borderRadius:2 }}>{icon}</div>
                  <div>
                    <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".22em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:4 }}>{label}</p>
                    <p style={{ fontFamily:"'Crimson Pro',serif",fontSize:".92rem",color:"var(--textDim)",fontStyle:"italic" }}>{val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RV>
      </section>
    </div>
  );
}

// ── FOOTER ────────────────────────────────────────────────
function Footer({ go }) {
  return (
    <footer style={{ background:"var(--b2)",borderTop:"1px solid rgba(var(--accentRGB),.1)",padding:"70px 24px 32px" }}>
      <div style={{ maxWidth:1340,margin:"0 auto" }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:48,marginBottom:52 }}>
          <div>
            <div style={{ marginBottom:20 }}>
              <span style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.5rem",fontWeight:700,color:"var(--accentL)",letterSpacing:".12em" }}>ZAFRAN</span>
              <span style={{ fontFamily:"'DM Serif Display',serif",fontSize:"1.5rem",fontStyle:"italic",fontWeight:300,color:"var(--text)" }}>.</span>
            </div>
            <p style={{ fontFamily:"'Crimson Pro',serif",color:"var(--textDim)",fontSize:".95rem",lineHeight:1.9,maxWidth:280,fontStyle:"italic" }}>
              World cuisine. One table. Indian spices, Arabic shawarma, and European elegance — since 2010.
            </p>
          </div>
          <div>
            <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".32em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:20 }}>Navigate</p>
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              {NAV.map(p => <button key={p} onClick={() => go(p)} style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Inter',sans-serif",fontSize:".78rem",fontWeight:300,color:"var(--textDim)",textAlign:"left",transition:"color .3s",padding:0 }}
                onMouseOver={e=>e.target.style.color="var(--accentL)"} onMouseOut={e=>e.target.style.color="var(--textDim)"}>{p}</button>)}
            </div>
          </div>
          <div>
            <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".32em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:20 }}>Cuisines</p>
            {["🥙 Shawarma & Mezze","🍚 Indian Biryani","☕ European Coffee","🍛 Butter Chicken","🍝 Truffle Pasta"].map(item => (
              <p key={item} style={{ fontFamily:"'Inter',sans-serif",fontSize:".78rem",color:"var(--textDim)",fontWeight:300,marginBottom:11 }}>{item}</p>
            ))}
          </div>
          <div>
            <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".52rem",letterSpacing:".32em",textTransform:"uppercase",color:"var(--accentL)",marginBottom:20 }}>Contact</p>
            {["12, MG Road, Hubballi","Karnataka 580 020","","+91 836 4001 9999","reserve@zafran.in"].map((line,i) => (
              <p key={i} style={{ fontFamily:"'Inter',sans-serif",fontSize:".78rem",color:"var(--textDim)",fontWeight:300,marginBottom:8 }}>{line}</p>
            ))}
          </div>
        </div>
        <div style={{ borderTop:"1px solid rgba(var(--accentRGB),.08)",paddingTop:24,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14 }}>
          <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".58rem",letterSpacing:".15em",color:"var(--textDim)",fontWeight:300 }}>© 2025 Zafran World Cuisine. All rights reserved.</p>
          <p style={{ fontFamily:"'Inter',sans-serif",fontSize:".58rem",letterSpacing:".15em",color:"var(--textDim)",fontWeight:300 }}>Crafted with ❤️ in Hubballi</p>
        </div>
      </div>
    </footer>
  );
}

// ── APP ROOT ──────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("Home");
  const [menuFilter, setMenuFilter] = useState(null);
  const [theme, setTheme] = useState("midnight");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [toast, setToast] = useState({ msg:"", visible:false });

  const go = (p, filter=null) => {
    setPage(p);
    if (filter) setMenuFilter(filter);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const showToast = (msg) => {
    setToast({ msg, visible:true });
    setTimeout(() => setToast({ msg:"", visible:false }), 2500);
  };

  const addToCart = useCallback((dish) => {
    setCart(c => {
      const idx = c.findIndex(i=>i.name===dish.name);
      if (idx >= 0) {
        const n = [...c]; n[idx].qty++; return n;
      }
      return [...c, { ...dish, qty:1 }];
    });
    showToast(`${dish.name} added to cart`);
  }, []);

  const PAGES = { Home, About, Menu, Gallery, Contact };
  const Page = PAGES[page] || Home;

  const pageProps = {
    go, theme,
    ...(page === "Home" && { onAdd: addToCart }),
    ...(page === "Menu" && { onAdd: addToCart, initialFilter: menuFilter }),
  };

  return (
    <div style={{ minHeight:"100vh",background:"var(--b1)" }}>
      <GlobalStyles theme={theme} />
      <Toast msg={toast.msg} visible={toast.visible} />
      <Navbar page={page} go={go} theme={theme} setTheme={setTheme} cart={cart} setCartOpen={setCartOpen} />
      <main>
        <Page {...pageProps} />
      </main>
      <Footer go={go} />
      {cartOpen && (
        <CartPanel
          cart={cart}
          setCart={setCart}
          onClose={() => setCartOpen(false)}
          onCheckout={() => { setCartOpen(false); setPayOpen(true); }}
        />
      )}
      {payOpen && (
        <PaymentModal
          cart={cart}
          onClose={() => setPayOpen(false)}
          onSuccess={() => { setCart([]); showToast("Order placed successfully!"); }}
        />
      )}
    </div>
  );
}