import { useState, useEffect, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');`;

const T = {
  bg:"#05070f", s1:"#090d1a", s2:"#0d1222", card:"#101828",
  b1:"#182038", b2:"#1e2c4a", b3:"#263660",
  gold:"#d4a843", goldL:"#f5cc6e", goldD:"#7a6028",
  em:"#16d96e", emD:"#052415",
  ruby:"#f04848", rubyD:"#3a0e0e",
  sky:"#38a4e2", skyD:"#0a2038",
  violet:"#9466f2", violetD:"#1c0e3a",
  amber:"#e08830", amberD:"#361f08",
  rose:"#e05870", roseD:"#380e18",
  teal:"#14c8a8", tealD:"#042820",
  txt:"#ece8e0", txtM:"#637a96", txtD:"#32465e",
  glass:"rgba(255,255,255,0.03)", glassB:"rgba(255,255,255,0.07)",
};

const BRAND = {
  tesco:{bg:"#EE1C25",fg:"#fff",text:"Tesco"}, asda:{bg:"#78BE20",fg:"#fff",text:"ASDA"},
  sainsburys:{bg:"#F06C00",fg:"#fff",text:"S'burys"}, morrisons:{bg:"#FFED00",fg:"#1a1a00",text:"Morri"},
  waitrose:{bg:"#1a5c28",fg:"#fff",text:"Waitrs"}, aldi:{bg:"#0066CC",fg:"#fff",text:"ALDI"},
  lidl:{bg:"#0050AA",fg:"#FFD700",text:"LIDL"}, marks:{bg:"#000",fg:"#fff",text:"M&S"},
  iceland:{bg:"#cc0000",fg:"#fff",text:"Icelnd"}, coop:{bg:"#00B1E7",fg:"#fff",text:"Co-op"},
  puregym:{bg:"#E4002B",fg:"#fff",text:"PGym"}, davidlloyd:{bg:"#003087",fg:"#fff",text:"DL"},
  thegym:{bg:"#ff5500",fg:"#fff",text:"Gym"}, jdsports:{bg:"#111",fg:"#FFD700",text:"JD"},
  primark:{bg:"#004B87",fg:"#fff",text:"Primark"}, next:{bg:"#111",fg:"#fff",text:"NEXT"},
  amazon:{bg:"#232F3E",fg:"#FF9900",text:"amzn"}, ebay:{bg:"#fff",fg:"#E53238",text:"ebay"},
  argos:{bg:"#E31837",fg:"#fff",text:"Argos"}, ikea:{bg:"#0058A3",fg:"#FFDA1A",text:"IKEA"},
  bp:{bg:"#009900",fg:"#fff",text:"bp"}, shell:{bg:"#FBCE07",fg:"#DD1D21",text:"Shell"},
  esso:{bg:"#E31837",fg:"#fff",text:"Esso"}, jet:{bg:"#E4002B",fg:"#fff",text:"JET"},
  nhs:{bg:"#005EB8",fg:"#fff",text:"NHS"}, boots:{bg:"#00407A",fg:"#fff",text:"Boots"},
  specsavers:{bg:"#E4002B",fg:"#fff",text:"Specs"}, mcdonalds:{bg:"#DA291C",fg:"#FFC72C",text:"McDo"},
  greggs:{bg:"#003087",fg:"#fff",text:"Greggs"}, costa:{bg:"#6B1D32",fg:"#fff",text:"Costa"},
  kfc:{bg:"#F40027",fg:"#fff",text:"KFC"}, subway:{bg:"#009743",fg:"#FFC600",text:"Subwy"},
  pret:{bg:"#862633",fg:"#fff",text:"Pret"}, nandos:{bg:"#E4002B",fg:"#fff",text:"Nando"},
  starbucks:{bg:"#00704A",fg:"#fff",text:"Stbks"}, netflix:{bg:"#E50914",fg:"#fff",text:"NFLX"},
  spotify:{bg:"#191414",fg:"#1DB954",text:"Spfy"}, disney:{bg:"#113CCF",fg:"#fff",text:"D+"},
  sky:{bg:"#0060FF",fg:"#fff",text:"Sky"}, appletv:{bg:"#111",fg:"#fff",text:"ATV"},
  primevideo:{bg:"#00A8E0",fg:"#fff",text:"Prime"}, o2:{bg:"#0066FF",fg:"#fff",text:"O2"},
  vodafone:{bg:"#E60000",fg:"#fff",text:"Voda"}, ee:{bg:"#00B0CA",fg:"#fff",text:"EE"},
  three:{bg:"#00579E",fg:"#fff",text:"Three"}, virgin:{bg:"#E60000",fg:"#fff",text:"Vrgn"},
  bt:{bg:"#8F00FF",fg:"#fff",text:"BT"}, barclays:{bg:"#00AEEF",fg:"#fff",text:"Brcly"},
  hsbc:{bg:"#DB0011",fg:"#fff",text:"HSBC"}, lloyds:{bg:"#006A4D",fg:"#fff",text:"Lloyds"},
  natwest:{bg:"#5A0A78",fg:"#fff",text:"NatWst"}, halifax:{bg:"#005EB8",fg:"#fff",text:"Hlfx"},
  santander:{bg:"#EC0000",fg:"#fff",text:"Sntndr"}, monzo:{bg:"#FF3464",fg:"#fff",text:"monzo"},
  starling:{bg:"#6935D3",fg:"#fff",text:"Strlng"}, revolut:{bg:"#0075EB",fg:"#fff",text:"Rvlut"},
  nationwide:{bg:"#00254A",fg:"#fff",text:"Ntnwde"}, nationwide_mor:{bg:"#00254A",fg:"#fff",text:"NW Mrt"},
  unknown:{bg:"#2a2a3a",fg:"#888",text:"?"},
};

function BrandLogo({id,size=40,radius}){
  const b=BRAND[id]||BRAND.unknown; const r=radius||Math.round(size*.26);
  const fs=size<=32?size*.28:size<=48?size*.24:size*.22;
  return <div style={{width:size,height:size,borderRadius:r,background:b.bg,color:b.fg,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans'",fontWeight:700,fontSize:fs,flexShrink:0,letterSpacing:"-0.02em",border:"1px solid rgba(255,255,255,0.08)",overflow:"hidden",lineHeight:1,userSelect:"none"}}>{b.text.length>5?b.text.slice(0,5):b.text}</div>;
}

const CSS=`
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body{background:${T.bg};color:${T.txt};font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:${T.b2};border-radius:4px;}
input,select,textarea{font-family:'DM Sans';}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideInRight{from{opacity:0;transform:translateX(120%);}to{opacity:1;transform:translateX(0);}}
@keyframes slideOutRight{from{opacity:1;transform:translateX(0);}to{opacity:0;transform:translateX(120%);}}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes bellRing{0%,100%{transform:rotate(0);}15%{transform:rotate(14deg);}30%{transform:rotate(-12deg);}45%{transform:rotate(10deg);}60%{transform:rotate(-8deg);}75%{transform:rotate(5deg);}}
@keyframes pop{0%{transform:scale(.7);opacity:0}70%{transform:scale(1.08);}100%{transform:scale(1);opacity:1;}}
.fu{animation:fadeUp .38s cubic-bezier(.22,.68,0,1.1) both;}
.fi{animation:fadeIn .22s ease both;}
.pop{animation:pop .32s cubic-bezier(.22,.68,0,1.1) both;}
.toast-in{animation:slideInRight .35s cubic-bezier(.22,.68,0,1.1) both;}
.toast-out{animation:slideOutRight .28s ease both;}
.card{background:${T.card};border:1px solid ${T.b1};border-radius:18px;position:relative;overflow:hidden;}
.card::before{content:'';position:absolute;top:0;left:18px;right:18px;height:1px;background:linear-gradient(90deg,transparent,${T.goldD}55,transparent);}
.btn{font-family:'DM Sans';font-weight:600;font-size:13px;letter-spacing:.01em;border:none;border-radius:11px;padding:11px 22px;cursor:pointer;transition:all .18s;}
.btn-gold{background:linear-gradient(135deg,${T.gold},${T.goldL});color:#06080e;}
.btn-gold:hover{transform:translateY(-1px);box-shadow:0 8px 26px ${T.gold}44;}
.btn-white{background:#fff;color:#06080e;font-weight:700;}
.btn-white:hover{background:#f0ede8;transform:translateY(-1px);}
.btn-ghost{background:transparent;color:${T.txtM};border:1.5px solid ${T.b2};}
.btn-ghost:hover{border-color:${T.b3};color:${T.txt};}
.btn-em{background:${T.emD};color:${T.em};border:1px solid ${T.em}30;}
.btn-amber{background:${T.amberD};color:${T.amber};border:1px solid ${T.amber}30;}
.nav{display:flex;align-items:center;gap:10px;width:100%;padding:10px 13px;border-radius:11px;border:1px solid transparent;background:none;color:${T.txtD};font-family:'DM Sans';font-size:13px;cursor:pointer;transition:all .14s;text-align:left;}
.nav:hover{background:${T.glass};color:${T.txtM};border-color:${T.glassB};}
.nav.on{background:linear-gradient(135deg,${T.gold}16,${T.gold}07);color:${T.goldL};border-color:${T.gold}28;font-weight:600;}
.pill{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:20px;line-height:1.4;}
.pg{background:${T.gold}18;color:${T.gold};border:1px solid ${T.gold}28;}
.pe{background:${T.emD};color:${T.em};border:1px solid ${T.em}28;}
.pr{background:${T.rubyD};color:${T.ruby};border:1px solid ${T.ruby}28;}
.pa{background:${T.amberD};color:${T.amber};border:1px solid ${T.amber}28;}
.ps{background:${T.skyD};color:${T.sky};border:1px solid ${T.sky}28;}
.pv{background:${T.violetD};color:${T.violet};border:1px solid ${T.violet}28;}
.pt{background:${T.tealD};color:${T.teal};border:1px solid ${T.teal}28;}
input[type=text],input[type=email],input[type=password],input[type=number],select{background:rgba(255,255,255,0.05);border:1.5px solid rgba(255,255,255,0.09);border-radius:12px;padding:14px 16px;color:#fff;font-size:14px;width:100%;outline:none;transition:all .15s;}
select option{background:${T.card};color:${T.txt};}
input::placeholder{color:rgba(255,255,255,0.28);}
input:focus,select:focus{border-color:${T.gold}80;background:rgba(255,255,255,0.08);box-shadow:0 0 0 4px ${T.gold}10;}
.tag{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:500;background:${T.glass};border:1px solid ${T.glassB};color:${T.txtM};cursor:pointer;transition:all .14s;}
.tag:hover,.tag.on{background:${T.gold}18;border-color:${T.gold}40;color:${T.goldL};}
.mob-nav{display:none;position:fixed;bottom:0;left:0;right:0;background:${T.s1};border-top:1px solid ${T.b2};padding:6px 0 env(safe-area-inset-bottom,8px);z-index:100;}
@media(max-width:768px){
  .sidebar{display:none!important;}
  .mob-nav{display:flex!important;}
  .mob-bar{display:flex!important;}
  .g2{grid-template-columns:1fr!important;}
  .g3{grid-template-columns:1fr 1fr!important;}
  .main{padding:14px 14px 90px!important;}
  .left-panel{display:none!important;}
}
@media(min-width:769px){.mob-bar{display:none!important;}}
`;

// ─── DATA ──────────────────────────────────────────────────────────────────────
const SEED_TX=[
  {id:1,brand:"tesco",    name:"Tesco Superstore",  cat:"Groceries",    amount:124.50,date:"Mar 6", time:"14:32",place:"Dartford Retail Park", paidBy:"Alex",  avgSpend:118},
  {id:2,brand:"bp",       name:"BP Petrol",          cat:"Petrol",       amount:72.00, date:"Mar 6", time:"08:15",place:"Stone, Dartford",       paidBy:"Sarah", avgSpend:68},
  {id:3,brand:"costa",    name:"Costa Coffee",       cat:"Dining",       amount:9.80,  date:"Mar 5", time:"11:22",place:"Bluewater Centre",      paidBy:"Sarah", avgSpend:8.50},
  {id:4,brand:"amazon",   name:"Amazon",             cat:"Online",       amount:43.97, date:"Mar 4", time:"21:30",place:"Online",                paidBy:"Alex",  avgSpend:35},
  {id:5,brand:"puregym",  name:"PureGym",            cat:"Fitness",      amount:24.99, date:"Mar 1", time:"00:01",place:"Direct Debit",          paidBy:"Alex",  avgSpend:24.99},
  {id:6,brand:"tesco",    name:"Tesco Express",      cat:"Groceries",    amount:22.40, date:"Mar 3", time:"18:45",place:"Dartford High Street",  paidBy:"Sarah", avgSpend:20},
  {id:7,brand:"mcdonalds",name:"McDonald's",         cat:"Dining",       amount:14.60, date:"Mar 2", time:"12:10",place:"Dartford Retail Park",  paidBy:"Alex",  avgSpend:12},
  {id:8,brand:"tesco",    name:"Tesco Superstore",   cat:"Groceries",    amount:98.30, date:"Feb 28",time:"15:20",place:"Dartford Retail Park",  paidBy:"Alex",  avgSpend:118},
  {id:9,brand:"shell",    name:"Shell Petrol",       cat:"Petrol",       amount:68.50, date:"Feb 26",time:"07:45",place:"A2 London Road",        paidBy:"Sarah", avgSpend:65},
  {id:10,brand:"greggs",  name:"Greggs",             cat:"Dining",       amount:6.40,  date:"Mar 5", time:"09:10",place:"Dartford High St",      paidBy:"Sarah", avgSpend:5},
  {id:11,brand:"netflix", name:"Netflix",            cat:"Entertainment",amount:17.99, date:"Mar 1", time:"00:01",place:"Direct Debit",          paidBy:"Alex",  avgSpend:17.99},
  {id:12,brand:"spotify", name:"Spotify Family",     cat:"Entertainment",amount:17.99, date:"Mar 1", time:"00:01",place:"Direct Debit",          paidBy:"Alex",  avgSpend:17.99},
  {id:13,brand:"boots",   name:"Boots",              cat:"Health",       amount:18.40, date:"Mar 4", time:"13:30",place:"Dartford High Street",  paidBy:"Sarah", avgSpend:15},
  {id:14,brand:"costa",   name:"Costa Coffee",       cat:"Dining",       amount:8.60,  date:"Mar 2", time:"08:45",place:"Dartford Station",      paidBy:"Alex",  avgSpend:8.50},
  {id:15,brand:"primark", name:"Primark",            cat:"Fashion",      amount:34.50, date:"Feb 27",time:"14:00",place:"Bluewater Centre",      paidBy:"Sarah", avgSpend:40},
];

const CAP_DEFS=[
  {cat:"Groceries",   icon:"🛒",color:"em",    cap:500},
  {cat:"Dining",      icon:"🍽️",color:"rose",  cap:250},
  {cat:"Petrol",      icon:"⛽",color:"amber", cap:200},
  {cat:"Entertainment",icon:"🎬",color:"violet",cap:120},
  {cat:"Fitness",     icon:"💪",color:"sky",   cap:100},
  {cat:"Online",      icon:"📦",color:"teal",  cap:150},
  {cat:"Health",      icon:"💊",color:"sky",   cap:80},
  {cat:"Fashion",     icon:"👗",color:"rose",  cap:100},
];

const SEED_BILLS=[
  {brand:"nationwide_mor",name:"Nationwide Mortgage",amount:2100,due:"10 Mar",daysLeft:4,auto:false,cat:"Housing",paid:false},
  {brand:"puregym",      name:"PureGym",             amount:24.99,due:"7 Mar",daysLeft:1,auto:true, cat:"Fitness",paid:false},
  {brand:"netflix",      name:"Netflix",             amount:17.99,due:"7 Mar",daysLeft:1,auto:true, cat:"Ent",    paid:false},
  {brand:"ee",           name:"EE Mobile",           amount:42.00,due:"9 Mar",daysLeft:3,auto:true, cat:"Mobile", paid:false},
  {brand:"sky",          name:"Sky TV & Broadband",  amount:52.00,due:"12 Mar",daysLeft:6,auto:true,cat:"Broad",  paid:false},
  {brand:"spotify",      name:"Spotify Family",      amount:17.99,due:"15 Mar",daysLeft:9,auto:true,cat:"Ent",    paid:false},
];

const SPEND_TREND=[{m:"Oct",v:1820},{m:"Nov",v:2240},{m:"Dec",v:2980},{m:"Jan",v:1950},{m:"Feb",v:2100},{m:"Mar",v:1364}];

const ALL_BANKS=[
  {id:"barclays",name:"Barclays",tagline:"Connect in 30 seconds"},
  {id:"hsbc",name:"HSBC",tagline:"Instant sync"},
  {id:"lloyds",name:"Lloyds Bank",tagline:"Open Banking ready"},
  {id:"natwest",name:"NatWest",tagline:"Real-time alerts"},
  {id:"halifax",name:"Halifax",tagline:"Auto-categorisation"},
  {id:"santander",name:"Santander",tagline:"Secure connection"},
  {id:"monzo",name:"Monzo",tagline:"Instant notifications"},
  {id:"starling",name:"Starling Bank",tagline:"Best open banking"},
  {id:"revolut",name:"Revolut",tagline:"Multi-currency"},
  {id:"nationwide",name:"Nationwide",tagline:"Building society"},
];
const ALL_STORES=[
  {id:"tesco",cat:"Groceries"},{id:"asda",cat:"Groceries"},{id:"sainsburys",cat:"Groceries"},
  {id:"morrisons",cat:"Groceries"},{id:"waitrose",cat:"Groceries"},{id:"aldi",cat:"Groceries"},
  {id:"lidl",cat:"Groceries"},{id:"marks",cat:"Groceries"},{id:"iceland",cat:"Groceries"},{id:"coop",cat:"Groceries"},
  {id:"puregym",cat:"Fitness"},{id:"davidlloyd",cat:"Fitness"},{id:"thegym",cat:"Fitness"},
  {id:"mcdonalds",cat:"Dining"},{id:"greggs",cat:"Dining"},{id:"costa",cat:"Dining"},
  {id:"kfc",cat:"Dining"},{id:"subway",cat:"Dining"},{id:"pret",cat:"Dining"},{id:"nandos",cat:"Dining"},{id:"starbucks",cat:"Dining"},
  {id:"netflix",cat:"Entertainment"},{id:"spotify",cat:"Entertainment"},{id:"disney",cat:"Entertainment"},
  {id:"sky",cat:"Entertainment"},{id:"appletv",cat:"Entertainment"},{id:"primevideo",cat:"Entertainment"},
  {id:"bp",cat:"Petrol"},{id:"shell",cat:"Petrol"},{id:"esso",cat:"Petrol"},{id:"jet",cat:"Petrol"},
  {id:"amazon",cat:"Online"},{id:"ebay",cat:"Online"},{id:"argos",cat:"Home"},{id:"ikea",cat:"Home"},
  {id:"jdsports",cat:"Fashion"},{id:"primark",cat:"Fashion"},{id:"next",cat:"Fashion"},
  {id:"boots",cat:"Health"},{id:"specsavers",cat:"Health"},{id:"nhs",cat:"Health"},
  {id:"o2",cat:"Mobile"},{id:"vodafone",cat:"Mobile"},{id:"ee",cat:"Mobile"},{id:"three",cat:"Mobile"},
  {id:"virgin",cat:"Broadband"},{id:"bt",cat:"Broadband"},
];

const NOTIF_SEED=[
  {id:1,type:"spend",   brand:"tesco",         title:"Payment confirmed — Tesco",       body:"£124.50 at Tesco Dartford · 14:32 · Alex. Groceries cap updated.",         time:"Just now",  read:false,action:"View"},
  {id:2,type:"spend",   brand:"bp",            title:"Payment confirmed — BP Petrol",   body:"£72.00 at BP Stone · 08:15 · Sarah. Petrol cap: £140 of £200 used.",        time:"2 hrs ago", read:false,action:"View"},
  {id:3,type:"reminder1",brand:"puregym",      title:"PureGym out tomorrow 📅",         body:"£24.99 direct debit on 7 Mar. Auto-pay ON — nothing to do.",                time:"5 hrs ago", read:false,action:"View bill"},
  {id:4,type:"reminder1",brand:"netflix",      title:"Netflix renews tomorrow 📅",      body:"£17.99 on 7 Mar. Auto-pay ON. You've watched 14 hrs this month.",           time:"5 hrs ago", read:false,action:"View bill"},
  {id:5,type:"reminder3",brand:"nationwide_mor",title:"Mortgage in 4 days 📅",         body:"£2,100 due 10 Mar. Auto-pay OFF — please action this before the due date.", time:"Yesterday", read:false,action:"View bill"},
  {id:6,type:"cap",     brand:null,            title:"Dining at 87% this month 📊",     body:"£218 of £250 used. £32 left for 25 more days.",                             time:"2 days ago",read:true, action:"View cap"},
  {id:7,type:"goal",    brand:null,            title:"Vacation goal — 70% there ✈️",   body:"£3,500 of £5,000 saved. Only £1,500 to go — ahead of schedule!",           time:"3 days ago",read:true, action:"View goal"},
  {id:8,type:"summary", brand:null,            title:"Your weekly summary 📊",          body:"£892 spent this week — 14% less than last week. On track.",                 time:"5 days ago",read:true, action:"Full report"},
];

const TYPE_COLOR={spend:T.em,paid:T.teal,reminder1:T.amber,reminder3:T.gold,cap:T.sky,goal:T.gold,chore:T.violet,summary:T.sky};
const TYPE_ICON={spend:"💳",paid:"✅",reminder1:"📅",reminder3:"📅",cap:"📊",goal:"🎯",chore:"🎉",summary:"📊"};

const GROUP_TYPES=[
  {id:"family",   label:"Family",        icon:"🏠",desc:"Parents, kids & shared household",    color:T.gold},
  {id:"couple",   label:"Couple",        icon:"💑",desc:"Two partners managing money together", color:T.rose},
  {id:"solo",     label:"Individual",    icon:"🙋",desc:"Just me — personal finance",           color:T.sky},
  {id:"flatmates",label:"Flatmates",     icon:"🏢",desc:"Shared flat or house expenses",        color:T.violet},
  {id:"business", label:"Small Business",icon:"💼",desc:"Business expenses & team budgets",     color:T.em},
];
const GROUP_MEMBERS={
  family:    [{id:1,name:"Alex Johnson",  role:"admin", color:T.gold},{id:2,name:"Sarah Johnson", role:"admin",  color:T.rose},{id:3,name:"Jamie Johnson",role:"viewer",color:T.em,  age:14}],
  couple:    [{id:1,name:"Alex Chen",     role:"admin", color:T.sky}, {id:2,name:"Jordan Lee",    role:"admin",  color:T.violet}],
  solo:      [{id:1,name:"Sam Rivera",    role:"admin", color:T.teal}],
  flatmates: [{id:1,name:"Marcus Webb",   role:"admin", color:T.violet},{id:2,name:"Priya Sharma", role:"admin", color:T.amber},{id:3,name:"Tom Ellis",    role:"viewer",color:T.sky}],
  business:  [{id:1,name:"Marcus Webb",   role:"admin", color:T.em},  {id:2,name:"Finance Team",  role:"viewer", color:T.sky}],
};

// ─── HELPERS ───────────────────────────────────────────────────────────────────
function Av({name,color,size=36,img}){
  const i=name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  if(img) return <img src={img} alt={name} style={{width:size,height:size,borderRadius:"50%",objectFit:"cover",flexShrink:0,border:`2px solid ${color}50`}}/>;
  return <div style={{width:size,height:size,borderRadius:"50%",background:`linear-gradient(135deg,${color}cc,${color}55)`,border:`1px solid ${color}50`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"'DM Sans'",fontWeight:700,fontSize:size*.34,flexShrink:0}}>{i}</div>;
}
function PBar({val,max,color=T.gold,h=5}){
  const p=Math.min((val/max)*100,100);
  return <div style={{height:h,background:T.b1,borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${p}%`,background:p>=100?T.ruby:p>=80?T.amber:color,borderRadius:3,transition:"width .9s cubic-bezier(.22,.68,0,1)"}}/></div>;
}
function Head({sup,h,right}){
  return(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:24}}>
      <div>
        <p style={{fontFamily:"'DM Sans'",color:T.goldD,fontSize:10,letterSpacing:".18em",textTransform:"uppercase",marginBottom:5,fontWeight:600}}>{sup}</p>
        <h1 style={{fontFamily:"'Cormorant Garamond'",fontSize:30,fontWeight:500,color:T.txt,lineHeight:1.1}}>{h}</h1>
      </div>
      {right}
    </div>
  );
}
function Empty({icon,msg,action,onAction}){
  return(
    <div style={{padding:"30px 20px",textAlign:"center"}}>
      <p style={{fontSize:28,marginBottom:10}}>{icon}</p>
      <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtD,lineHeight:1.6,marginBottom:action?14:0}}>{msg}</p>
      {action&&<button className="btn btn-ghost" style={{fontSize:12}} onClick={onAction}>{action}</button>}
    </div>
  );
}

function computeCaps(txns,defs){
  return defs.map(d=>({...d,spent:Math.round(txns.filter(t=>t.cat===d.cat).reduce((a,t)=>a+t.amount,0)*100)/100}));
}
function computeHealth(txns,defs,bills){
  let s=100;
  computeCaps(txns,defs).forEach(c=>{const p=c.spent/c.cap; if(p>1)s-=12; else if(p>.9)s-=6; else if(p>.8)s-=3;});
  bills.filter(b=>!b.paid&&b.daysLeft<=0).forEach(()=>s-=10);
  bills.filter(b=>!b.auto&&!b.paid&&b.daysLeft<=3).forEach(()=>s-=5);
  return Math.max(30,Math.min(100,Math.round(s)));
}

// ─── TOAST ─────────────────────────────────────────────────────────────────────
function Toast({notif,onDismiss}){
  const c=TYPE_COLOR[notif.type]||T.sky;
  useEffect(()=>{const t=setTimeout(onDismiss,5500);return()=>clearTimeout(t);},[]);
  return(
    <div className="toast-in" style={{background:T.s1,border:`1px solid ${c}40`,borderRadius:16,padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start",boxShadow:`0 14px 44px rgba(0,0,0,.65)`,maxWidth:340,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:c}}/>
      {notif.brand?<BrandLogo id={notif.brand} size={38}/>:<div style={{width:38,height:38,borderRadius:11,background:c+"18",border:`1px solid ${c}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{TYPE_ICON[notif.type]}</div>}
      <div style={{flex:1,minWidth:0}}>
        <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt,marginBottom:3,lineHeight:1.3}}>{notif.title}</p>
        <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.4}}>{notif.body.slice(0,88)}{notif.body.length>88?"…":""}</p>
      </div>
      <button onClick={onDismiss} style={{background:"none",border:"none",color:T.txtD,cursor:"pointer",fontSize:16,flexShrink:0}}>×</button>
    </div>
  );
}
function Bell({count,onClick,ringing}){
  return(
    <button onClick={onClick} style={{position:"relative",background:count>0?T.gold+"18":"transparent",border:`1.5px solid ${count>0?T.gold+"50":T.b2}`,borderRadius:12,width:42,height:42,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .18s",flexShrink:0,animation:ringing?"bellRing .5s ease both":"none"}}>
      <span style={{fontSize:18}}>🔔</span>
      {count>0&&<div style={{position:"absolute",top:-4,right:-4,minWidth:17,height:17,borderRadius:9,background:T.ruby,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans'",fontSize:9,fontWeight:700,color:"#fff",padding:"0 3px"}}>{count>9?"9+":count}</div>}
    </button>
  );
}

// ─── ADD TX MODAL ───────────────────────────────────────────────────────────────
function AddTxModal({onAdd,onClose,user}){
  const partner=user.groupType==="couple"?"Jordan":user.groupType==="family"?"Sarah":user.groupType==="flatmates"?"Priya":null;
  const payers=[user.displayName||user.name.split(" ")[0],...(partner?[partner]:[])];
  const [form,setForm]=useState({name:"",amount:"",cat:"Groceries",paidBy:payers[0],note:""});
  const u=(k,v)=>setForm(p=>({...p,[k]:v}));
  const catBrand={Groceries:"tesco",Dining:"costa",Petrol:"bp",Entertainment:"netflix",Fitness:"puregym",Online:"amazon",Health:"boots",Fashion:"primark"};
  const cats=["Groceries","Dining","Petrol","Entertainment","Fitness","Online","Health","Fashion","Travel","Other"];
  const submit=()=>{
    if(!form.name||!form.amount||isNaN(+form.amount)||+form.amount<=0) return;
    const now=new Date(); const mn=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    onAdd({id:Date.now(),brand:catBrand[form.cat]||"unknown",name:form.name,cat:form.cat,amount:parseFloat(form.amount),date:`${mn[now.getMonth()]} ${now.getDate()}`,time:`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`,place:"Manual entry",paidBy:form.paidBy,avgSpend:0,note:form.note,manual:true});
    onClose();
  };
  return(
    <div className="fi" style={{position:"fixed",inset:0,background:"rgba(0,0,0,.88)",zIndex:400,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
      <div className="fu" style={{background:T.s1,borderRadius:"20px 20px 0 0",border:`1px solid ${T.b2}`,borderBottom:"none",width:"100%",maxWidth:520,padding:"28px 26px 34px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <h3 style={{fontFamily:"'Cormorant Garamond'",fontSize:24,color:T.txt}}>Add a Payment</h3>
          <button onClick={onClose} style={{background:"none",border:"none",color:T.txtD,cursor:"pointer",fontSize:22}}>×</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          <div>
            <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:6,letterSpacing:".06em",textTransform:"uppercase"}}>What was it?</label>
            <input type="text" placeholder="e.g. Tesco, Costa, Amazon…" value={form.name} onChange={e=>u("name",e.target.value)}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div>
              <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:6,letterSpacing:".06em",textTransform:"uppercase"}}>Amount (£)</label>
              <input type="number" placeholder="0.00" value={form.amount} onChange={e=>u("amount",e.target.value)} min="0" step="0.01"/>
            </div>
            <div>
              <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:6,letterSpacing:".06em",textTransform:"uppercase"}}>Category</label>
              <select value={form.cat} onChange={e=>u("cat",e.target.value)}>{cats.map(c=><option key={c}>{c}</option>)}</select>
            </div>
          </div>
          {payers.length>1&&(
            <div>
              <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:8,letterSpacing:".06em",textTransform:"uppercase"}}>Paid by</label>
              <div style={{display:"flex",gap:8}}>
                {payers.map(p=>(
                  <button key={p} onClick={()=>u("paidBy",p)} style={{flex:1,padding:"10px",borderRadius:11,border:`1.5px solid ${form.paidBy===p?T.gold+"60":T.b1}`,background:form.paidBy===p?T.gold+"10":T.card,color:form.paidBy===p?T.goldL:T.txtM,cursor:"pointer",fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,transition:"all .14s"}}>{p}</button>
                ))}
              </div>
            </div>
          )}
          <div>
            <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:6,letterSpacing:".06em",textTransform:"uppercase"}}>Note (optional)</label>
            <input type="text" placeholder="Any notes…" value={form.note} onChange={e=>u("note",e.target.value)}/>
          </div>
        </div>
        <div style={{display:"flex",gap:10,marginTop:22}}>
          <button className="btn btn-ghost" style={{flex:1}} onClick={onClose}>Cancel</button>
          <button className="btn btn-gold" style={{flex:2,fontSize:14}} onClick={submit} disabled={!form.name||!form.amount}>Add Payment →</button>
        </div>
        <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,textAlign:"center",marginTop:12}}>Spend caps update automatically when you add a payment</p>
      </div>
    </div>
  );
}

// ─── LOGIN ──────────────────────────────────────────────────────────────────────
function Login({onDone}){
  const [step,setStep]=useState("type"); // "type" | "profile"
  const [groupType,setGT]=useState(null);
  const [chosen,setChosen]=useState(null);
  const [pw,setPw]=useState(""); const [loading,setLoading]=useState(false); const [showPw,setShowPw]=useState(false);

  const gt=GROUP_TYPES.find(g=>g.id===groupType);
  const members=groupType?GROUP_MEMBERS[groupType]:[];

  const go=()=>{
    if(!pw||!chosen) return;
    setLoading(true);
    setTimeout(()=>onDone({...chosen,groupType,groupLabel:gt?.label,groupIcon:gt?.icon}),1300);
  };

  return(
    <div style={{minHeight:"100vh",background:T.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:24,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:`radial-gradient(ellipse at 30% 20%,${T.gold}08,transparent 50%),radial-gradient(ellipse at 70% 80%,${T.sky}05,transparent 55%)`}}/>
      <div className="fu" style={{width:"100%",maxWidth:460,position:"relative",zIndex:2}}>

        {/* Brand */}
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{width:60,height:60,borderRadius:18,background:`linear-gradient(135deg,${T.gold},${T.goldL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,margin:"0 auto 16px",boxShadow:`0 8px 32px ${T.gold}30`}}>🏡</div>
          <h1 style={{fontFamily:"'Cormorant Garamond'",fontSize:34,color:T.txt,marginBottom:6}}>Welcome to Hearth</h1>
          <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM,lineHeight:1.7}}>Families, couples, flatmates, individuals and small businesses —<br/>one warm, intelligent platform for real life.</p>
        </div>

        {step==="type"&&(
          <div className="card" style={{padding:"28px 30px"}}>
            <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,letterSpacing:".08em",textTransform:"uppercase",marginBottom:14,fontWeight:600}}>What best describes you?</p>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:22}}>
              {GROUP_TYPES.map(g=>(
                <button key={g.id} onClick={()=>setGT(g.id)}
                  style={{display:"flex",alignItems:"center",gap:15,padding:"15px 17px",borderRadius:15,border:`1.5px solid ${groupType===g.id?g.color+"70":T.b1}`,cursor:"pointer",background:groupType===g.id?g.color+"0e":T.card,transition:"all .15s",width:"100%"}}>
                  <div style={{width:42,height:42,borderRadius:12,background:g.color+"18",border:`1px solid ${g.color}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{g.icon}</div>
                  <div style={{flex:1,textAlign:"left"}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:700,fontSize:14,color:groupType===g.id?T.txt:T.txtM,marginBottom:2}}>{g.label}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>{g.desc}</p>
                  </div>
                  {groupType===g.id&&<div style={{width:22,height:22,borderRadius:"50%",background:g.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#000",fontWeight:800,flexShrink:0}}>✓</div>}
                </button>
              ))}
            </div>
            <button className="btn btn-white" style={{width:"100%",fontSize:15,padding:"14px",opacity:groupType?1:.35}} onClick={()=>groupType&&setStep("profile")}>Continue →</button>
          </div>
        )}

        {step==="profile"&&(
          <div className="card" style={{padding:"28px 30px"}}>
            <button onClick={()=>{setStep("type");setChosen(null);setPw("");}} style={{background:"none",border:"none",color:T.txtM,cursor:"pointer",fontFamily:"'DM Sans'",fontSize:13,marginBottom:18,padding:0,display:"flex",alignItems:"center",gap:6}}>← Back</button>
            <div style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",borderRadius:12,background:gt?.color+"0d",border:`1px solid ${gt?.color}30`,marginBottom:20}}>
              <span style={{fontSize:22}}>{gt?.icon}</span>
              <div><p style={{fontFamily:"'DM Sans'",fontWeight:700,fontSize:14,color:T.txt}}>{gt?.label}</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>{gt?.desc}</p></div>
            </div>
            <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10,fontWeight:600}}>Who are you?</p>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:18}}>
              {members.map(m=>(
                <button key={m.id} onClick={()=>setChosen(m)}
                  style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",borderRadius:13,border:`1.5px solid ${chosen?.id===m.id?T.gold+"60":T.b1}`,background:chosen?.id===m.id?T.gold+"0d":T.card,cursor:"pointer",transition:"all .14s"}}>
                  <Av name={m.name} color={m.color} size={36}/>
                  <div style={{flex:1,textAlign:"left"}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{m.name}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{m.role}{m.age?` · age ${m.age}`:""}</p>
                  </div>
                  {m.role==="viewer"&&<span className="pill pa" style={{fontSize:9}}>View only</span>}
                  {chosen?.id===m.id&&<span style={{color:T.goldL,fontSize:14}}>✓</span>}
                </button>
              ))}
            </div>
            <div style={{marginBottom:16}}>
              <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:7,letterSpacing:".06em",textTransform:"uppercase"}}>Password</label>
              <div style={{position:"relative"}}>
                <input type={showPw?"text":"password"} placeholder="Any password works in demo" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()} style={{paddingRight:46}}/>
                <button onClick={()=>setShowPw(v=>!v)} style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:T.txtM,cursor:"pointer",fontSize:16}}>{showPw?"🙈":"👁️"}</button>
              </div>
            </div>
            <button className="btn btn-white" style={{width:"100%",fontSize:15,padding:"15px",display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:10}} onClick={go} disabled={loading||!chosen||!pw}>
              {loading?<><div style={{width:18,height:18,borderRadius:"50%",border:"2.5px solid rgba(0,0,0,.12)",borderTop:"2.5px solid #000",animation:"spin .8s linear infinite"}}/> Signing in…</>:"Sign In Securely →"}
            </button>
            <button className="btn btn-ghost" style={{width:"100%",fontSize:13}}>👆 Touch ID / Face ID</button>
          </div>
        )}

        <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,textAlign:"center",marginTop:18}}>🔒 Bank-grade encryption · No ads · No data sold</p>
      </div>
    </div>
  );
}

// ─── WELCOME SETUP ──────────────────────────────────────────────────────────────
const GOALS=["Build an emergency fund","Pay off debt","Save for a holiday","Buy a home","Save for retirement","Reduce monthly spending","Track family expenses","Split bills fairly"];
const HABITS=["I overspend on food & dining","I forget about subscriptions","Bills catch me by surprise","I don't know where my money goes","I argue about money with my partner","I struggle to save consistently"];
const INCOMES=["Under £20k","£20k–£30k","£30k–£40k","£40k–£50k","£50k–£70k","£70k+","Prefer not to say"];
const PAYDAYS=["1st","5th","15th","20th","25th","28th","Last day of month","Variable"];

function WelcomeSetup({user,onDone}){
  const [step,setStep]=useState(0);
  const [p,setP]=useState({displayName:user.name.split(" ")[0],photoPreview:null,payday:"",income:"",goals:[],habits:[]});
  const upd=(k,v)=>setP(x=>({...x,[k]:v}));
  const tgl=(k,v)=>setP(x=>({...x,[k]:x[k].includes(v)?x[k].filter(i=>i!==v):[...x[k],v]}));
  const steps=[{title:"Nice to meet you!",sub:"Personalise Hearth for your household"},{title:"When do you get paid?",sub:"We'll remind you to allocate on payday"},{title:"What are your goals?",sub:"Hearth focuses on what matters to you"},{title:"Be honest with us 😊",sub:"The more honest, the better we can help"}];
  const handlePhoto=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>upd("photoPreview",ev.target.result);r.readAsDataURL(f);};
  return(
    <div style={{minHeight:"100vh",background:T.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:24,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:`radial-gradient(ellipse at 30% 20%,${T.gold}07,transparent 55%)`}}/>
      <div className="fu" style={{width:"100%",maxWidth:500,position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:32}}>
          {steps.map((_,i)=><div key={i} style={{height:4,borderRadius:2,background:i<=step?T.gold:T.b2,width:i===step?28:16,transition:"all .3s"}}/>)}
        </div>
        <div className="card" style={{padding:"36px 40px"}}>
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.goldD,letterSpacing:".14em",textTransform:"uppercase",marginBottom:6,fontWeight:600}}>Step {step+1} of {steps.length}</p>
          <h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,color:T.txt,marginBottom:5}}>{steps[step].title}</h2>
          <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM,marginBottom:28}}>{steps[step].sub}</p>
          {step===0&&(
            <div style={{display:"flex",flexDirection:"column",gap:22}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:14}}>
                <div style={{position:"relative",cursor:"pointer"}} onClick={()=>document.getElementById("phu").click()}>
                  {p.photoPreview?<img src={p.photoPreview} style={{width:90,height:90,borderRadius:"50%",objectFit:"cover",border:`3px solid ${T.gold}60`}}/>:<div style={{width:90,height:90,borderRadius:"50%",background:`linear-gradient(135deg,${user.color}cc,${user.color}55)`,border:`2px dashed ${T.gold}50`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4}}><span style={{fontSize:28}}>{user.name[0]}</span><p style={{fontFamily:"'DM Sans'",fontSize:9,color:T.gold,letterSpacing:".06em"}}>ADD PHOTO</p></div>}
                  <div style={{position:"absolute",bottom:2,right:2,width:26,height:26,borderRadius:"50%",background:T.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>📷</div>
                </div>
                <input id="phu" type="file" accept="image/*" onChange={handlePhoto} style={{display:"none"}}/>
              </div>
              <div>
                <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:7,letterSpacing:".06em",textTransform:"uppercase"}}>What should Hearth call you?</label>
                <input type="text" value={p.displayName} onChange={e=>upd("displayName",e.target.value)} placeholder="Your first name"/>
              </div>
              <div>
                <label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:7,letterSpacing:".06em",textTransform:"uppercase"}}>Roughly how much do you earn?</label>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {INCOMES.map(r=><button key={r} onClick={()=>upd("income",r)} style={{padding:"10px 14px",borderRadius:10,border:`1.5px solid ${p.income===r?T.gold+"70":T.b1}`,background:p.income===r?T.gold+"0d":T.card,color:T.txt,cursor:"pointer",fontFamily:"'DM Sans'",fontSize:12,textAlign:"left",transition:"all .14s"}}>{r}</button>)}
                </div>
              </div>
            </div>
          )}
          {step===1&&(
            <div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:20}}>
                {PAYDAYS.map(d=><button key={d} onClick={()=>upd("payday",d)} style={{padding:"14px",borderRadius:12,border:`1.5px solid ${p.payday===d?T.gold+"70":T.b1}`,background:p.payday===d?T.gold+"0d":T.card,color:p.payday===d?T.goldL:T.txtM,cursor:"pointer",fontFamily:"'DM Sans'",fontWeight:p.payday===d?600:400,fontSize:13,transition:"all .14s"}}>{d}</button>)}
              </div>
              <div style={{padding:"14px 16px",borderRadius:12,background:T.tealD,border:`1px solid ${T.teal}25`}}>
                <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.teal}}>💡 On payday, Hearth reminds you to split your money — bills, savings, spending — in one tap.</p>
              </div>
            </div>
          )}
          {step===2&&(
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {GOALS.map(g=>{const on=p.goals.includes(g);return(<button key={g} onClick={()=>tgl("goals",g)} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:12,border:`1.5px solid ${on?T.gold+"60":T.b1}`,background:on?T.gold+"0c":T.card,cursor:"pointer",transition:"all .15s"}}><div style={{width:20,height:20,borderRadius:6,border:`1.5px solid ${on?T.gold:T.b3}`,background:on?T.gold:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11,color:"#000",fontWeight:700}}>{on?"✓":""}</div><p style={{fontFamily:"'DM Sans'",fontSize:13,color:on?T.goldL:T.txtM,textAlign:"left"}}>{g}</p></button>);})}
            </div>
          )}
          {step===3&&(
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD,marginBottom:6}}>No judgment — the more honest, the better Hearth helps.</p>
              {HABITS.map(h=>{const on=p.habits.includes(h);return(<button key={h} onClick={()=>tgl("habits",h)} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:12,border:`1.5px solid ${on?T.sky+"60":T.b1}`,background:on?T.sky+"0a":T.card,cursor:"pointer",transition:"all .15s"}}><div style={{width:20,height:20,borderRadius:6,border:`1.5px solid ${on?T.sky:T.b3}`,background:on?T.sky:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11,color:"#fff",fontWeight:700}}>{on?"✓":""}</div><p style={{fontFamily:"'DM Sans'",fontSize:13,color:on?T.sky:T.txtM,textAlign:"left"}}>{h}</p></button>);})}
            </div>
          )}
          <div style={{display:"flex",gap:10,marginTop:26}}>
            {step>0&&<button className="btn btn-ghost" style={{flex:1}} onClick={()=>setStep(s=>s-1)}>← Back</button>}
            {step<steps.length-1?<button className="btn btn-white" style={{flex:2}} onClick={()=>setStep(s=>s+1)}>Continue →</button>:<button className="btn btn-gold" style={{flex:2,fontSize:15}} onClick={()=>onDone({...user,...p})}>🏡 Open Hearth</button>}
          </div>
          {step<steps.length-1&&<button onClick={()=>onDone({...user,...p})} style={{width:"100%",marginTop:12,background:"none",border:"none",color:T.txtD,cursor:"pointer",fontFamily:"'DM Sans'",fontSize:12}}>Skip for now →</button>}
        </div>
      </div>
    </div>
  );
}

// ─── ONBOARDING SUCCESS ─────────────────────────────────────────────────────────
function SetupSuccess({user,payday,onEnter}){
  const name=user.displayName||user.name.split(" ")[0];
  useEffect(()=>{const t=setTimeout(onEnter,4500);return()=>clearTimeout(t);},[]);
  return(
    <div style={{minHeight:"100vh",background:T.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:24,textAlign:"center"}}>
      <div className="fu" style={{maxWidth:440}}>
        <div className="pop" style={{width:88,height:88,borderRadius:"50%",background:`linear-gradient(135deg,${T.gold},${T.goldL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:38,margin:"0 auto 28px",boxShadow:`0 0 60px ${T.gold}40`}}>🏡</div>
        <h1 style={{fontFamily:"'Cormorant Garamond'",fontSize:38,color:T.txt,marginBottom:12}}>You're all set, {name}.</h1>
        <p style={{fontFamily:"'DM Sans'",fontSize:15,color:T.txtM,lineHeight:1.7,marginBottom:28}}>Hearth is ready. Spend caps are live, your payday reminder is set{payday?` for the ${payday}`:""}, and we're watching your back.</p>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:28}}>
          {[{i:"✅",t:"Spend caps configured and tracking live"},{i:"📅",t:`Payday reminder set${payday?` — ${payday} each month`:""}`},{i:"🔔",t:"Smart notifications active"},{i:"🔒",t:"Your data is private and encrypted"}].map((it,idx)=>(
            <div key={idx} className="fi" style={{display:"flex",alignItems:"center",gap:12,padding:"11px 16px",borderRadius:12,background:T.emD,border:`1px solid ${T.em}28`,animationDelay:`${idx*0.1}s`}}>
              <span style={{fontSize:16}}>{it.i}</span><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.em,textAlign:"left"}}>{it.t}</p>
            </div>
          ))}
        </div>
        <button className="btn btn-gold" style={{width:"100%",fontSize:15,padding:"15px"}} onClick={onEnter}>Enter Hearth →</button>
        <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,marginTop:14}}>Entering automatically in a moment…</p>
      </div>
    </div>
  );
}

// ─── TX DETAIL PANEL (reusable) ────────────────────────────────────────────────
function TxDetail({t}){
  const catPill={Groceries:"pg",Dining:"pr",Entertainment:"pv",Fitness:"pe",Petrol:"pa",Health:"ps",Online:"pt",Fashion:"pr"};
  return(
    <div className="fi" style={{margin:"4px 0 12px",padding:"18px 20px",borderRadius:14,background:T.s2,border:`1px solid ${T.b2}`}}>
      <div style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",borderRadius:12,background:T.card,border:`1px solid ${T.b2}`,marginBottom:14}}>
        <div style={{width:42,height:42,borderRadius:11,background:T.gold+"18",border:`1px solid ${T.gold}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🕐</div>
        <div style={{flex:1}}>
          <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",marginBottom:2,fontWeight:600}}>Payment Made</p>
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:T.goldL}}>{t.time}</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,marginTop:2}}>{t.date} · {t.place}</p>
        </div>
        <div style={{textAlign:"right"}}>
          <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",marginBottom:2,fontWeight:600}}>Amount</p>
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:26,color:T.txt}}>£{t.amount.toFixed(2)}</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,marginTop:1}}>by {t.paidBy}</p>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}} className="g2">
        <div>
          {[["Merchant",t.name],["Category",t.cat],["Date",t.date],["Time",t.time],["Location",t.place],["Paid by",t.paidBy],...(t.avgSpend>0?[["Usual avg",`£${t.avgSpend}`]]:[])].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${T.b1}`}}>
              <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>{k}</p>
              <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txt,fontWeight:500}}>{v}</p>
            </div>
          ))}
          {t.note&&<div style={{marginTop:8,padding:"8px 11px",borderRadius:9,background:T.sky+"0a",border:`1px solid ${T.sky}20`}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.sky}}>📝 {t.note}</p></div>}
        </div>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:11,padding:13,borderRadius:11,background:T.card,marginBottom:10}}><BrandLogo id={t.brand} size={44} radius={12}/><div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:14,color:T.txt}}>{t.name}</p><span className={`pill ${catPill[t.cat]||"ps"}`} style={{fontSize:9,marginTop:4,display:"inline-flex"}}>{t.cat}</span></div></div>
          <button className="btn btn-ghost" style={{width:"100%",fontSize:11,padding:"9px"}}>📷 Add Receipt</button>
        </div>
      </div>
    </div>
  );
}

// ─── BILL DETAIL PANEL (reusable) ──────────────────────────────────────────────
function BillDetail({b,onTogglePaid,onToggleAuto}){
  return(
    <div className="fi" style={{margin:"4px 0 12px",padding:"18px 20px",borderRadius:14,background:T.s2,border:`1px solid ${T.gold}28`}}>
      {/* Key figures */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:16}}>
        {[{l:"Amount",v:`£${b.amount}`,c:T.goldL},{l:"Due date",v:b.due,c:T.txt},{l:"Days left",v:`${b.daysLeft}d`,c:b.daysLeft<=3?T.amber:b.daysLeft<=1?T.ruby:T.em}].map(s=>(
          <div key={s.l} style={{padding:"11px 12px",borderRadius:11,background:T.card,border:`1px solid ${T.b1}`,textAlign:"center"}}>
            <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,marginBottom:3,textTransform:"uppercase",letterSpacing:".07em"}}>{s.l}</p>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:s.c}}>{s.v}</p>
          </div>
        ))}
      </div>
      {/* Auto-pay toggle */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",borderRadius:12,background:T.card,border:`1px solid ${T.b1}`,marginBottom:12}}>
        <div>
          <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>Auto-pay</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{b.auto?"Hearth pays this automatically":"You need to pay this manually"}</p>
        </div>
        <div onClick={onToggleAuto} style={{width:44,height:24,borderRadius:12,background:b.auto?T.em:T.b2,cursor:"pointer",transition:"background .2s",position:"relative",flexShrink:0}}>
          <div style={{position:"absolute",top:2,left:b.auto?22:2,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .2s"}}/>
        </div>
      </div>
      {/* Notification schedule */}
      <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:9}}>Notification schedule</p>
      <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:14}}>
        {[{lbl:"3 days before — reminder sent",c:b.daysLeft<=3?T.em:T.gold,w:b.due+" −3 days"},{lbl:"1 day before — reminder sent",c:b.daysLeft<=1?T.em:T.gold,w:b.due+" −1 day"},{lbl:"Instant confirmation when payment leaves",c:T.sky,w:"Payment day"}].map(n=>(
          <div key={n.lbl} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,background:T.s1,border:`1px solid ${T.b1}`}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:n.c,flexShrink:0}}/><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,flex:1}}>{n.lbl}</p><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD}}>{n.w}</p>
          </div>
        ))}
      </div>
      {/* Tip */}
      <div style={{padding:"11px 14px",borderRadius:11,background:T.gold+"0a",border:`1px solid ${T.gold}22`,marginBottom:14}}>
        <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.6}}>💡 {b.auto?`Auto-pay is on for ${b.name}. Nothing to do — Hearth confirms when it leaves.`:`Auto-pay is off for ${b.name}. Turn it on so you never miss this payment.`}</p>
      </div>
      {/* Mark paid */}
      <button onClick={onTogglePaid} className={b.paid?"btn btn-ghost":"btn btn-em"} style={{width:"100%",fontSize:13}}>
        {b.paid?"↩ Mark as unpaid":"✓ Mark as paid"}
      </button>
    </div>
  );
}

// ─── HOME HUB ────────────────────────────────────────────────────────────────────
function HomeHub({user,txns,bills,setBills,notifs,health,onAdd,onGoTo}){
  const [selTx,setSelTx]=useState(null);
  const [selBill,setSelBill]=useState(null);

  const toggleBill=(i)=>setSelBill(selBill===i?null:i);
  const togglePaid=(i)=>setBills(b=>b.map((x,xi)=>xi===i?{...x,paid:!x.paid}:x));
  const toggleAuto=(i)=>setBills(b=>b.map((x,xi)=>xi===i?{...x,auto:!x.auto}:x));

  const unread=notifs.filter(n=>!n.read).length;
  const reminders=notifs.filter(n=>(n.type==="reminder3"||n.type==="reminder1")&&!n.read);
  const name=user.displayName||user.name.split(" ")[0];
  const hour=new Date().getHours();
  const greeting=hour<12?"Good morning":hour<17?"Good afternoon":"Good evening";
  const spent=txns.filter(t=>t.date?.includes("Mar")).reduce((a,t)=>a+t.amount,0);
  const budget=2600; const remaining=budget-spent;
  const sc=health>=80?T.em:health>=60?T.amber:T.ruby;
  const partner=user.groupType==="couple"?"Jordan":user.groupType==="family"?"Sarah":user.groupType==="flatmates"?"Priya":null;

  const QUICK=[
    {id:"ledger", icon:"📋",l:"Spending History",sub:"All your payments in one place", c:T.sky},
    {id:"bills",  icon:"📅",l:"Bills & Caps",    sub:"Upcoming bills and spend caps",  c:T.amber},
    {id:"pot",    icon:"💰",l:"Pot & Payday",    sub:"Allocate and split money",       c:T.gold},
    {id:"connect",icon:"🏦",l:"Banks & Stores",  sub:"Connect and manage",             c:T.violet},
  ];

  return(
    <div className="fu" style={{display:"flex",gap:20,alignItems:"flex-start"}}>

      {/* ── LEFT PANEL — Profile + quick links ── */}
      <div style={{width:260,flexShrink:0,display:"flex",flexDirection:"column",gap:14}} className="left-panel">

        {/* Profile card */}
        <div className="card" style={{padding:"22px 20px",textAlign:"center",border:`1px solid ${user.color}30`}}>
          <div style={{position:"relative",display:"inline-block",marginBottom:14,cursor:"pointer"}} onClick={()=>onGoTo("profile")}>
            {user.photoPreview
              ?<img src={user.photoPreview} style={{width:72,height:72,borderRadius:"50%",objectFit:"cover",border:`3px solid ${user.color}70`}}/>
              :<div style={{width:72,height:72,borderRadius:"50%",background:`linear-gradient(135deg,${user.color}cc,${user.color}55)`,border:`2px solid ${user.color}60`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"'DM Sans'",fontWeight:700,fontSize:26,margin:"0 auto"}}>{user.name[0]}</div>}
            <div style={{position:"absolute",bottom:2,right:-2,width:22,height:22,borderRadius:"50%",background:T.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,boxShadow:`0 2px 8px ${T.gold}50`}}>✏️</div>
          </div>
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:3}}>{user.displayName||user.name.split(" ")[0]}</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,marginBottom:10}}>{user.groupIcon} {user.groupLabel} · {user.role}</p>
          <div style={{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap",marginBottom:14}}>
            {user.emailVerified&&<span className="pill pe" style={{fontSize:9}}>✓ Email</span>}
            {user.phoneVerified&&<span className="pill pt" style={{fontSize:9}}>✓ Phone</span>}
            <span className="pill pg" style={{fontSize:9}}>🔥 12-day streak</span>
          </div>
          <button className="btn btn-ghost" style={{width:"100%",fontSize:12}} onClick={()=>onGoTo("profile")}>Edit Profile →</button>
        </div>

        {/* Health score */}
        <div style={{padding:"14px 16px",borderRadius:14,background:health>=80?T.emD:health>=60?T.amberD:T.rubyD,border:`1px solid ${sc}30`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.txtM}}>Health Score</p>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:28,color:sc}}>{health}</p>
          </div>
          <div style={{height:5,background:T.b1,borderRadius:3,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${health}%`,background:sc,borderRadius:3,transition:"width .9s"}}/>
          </div>
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,marginTop:7}}>{health>=80?"All caps on track":health>=60?"Some caps need attention":"Caps exceeded — review spending"}</p>
        </div>

        {/* Quick nav links */}
        <div className="card" style={{padding:"14px 16px"}}>
          <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:10}}>Quick Access</p>
          {QUICK.map(q=>(
            <button key={q.id} onClick={()=>onGoTo(q.id)} style={{display:"flex",alignItems:"center",gap:11,width:"100%",padding:"10px 10px",borderRadius:11,border:`1px solid transparent`,background:"none",cursor:"pointer",marginBottom:4,transition:"all .14s",textAlign:"left"}}
              onMouseOver={e=>{e.currentTarget.style.background=q.c+"0d";e.currentTarget.style.borderColor=q.c+"30";}}
              onMouseOut={e=>{e.currentTarget.style.background="none";e.currentTarget.style.borderColor="transparent";}}>
              <div style={{width:32,height:32,borderRadius:9,background:q.c+"18",border:`1px solid ${q.c}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{q.icon}</div>
              <div style={{flex:1,minWidth:0}}>
                <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{q.l}</p>
                <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{q.sub}</p>
              </div>
              <span style={{color:T.txtD,fontSize:12,flexShrink:0}}>›</span>
            </button>
          ))}
        </div>

        {/* Household members */}
        {partner&&(
          <div className="card" style={{padding:"14px 16px"}}>
            <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:12}}>Household</p>
            {[{nm:name,cl:user.color,img:user.photoPreview},{nm:partner,cl:T.rose}].map((m,i)=>{
              const ms=txns.filter(t=>t.paidBy===m.nm).reduce((a,t)=>a+t.amount,0);
              return(
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:i===0?`1px solid ${T.b1}`:"none"}}>
                  <Av name={m.nm} color={m.cl} size={32} img={m.img}/>
                  <div style={{flex:1}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.txt}}>{m.nm}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD}}>£{ms.toFixed(0)} this month</p>
                  </div>
                  <div style={{width:6,height:6,borderRadius:"50%",background:T.em,flexShrink:0}}/>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── RIGHT PANEL — Dashboard content ── */}
      <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:18}}>

        {/* Greeting hero */}
        <div style={{padding:"22px 26px",borderRadius:20,background:`linear-gradient(135deg,${T.s2},#0d1830)`,border:`1px solid ${T.b2}`,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,right:0,width:180,height:180,background:`radial-gradient(circle,${T.gold}09,transparent 65%)`,borderRadius:"50%"}}/>
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.goldD,letterSpacing:".13em",textTransform:"uppercase",marginBottom:8,fontWeight:600}}>{greeting} {user.groupIcon}</p>
          <h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,color:T.txt,lineHeight:1.25,marginBottom:12}}>
            {remaining>0?<>You have <span style={{color:T.goldL}}>£{remaining.toFixed(0)}</span> left this month.</>:<>You've spent <span style={{color:T.ruby}}>£{Math.abs(remaining).toFixed(0)}</span> over budget.</>}
            {reminders.length>0&&<span style={{color:T.amber}}> {reminders.length} payment{reminders.length>1?"s":""} coming soon.</span>}
          </h2>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <span className="pill" style={{background:`${sc}18`,color:sc,border:`1px solid ${sc}28`}}>● Health {health}</span>
            {unread>0&&<span className="pill ps">{unread} new notification{unread>1?"s":""}</span>}
          </div>
        </div>

        {/* Bill reminders */}
        {reminders.slice(0,2).map(n=>(
          <div key={n.id} style={{padding:"13px 18px",borderRadius:14,background:T.amberD,border:`1.5px solid ${T.amber}35`,display:"flex",gap:13,alignItems:"center"}}>
            <BrandLogo id={n.brand||"unknown"} size={38}/>
            <div style={{flex:1}}><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.amber,marginBottom:2}}>{n.title}</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM}}>{n.body}</p></div>
            <button className="btn btn-amber" style={{fontSize:11,padding:"7px 13px",flexShrink:0}} onClick={()=>onGoTo("bills")}>{n.action}</button>
          </div>
        ))}

        {/* Stats row */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {[
            {l:"Monthly Spend",   v:`£${spent.toFixed(0)}`, s:`${Math.round(spent/budget*100)}% of budget`, c:T.gold},
            {l:"Bills This Month",v:"£2,254",               s:"3 due this week",                            c:T.amber,go:"bills"},
            {l:"Health Score",    v:`${health}`,            s:health>=80?"On track":health>=60?"Watch caps":"Caps exceeded",c:sc,go:"bills"},
          ].map(s=>(
            <div key={s.l} className="card" style={{padding:"16px 18px",cursor:s.go?"pointer":"default"}} onClick={()=>s.go&&onGoTo(s.go)}>
              <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",marginBottom:5}}>{s.l}</p>
              <p style={{fontFamily:"'Cormorant Garamond'",fontSize:24,color:s.c,marginBottom:2}}>{s.v}</p>
              <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM}}>{s.s}</p>
            </div>
          ))}
        </div>

        {/* Chart + upcoming bills side by side */}
        <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:16}} className="g2">
          <div className="card" style={{padding:22}}>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.txt,marginBottom:14}}>Monthly Spend</p>
            <ResponsiveContainer width="100%" height={148}>
              <AreaChart data={SPEND_TREND}>
                <defs><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.gold} stopOpacity={.2}/><stop offset="100%" stopColor={T.gold} stopOpacity={0}/></linearGradient></defs>
                <XAxis dataKey="m" tick={{fontFamily:"'DM Sans'",fontSize:11,fill:T.txtD}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontFamily:"'DM Sans'",fontSize:11,fill:T.txtD}} axisLine={false} tickLine={false} tickFormatter={v=>`£${v/1000}k`} width={34}/>
                <Tooltip formatter={v=>[`£${v.toLocaleString()}`,"Spent"]} contentStyle={{fontFamily:"'DM Sans'",background:T.card,border:`1px solid ${T.b1}`,borderRadius:10,fontSize:12}}/>
                <Area type="monotone" dataKey="v" stroke={T.gold} strokeWidth={2} fill="url(#gd)" dot={false} activeDot={{fill:T.gold,r:4,strokeWidth:0}}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Upcoming bills — fully clickable */}
          <div className="card" style={{padding:22}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.txt}}>Upcoming Bills</p>
              <button className="btn btn-ghost" style={{fontSize:11,padding:"5px 10px"}} onClick={()=>onGoTo("bills")}>All →</button>
            </div>
            {bills.length===0?<Empty icon="📅" msg="No bills yet"/>:bills.slice(0,5).map((b,i)=>(
              <div key={i}>
                <div onClick={()=>toggleBill(i)} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 0",borderBottom:selBill!==i&&i<Math.min(4,bills.length-1)?`1px solid ${T.b1}`:"none",cursor:"pointer",background:selBill===i?T.gold+"07":"transparent",borderRadius:8,transition:"all .14s"}}>
                  <BrandLogo id={b.brand} size={32}/>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:500,fontSize:12,color:b.paid?"#555":T.txt,textDecoration:b.paid?"line-through":"none",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.name}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:10,color:b.daysLeft<=3?T.amber:T.txtD}}>{b.daysLeft}d · {b.due}{b.auto?" · Auto ✓":""}</p>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                    <p style={{fontFamily:"'Cormorant Garamond'",fontSize:14,color:T.txt}}>£{b.amount}</p>
                    <span style={{color:T.txtD,fontSize:10,transform:selBill===i?"rotate(180deg)":"rotate(0)",transition:"transform .2s"}}>▾</span>
                  </div>
                </div>
                {selBill===i&&<BillDetail b={b} onTogglePaid={()=>togglePaid(i)} onToggleAuto={()=>toggleAuto(i)}/>}
              </div>
            ))}
          </div>
        </div>

        {/* Recent payments — every row clickable */}
        <div className="card" style={{padding:22}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.txt}}>Recent Payments</p>
            <div style={{display:"flex",gap:8}}>
              <button className="btn btn-gold" style={{fontSize:11,padding:"7px 14px"}} onClick={onAdd}>+ Add</button>
              <button className="btn btn-ghost" style={{fontSize:11,padding:"6px 12px"}} onClick={()=>onGoTo("ledger")}>View all →</button>
            </div>
          </div>
          {txns.length===0?<Empty icon="💳" msg="No payments yet. Add one above or connect your bank."/>:txns.slice(0,6).map((t,i)=>(
            <div key={t.id}>
              <div onClick={()=>setSelTx(selTx?.id===t.id?null:t)} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 6px",borderBottom:selTx?.id!==t.id&&i<Math.min(5,txns.length-1)?`1px solid ${T.b1}`:"none",cursor:"pointer",borderRadius:10,background:selTx?.id===t.id?T.gold+"07":"transparent",transition:"background .14s"}}>
                <BrandLogo id={t.brand} size={38}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:500,fontSize:13,color:T.txt,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.name}</p>
                    {t.manual&&<span className="pill pt" style={{fontSize:8}}>Manual</span>}
                  </div>
                  <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{t.date} · {t.time} · {t.paidBy}</p>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
                  <p style={{fontFamily:"'Cormorant Garamond'",fontSize:17,color:T.txt}}>£{t.amount.toFixed(2)}</p>
                  <span style={{color:T.txtD,fontSize:11,transform:selTx?.id===t.id?"rotate(180deg)":"rotate(0)",transition:"transform .2s"}}>▾</span>
                </div>
              </div>
              {selTx?.id===t.id&&<TxDetail t={t}/>}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

// ─── LEDGER ─────────────────────────────────────────────────────────────────────
function Ledger({txns,onAdd}){
  const [filter,setFilter]=useState("All"); const [sel,setSel]=useState(null);
  const cats=["All","Groceries","Dining","Petrol","Fitness","Entertainment","Health","Online","Fashion"];
  const list=filter==="All"?txns:txns.filter(t=>t.cat===filter);
  const catPill={Groceries:"pg",Dining:"pr",Entertainment:"pv",Fitness:"pe",Petrol:"pa",Health:"ps",Online:"pt",Fashion:"pr"};
  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:16}}>
      <Head sup="Full Ledger" h="Spending History" right={<button className="btn btn-gold" style={{fontSize:12,padding:"8px 16px"}} onClick={onAdd}>+ Add Payment</button>}/>
      <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
        {cats.map(c=><button key={c} className={`tag ${filter===c?"on":""}`} onClick={()=>setFilter(c)}>{c}</button>)}
      </div>
      {list.length===0?<Empty icon="📋" msg={filter==="All"?"No payments yet. Add your first one.":"No payments in this category."} action="+ Add Payment" onAction={onAdd}/>:
      <div className="card" style={{padding:"4px 16px"}}>
        {list.map((t,i)=>(
          <div key={t.id}>
            <div onClick={()=>setSel(sel?.id===t.id?null:t)} style={{display:"flex",alignItems:"center",gap:13,padding:"13px 6px",borderBottom:i<list.length-1&&sel?.id!==t.id?`1px solid ${T.b1}`:"none",cursor:"pointer",borderRadius:10,background:sel?.id===t.id?T.gold+"07":"transparent",transition:"background .14s"}}>
              <BrandLogo id={t.brand} size={41}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:14,color:T.txt}}>{t.name}</p>
                    {t.manual&&<span className="pill pt" style={{fontSize:8}}>Manual</span>}
                  </div>
                  <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.txt}}>£{t.amount.toFixed(2)}</p>
                </div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                  <span className={`pill ${catPill[t.cat]||"ps"}`} style={{fontSize:9}}>{t.cat}</span>
                  <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>📅 {t.date}</p>
                  <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>🕐 {t.time}</p>
                  <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>👤 {t.paidBy}</p>
                </div>
              </div>
            </div>
            {sel?.id===t.id&&(
              <div className="fi" style={{margin:"0 0 10px",padding:18,borderRadius:13,background:T.s2,border:`1px solid ${T.b1}`}}>
                <div style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",borderRadius:12,background:T.card,border:`1px solid ${T.b2}`,marginBottom:14}}>
                  <div style={{width:42,height:42,borderRadius:11,background:T.gold+"18",border:`1px solid ${T.gold}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🕐</div>
                  <div style={{flex:1}}>
                    <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",marginBottom:2,fontWeight:600}}>Payment Made</p>
                    <p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:T.goldL}}>{t.time}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,marginTop:2}}>{t.date} · {t.place}</p>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",marginBottom:2,fontWeight:600}}>Amount</p>
                    <p style={{fontFamily:"'Cormorant Garamond'",fontSize:24,color:T.txt}}>£{t.amount.toFixed(2)}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,marginTop:1}}>by {t.paidBy}</p>
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}} className="g2">
                  <div>
                    {[["Merchant",t.name],["Category",t.cat],["Date",t.date],["Time",t.time],["Location",t.place],["Paid by",t.paidBy],...(t.avgSpend>0?[["Usual avg",`£${t.avgSpend}`]]:[])].map(([k,v])=>(
                      <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${T.b1}`}}>
                        <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>{k}</p>
                        <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txt,fontWeight:500}}>{v}</p>
                      </div>
                    ))}
                    {t.note&&<div style={{marginTop:8,padding:"8px 11px",borderRadius:9,background:T.sky+"0a",border:`1px solid ${T.sky}20`}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.sky}}>📝 {t.note}</p></div>}
                  </div>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:11,padding:13,borderRadius:11,background:T.card,marginBottom:10}}><BrandLogo id={t.brand} size={44} radius={12}/><div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:14,color:T.txt}}>{t.name}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{t.cat}</p></div></div>
                    <button className="btn btn-ghost" style={{width:"100%",fontSize:11,padding:"9px"}}>📷 Add Receipt</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>}
    </div>
  );
}

// ─── BILLS & CAPS ────────────────────────────────────────────────────────────────
const CAP_TIPS={
  Groceries:"Meal planning on Sundays cuts grocery spend by 15-20%. Batch cook once a week to save time and money.",
  Dining:"Cooking just 2 extra meals at home per week saves the average household £60-80 a month.",
  Petrol:"Keep tyres at the right pressure — improves fuel efficiency by up to 3%.",
  Entertainment:"Review subscriptions quarterly. Most households pay for 2-3 services they barely use.",
  Fitness:"Consistency is the best ROI here. You're already investing in yourself.",
  Health:"Health spending is an investment. Don't skip appointments just to save money.",
  Online:"Try a 24-hour rule on online purchases. Add to cart, wait, then decide.",
  Fashion:"Cost-per-wear beats price. One quality item outlasts three cheap ones.",
};

function BillsPage({txns,bills,setBills}){
  const caps=computeCaps(txns,CAP_DEFS);
  const [capOvr,setCapOvr]=useState({});
  const [editCap,setEditCap]=useState(null); const [newCap,setNewCap]=useState("");
  const [selBill,setSelBill]=useState(null); const [selCap,setSelCap]=useState(null);
  const getC=(i)=>capOvr[i]??caps[i].cap;
  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:18}}>
      <Head sup="Payments" h="Bills & Spend Caps"/>
      <div style={{padding:"12px 16px",borderRadius:12,background:T.tealD,border:`1px solid ${T.teal}28`,display:"flex",gap:10,alignItems:"flex-start"}}>
        <span style={{fontSize:18}}>📅</span>
        <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.teal}}>Hearth notifies you <strong>3 days before</strong> and <strong>1 day before</strong> every payment, and <strong>immediately when it leaves</strong> your account.</p>
      </div>
      {/* Live Caps */}
      <div className="card" style={{padding:"22px 24px"}}>
        <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:3}}>Monthly Spend Caps</p>
        <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD,marginBottom:18}}>Live — updates every time you add a payment.</p>
        {caps.map((c,i)=>{
          const cv=getC(i); const pct=Math.round((c.spent/cv)*100); const col=T[c.color]||T.gold;
          return(
            <div key={c.cat} style={{marginBottom:4}}>
              <div onClick={()=>setSelCap(selCap===i?null:i)} style={{cursor:"pointer",padding:"10px 0"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:15}}>{c.icon}</span>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:500,fontSize:13,color:T.txt}}>{c.cat}</p>
                    <span className={pct>=100?"pill pr":pct>=80?"pill pa":"pill pe"} style={{fontSize:9}}>{pct}%</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM}}>£{c.spent.toFixed(0)} / <span style={{color:T.goldL}}>£{cv}</span></p>
                    <span style={{color:T.txtD,fontSize:13,transition:"transform .2s",display:"inline-block",transform:selCap===i?"rotate(180deg)":"rotate(0deg)"}}>▾</span>
                  </div>
                </div>
                <PBar val={c.spent} max={cv} color={col} h={7}/>
                <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,marginTop:4}}>£{Math.max(0,cv-c.spent).toFixed(0)} remaining</p>
              </div>
              {selCap===i&&(
                <div className="fi" style={{marginBottom:16,padding:"16px 18px",borderRadius:13,background:T.s2,border:`1px solid ${col}28`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                    <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600}}>Cap Amount</p>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      {editCap===i
                        ?<><input type="number" value={newCap} onChange={e=>setNewCap(e.target.value)} onBlur={()=>{if(+newCap>0)setCapOvr(p=>({...p,[i]:+newCap}));setEditCap(null);}} onKeyDown={e=>e.key==="Enter"&&e.target.blur()} autoFocus style={{width:80,padding:"5px 10px",borderRadius:8,border:`1px solid ${T.gold}60`,background:T.card,color:T.goldL,fontFamily:"'DM Sans'",fontSize:14}}/><button onClick={()=>{if(+newCap>0)setCapOvr(p=>({...p,[i]:+newCap}));setEditCap(null);}} className="btn btn-gold" style={{fontSize:11,padding:"5px 12px"}}>Save</button></>
                        :<><p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:col}}>£{cv}</p><button onClick={e=>{e.stopPropagation();setEditCap(i);setNewCap(cv);}} className="btn btn-ghost" style={{fontSize:11,padding:"5px 12px"}}>Edit</button></>
                      }
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
                    {[{l:"Spent",v:`£${c.spent.toFixed(0)}`,c:col},{l:"Remaining",v:`£${Math.max(0,cv-c.spent).toFixed(0)}`,c:pct>=80?T.ruby:T.em},{l:"Used",v:`${pct}%`,c:pct>=80?T.amber:T.em}].map(s=>(
                      <div key={s.l} style={{padding:"10px",borderRadius:10,background:T.card,border:`1px solid ${T.b1}`,textAlign:"center"}}>
                        <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,marginBottom:3}}>{s.l}</p>
                        <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:s.c}}>{s.v}</p>
                      </div>
                    ))}
                  </div>
                  {txns.filter(t=>t.cat===c.cat).slice(0,3).map((t,ti,arr)=>(
                    <div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:ti<arr.length-1?`1px solid ${T.b1}`:"none"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8}}><BrandLogo id={t.brand} size={28}/><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM}}>{t.name}</p></div>
                      <p style={{fontFamily:"'Cormorant Garamond'",fontSize:16,color:T.txt}}>£{t.amount.toFixed(2)}</p>
                    </div>
                  ))}
                  <div style={{marginTop:12,padding:"11px 14px",borderRadius:11,background:col+"0a",border:`1px solid ${col}22`}}>
                    <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:col,marginBottom:3}}>💡 {c.cat} tip</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.65}}>{CAP_TIPS[c.cat]||"Review monthly and adjust your cap as habits change."}</p>
                  </div>
                </div>
              )}
              {i<caps.length-1&&selCap!==i&&<div style={{height:1,background:T.b1,margin:"0 0 4px"}}/>}
            </div>
          );
        })}
      </div>
      {/* Bills */}
      <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt}}>Upcoming Payments</p>
      {bills.length===0?<Empty icon="📅" msg="No upcoming bills."/>:bills.map((b,i)=>(
        <div key={i}>
          <div className="card" onClick={()=>setSelBill(selBill===i?null:i)} style={{padding:"16px 20px",display:"flex",alignItems:"center",gap:14,opacity:b.paid?.45:1,cursor:"pointer",border:`1px solid ${selBill===i?T.gold+"40":T.b1}`,transition:"all .15s"}}>
            <BrandLogo id={b.brand} size={46} radius={13}/>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:14,color:T.txt,textDecoration:b.paid?"line-through":"none"}}>{b.name}</p>
                <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt}}>£{b.amount}</p>
              </div>
              <div style={{display:"flex",gap:9,flexWrap:"wrap",alignItems:"center"}}>
                <p style={{fontFamily:"'DM Sans'",fontSize:12,color:b.daysLeft<=3?T.amber:T.txtM}}>📅 {b.due} · {b.daysLeft} days</p>
                {b.auto?<span className="pill pe">Auto-pay ✓</span>:<span className="pill pa">Manual</span>}
              </div>
            </div>
            <button onClick={e=>{e.stopPropagation();setBills(x=>x.map((y,yi)=>yi===i?{...y,paid:!y.paid}:y));}} style={{width:34,height:34,borderRadius:"50%",border:`1.5px solid ${b.paid?T.em:T.b2}`,background:b.paid?T.emD:"transparent",color:b.paid?T.em:T.txtD,cursor:"pointer",fontSize:15,transition:"all .2s",flexShrink:0}}>✓</button>
          </div>
          {selBill===i&&(
            <div className="fi" style={{margin:"-6px 0 6px",padding:"18px 20px",borderRadius:"0 0 14px 14px",background:T.s2,border:`1px solid ${T.gold}28`,borderTop:"none"}}>
              <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:10}}>Notification Schedule</p>
              <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
                {[{lbl:`3 days before — ${b.daysLeft===3?"Sent today ✓":"Scheduled"}`,c:b.daysLeft<=3?T.em:T.gold,w:`${b.due} −3 days`},{lbl:`1 day before — ${b.daysLeft===1?"Sent today ✓":"Scheduled"}`,c:b.daysLeft<=1?T.em:T.gold,w:`${b.due} −1 day`},{lbl:"Instant confirmation when payment leaves",c:T.sky,w:"On payment day"}].map(n=>(
                  <div key={n.lbl} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,background:T.card,border:`1px solid ${T.b1}`}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:n.c,flexShrink:0}}/><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,flex:1}}>{n.lbl}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{n.w}</p>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",borderRadius:11,background:T.card,border:`1px solid ${T.b1}`,marginBottom:14}}>
                <div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>Auto-pay</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{b.auto?"Hearth pays this automatically":"You need to pay this manually"}</p></div>
                <div onClick={e=>{e.stopPropagation();setBills(x=>x.map((y,yi)=>yi===i?{...y,auto:!y.auto}:y));}} style={{width:44,height:24,borderRadius:12,background:b.auto?T.em:T.b2,cursor:"pointer",transition:"background .2s",position:"relative",flexShrink:0}}>
                  <div style={{position:"absolute",top:2,left:b.auto?22:2,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .2s"}}/>
                </div>
              </div>
              <div style={{padding:"11px 14px",borderRadius:11,background:T.gold+"0a",border:`1px solid ${T.gold}22`}}>
                <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.goldL,marginBottom:3}}>💡 Hearth tip</p>
                <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.6}}>{b.auto?`Auto-pay is on for ${b.name}. Nothing to do — Hearth confirms when it leaves.`:`Auto-pay is off for ${b.name}. Turn it on to never miss this payment.`}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── SHARED POT ──────────────────────────────────────────────────────────────────
function SharedPot({user}){
  const [splitMode,setSplitMode]=useState("equal"); const [split,setSplit]=useState(50);
  const [allocated,setAllocated]=useState(false); const [selPot,setSelPot]=useState(null);
  const [editPot,setEditPot]=useState(null); const [newPotVal,setNewPotVal]=useState(0);
  const [splitItem,setSplitItem]=useState(null);
  const [pots,setPots]=useState({bills:1800,savings:400,spending:1200});
  const isSolo=user.groupType==="solo";
  const partner=user.groupType==="couple"?"Jordan":user.groupType==="family"?"Sarah":user.groupType==="flatmates"?"Priya":null;
  const income=3400; const total=Object.values(pots).reduce((a,b)=>a+b,0);
  const POT_DEFS=[
    {k:"bills",  l:"Bills Pot",    i:"📅",c:T.amber,d:"Covers all direct debits & fixed costs",tip:"This pot should exactly match your total monthly bills. Set it once, leave it alone.",items:["Nationwide Mortgage £2,100","PureGym £24.99","Netflix £17.99","EE Mobile £42.00","Sky £52.00"]},
    {k:"savings",l:"Savings Pot",  i:"🏦",c:T.em,   d:"Goes straight to savings — hands off",  tip:"Paying yourself first is the single biggest wealth habit. Even 10% consistently builds a meaningful emergency fund in 12 months.",items:["Emergency fund target: £6,000","Vacation fund: £1,500 remaining","Auto-transfer on payday: ON"]},
    {k:"spending",l:"Spending Pot",i:"💳",c:T.sky,  d:"Day-to-day — groceries, dining, petrol", tip:"Once this pot is at zero, spending stops. That single rule eliminates overspending. Consider a dedicated card for this pot.",items:["Groceries budget: £500/mo","Dining budget: £250/mo","Petrol budget: £200/mo"]},
  ];
  const SPLIT_ITEMS=[
    {l:"Rent / Mortgage",i:"🏠",t:2100,tip:"Biggest fixed cost. Auto-pay recommended so it never slips."},
    {l:"Groceries",      i:"🛒",t:420, tip:"Varies week to week. Set a joint cap and Hearth tracks it live."},
    {l:"Utilities",      i:"💡",t:180, tip:"Usually stable — great candidate for auto-pay."},
    {l:"Dining out",     i:"🍽️",t:218, tip:"Most flexible shared cost. Easiest place to save when needed."},
  ];
  const myPct=splitMode==="equal"?50:splitMode==="income"?57:split;
  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:18}}>
      <Head sup="Your Money" h="Pot & Payday"/>
      {/* Payday Allocator */}
      <div className="card" style={{padding:"22px 26px",border:`1px solid ${T.gold}28`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:3}}>💰 Payday Allocator</p>
            <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>Split your money on payday — bills, savings, spending — in one tap</p>
          </div>
          <span className="pill pg">Payday: 25th</span>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:18}}>
          {POT_DEFS.map(p=>{
            const isOpen=selPot===p.k;
            return(
              <div key={p.k}>
                <div onClick={()=>setSelPot(isOpen?null:p.k)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 16px",borderRadius:isOpen?"13px 13px 0 0":"13px",background:T.s2,border:`1px solid ${isOpen?p.c+"40":T.b1}`,cursor:"pointer",transition:"all .18s"}}>
                  <div style={{width:38,height:38,borderRadius:10,background:p.c+"15",border:`1px solid ${p.c}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{p.i}</div>
                  <div style={{flex:1}}><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{p.l}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{p.d}</p></div>
                  <div style={{textAlign:"right",display:"flex",alignItems:"center",gap:10}}>
                    <div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:p.c}}>£{pots[p.k].toLocaleString()}</p><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD}}>{Math.round(pots[p.k]/income*100)}% of income</p></div>
                    <span style={{color:T.txtD,fontSize:12,transform:isOpen?"rotate(180deg)":"rotate(0)",transition:"transform .2s"}}>▾</span>
                  </div>
                </div>
                {isOpen&&(
                  <div className="fi" style={{padding:"16px 18px",borderRadius:"0 0 13px 13px",background:T.card,border:`1px solid ${p.c}30`,borderTop:"none"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                      <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600}}>Pot Amount</p>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        {editPot===p.k
                          ?<><div style={{position:"relative"}}><span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:T.txtM,fontSize:13}}>£</span><input type="number" value={newPotVal} onChange={e=>setNewPotVal(e.target.value)} autoFocus style={{width:90,padding:"6px 10px 6px 22px",borderRadius:9,border:`1px solid ${T.gold}50`,background:T.s2,color:T.goldL,fontFamily:"'DM Sans'",fontSize:14}}/></div><button onClick={()=>{if(+newPotVal>=0)setPots(prev=>({...prev,[p.k]:+newPotVal}));setEditPot(null);}} className="btn btn-gold" style={{fontSize:11,padding:"6px 12px"}}>Save</button></>
                          :<><p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:p.c}}>£{pots[p.k].toLocaleString()}</p><button onClick={e=>{e.stopPropagation();setEditPot(p.k);setNewPotVal(pots[p.k]);}} className="btn btn-ghost" style={{fontSize:11,padding:"5px 12px"}}>Edit</button></>
                        }
                      </div>
                    </div>
                    {p.items.map(item=><div key={item} style={{display:"flex",gap:8,padding:"7px 11px",borderRadius:9,background:T.s2,border:`1px solid ${T.b1}`,marginBottom:6}}><span style={{color:p.c}}>·</span><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM}}>{item}</p></div>)}
                    <div style={{marginTop:12,padding:"11px 14px",borderRadius:10,background:p.c+"0a",border:`1px solid ${p.c}22`}}>
                      <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:p.c,marginBottom:3}}>💡 Managing this pot</p>
                      <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.65}}>{p.tip}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {!allocated
          ?<button className="btn btn-gold" style={{width:"100%",fontSize:14,padding:"13px"}} onClick={()=>setAllocated(true)}>🚀 Allocate £{income.toLocaleString()} in one tap</button>
          :<div style={{padding:"14px 18px",borderRadius:12,background:T.emD,border:`1px solid ${T.em}30`,display:"flex",alignItems:"center",gap:12}}><span style={{fontSize:22}}>✅</span><div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:14,color:T.em}}>Allocated!</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM}}>£{income.toLocaleString()} split across your three pots.</p></div></div>
        }
      </div>
      {/* Fair Split */}
      {!isSolo&&partner&&(
        <div className="card" style={{padding:"22px 26px"}}>
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:4}}>⚖️ Fair Split Rules</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD,marginBottom:16}}>Agree once — Hearth splits every shared bill automatically.</p>
          <div style={{display:"flex",gap:6,marginBottom:18}}>
            {[{id:"equal",l:"Equal 50/50"},{id:"custom",l:"Custom"},{id:"income",l:"By Income"}].map(m=>(
              <button key={m.id} onClick={()=>setSplitMode(m.id)} style={{flex:1,padding:"9px 6px",borderRadius:10,fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,border:`1.5px solid ${splitMode===m.id?T.gold+"60":T.b1}`,background:splitMode===m.id?T.gold+"10":T.card,color:splitMode===m.id?T.goldL:T.txtM,cursor:"pointer",transition:"all .15s"}}>{m.l}</button>
            ))}
          </div>
          {splitMode==="equal"&&(<div style={{padding:"14px 16px",borderRadius:12,background:T.s2,border:`1px solid ${T.b1}`,marginBottom:16}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,marginBottom:12}}>All shared bills split exactly 50/50. Best when incomes are similar.</p><div style={{display:"flex",gap:14}}>{[{nm:user.displayName||user.name.split(" ")[0],cl:user.color},{nm:partner,cl:T.rose}].map((p,i)=><div key={i} style={{textAlign:"center",flex:1,padding:"12px",borderRadius:11,background:T.card,border:`1px solid ${T.b1}`}}><Av name={p.nm} color={p.cl} size={38}/><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.txt,marginTop:6}}>{p.nm}</p><p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:p.cl}}>50%</p></div>)}</div></div>)}
          {splitMode==="custom"&&(<div style={{padding:"14px 16px",borderRadius:12,background:T.s2,border:`1px solid ${T.b1}`,marginBottom:16}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,marginBottom:14}}>Drag to set your share.</p><div style={{display:"flex",alignItems:"center",gap:14,marginBottom:10}}><div style={{textAlign:"center",flex:1}}><Av name={user.displayName||user.name.split(" ")[0]} color={user.color} size={38}/><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.txt,marginTop:4}}>{user.displayName||user.name.split(" ")[0]}</p><p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:T.gold}}>{split}%</p></div><div style={{flex:2}}><input type="range" min={10} max={90} step={5} value={split} onChange={e=>setSplit(+e.target.value)} style={{width:"100%",accentColor:T.gold,cursor:"pointer"}}/><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textAlign:"center",marginTop:4}}>Drag to adjust</p></div><div style={{textAlign:"center",flex:1}}><Av name={partner} color={T.rose} size={38}/><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.txt,marginTop:4}}>{partner}</p><p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:T.rose}}>{100-split}%</p></div></div></div>)}
          {splitMode==="income"&&(<div style={{padding:"14px 16px",borderRadius:12,background:T.s2,border:`1px solid ${T.b1}`,marginBottom:16}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,marginBottom:12}}>Split proportional to each person's income. Fairer when incomes differ.</p>{[{nm:user.displayName||user.name.split(" ")[0],inc:3200,pct:57,cl:T.gold},{nm:partner,inc:2400,pct:43,cl:T.rose}].map((p,i)=><div key={p.nm} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:i===0?`1px solid ${T.b1}`:"none"}}><div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{p.nm}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>£{p.inc.toLocaleString()}/mo</p></div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:p.cl}}>{p.pct}%</p></div>)}</div>)}
          <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:10}}>Shared bill breakdown</p>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {SPLIT_ITEMS.map((item,idx)=>{
              const isOpenItem=splitItem===idx;
              return(
                <div key={item.l}>
                  <div onClick={()=>setSplitItem(isOpenItem?null:idx)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",borderRadius:isOpenItem?"11px 11px 0 0":"11px",background:T.s2,border:`1px solid ${isOpenItem?T.gold+"40":T.b1}`,cursor:"pointer",transition:"all .15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:16}}>{item.i}</span><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM}}>{item.l}</p></div>
                    <div style={{display:"flex",gap:12,alignItems:"center"}}>
                      <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.gold}}>You: £{Math.round(item.t*myPct/100)}</p>
                      <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.rose}}>{partner}: £{Math.round(item.t*(100-myPct)/100)}</p>
                      <span style={{color:T.txtD,fontSize:11,transform:isOpenItem?"rotate(180deg)":"rotate(0)",transition:"transform .2s"}}>▾</span>
                    </div>
                  </div>
                  {isOpenItem&&(
                    <div className="fi" style={{padding:"12px 14px",borderRadius:"0 0 11px 11px",background:T.card,border:`1px solid ${T.gold}28`,borderTop:"none"}}>
                      <div style={{display:"flex",gap:10,marginBottom:10}}>
                        <div style={{flex:1,padding:"9px 12px",borderRadius:9,background:T.gold+"10",textAlign:"center"}}><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,marginBottom:2}}>Your share</p><p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.goldL}}>£{Math.round(item.t*myPct/100)}/mo</p></div>
                        <div style={{flex:1,padding:"9px 12px",borderRadius:9,background:T.rose+"10",textAlign:"center"}}><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,marginBottom:2}}>{partner}'s share</p><p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.rose}}>£{Math.round(item.t*(100-myPct)/100)}/mo</p></div>
                      </div>
                      <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.6}}>💡 {item.tip}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{padding:"12px 14px",borderRadius:11,background:T.skyD,border:`1px solid ${T.sky}25`,marginTop:14}}>
            <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.sky}}>💡 Hearth frames all spending as household spend — not blame. No more arguments about who spent what.</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CONNECT PAGE ────────────────────────────────────────────────────────────────
function ConnectPage({isAdmin,txns}){
  const [tab,setTab]=useState("banks"); const [connected,setConnected]=useState([]);
  const [favStores,setFavStores]=useState(["tesco","puregym","netflix","amazon","costa","bp","spotify","greggs"]);
  const [selBank,setSelBank]=useState(null); const [selStore,setSelStore]=useState(null);
  const [storeCat,setStoreCat]=useState("All"); const [modal,setModal]=useState(null);
  const [bankStep,setBankStep]=useState("creds"); const [creds,setCreds]=useState({u:"",p:""});
  const storeCats=["All","Groceries","Fitness","Dining","Entertainment","Petrol","Online","Fashion","Health","Mobile","Broadband","Home"];
  const filteredStores=storeCat==="All"?ALL_STORES:ALL_STORES.filter(s=>s.cat===storeCat);
  const connectBank=()=>{setBankStep("loading");setTimeout(()=>{setConnected(p=>[...p,modal.id]);setBankStep("done");},1800);};
  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:16}}>
      <Head sup="Integrations" h="Banks & Stores"/>
      {connected.length===0&&tab==="banks"&&(
        <div style={{padding:"18px 22px",borderRadius:16,background:`linear-gradient(135deg,${T.gold}12,${T.gold}07)`,border:`1.5px solid ${T.gold}35`}}>
          <p style={{fontFamily:"'DM Sans'",fontWeight:700,fontSize:14,color:T.goldL,marginBottom:4}}>Connect your bank to unlock everything</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,marginBottom:10,lineHeight:1.6}}>Right now you're adding payments manually. Connect and get: <strong style={{color:T.txt}}>automatic import</strong>, <strong style={{color:T.txt}}>real logos</strong>, <strong style={{color:T.txt}}>instant notifications</strong>, and <strong style={{color:T.txt}}>live spend caps</strong>.</p>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}><span className="pill pe">Auto import</span><span className="pill pg">Live alerts</span><span className="pill ps">Smart categories</span><span className="pill pv">Subscription detection</span></div>
        </div>
      )}
      {connected.length>0&&<div style={{padding:"12px 16px",borderRadius:12,background:T.emD,border:`1px solid ${T.em}28`,display:"flex",gap:10,alignItems:"center"}}><span style={{fontSize:18}}>✅</span><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.em}}>{connected.length} bank{connected.length>1?"s":""} connected — syncing automatically.</p></div>}
      <div style={{display:"flex",gap:4,background:T.s2,borderRadius:13,padding:4,border:`1px solid ${T.b1}`}}>
        {[{id:"banks",l:"🏦  Bank Accounts"},{id:"stores",l:"🛍️  My Stores"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"10px",borderRadius:10,fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,border:"none",cursor:"pointer",transition:"all .15s",background:tab===t.id?T.gold:"transparent",color:tab===t.id?"#000":T.txtM}}>{t.l}</button>
        ))}
      </div>
      {tab==="banks"&&(
        <div className="card" style={{padding:22}}>
          {connected.length>0&&(<div style={{marginBottom:18}}><p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.txt,marginBottom:12}}>✓ Connected</p>{connected.map(id=>{const b=ALL_BANKS.find(x=>x.id===id);return b?(<div key={id} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:`1px solid ${T.b1}`}}><BrandLogo id={id} size={40} radius={10}/><div style={{flex:1}}><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{b.name}</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.em}}>✓ Syncing · Read-only</p></div>{isAdmin&&<button className="btn btn-ghost" style={{fontSize:11,padding:"5px 10px"}} onClick={()=>setConnected(p=>p.filter(x=>x!==id))}>Disconnect</button>}</div>):null;})}<div style={{height:1,background:T.b1,margin:"16px 0"}}/></div>)}
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.txt,marginBottom:4}}>Add a Bank</p>
          <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD,marginBottom:16}}>Open Banking · Read-only · We never store your credentials</p>
          <div style={{display:"flex",flexDirection:"column",gap:9}}>
            {ALL_BANKS.filter(b=>!connected.includes(b.id)).map(b=>(
              <div key={b.id}>
                <div onClick={()=>setSelBank(selBank===b.id?null:b.id)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",borderRadius:selBank===b.id?"13px 13px 0 0":"13px",border:`1.5px solid ${selBank===b.id?T.gold+"50":T.b1}`,background:selBank===b.id?T.gold+"07":T.card,transition:"all .15s",cursor:"pointer"}}>
                  <BrandLogo id={b.id} size={42} radius={11}/>
                  <div style={{flex:1}}><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{b.name}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{b.tagline}</p></div>
                  <span style={{color:T.txtD,fontSize:12,transform:selBank===b.id?"rotate(180deg)":"rotate(0)",display:"inline-block",transition:"transform .2s",marginRight:8}}>▾</span>
                  <button className="btn btn-gold" style={{fontSize:12,padding:"8px 16px",opacity:isAdmin?1:.4}} onClick={e=>{e.stopPropagation();if(!isAdmin)return;setModal(b);setBankStep("creds");setCreds({u:"",p:""});}}>Connect</button>
                </div>
                {selBank===b.id&&(<div className="fi" style={{padding:"14px 18px",borderRadius:"0 0 13px 13px",background:T.s2,border:`1.5px solid ${T.gold}30`,borderTop:"none"}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:12}}>{[{l:"Open Banking",v:"✓ Supported"},{l:"Access",v:"Read-only"},{l:"Sync speed",v:"Real-time"},{l:"Setup time",v:"~30 seconds"}].map(s=><div key={s.l} style={{padding:"9px 12px",borderRadius:10,background:T.card,border:`1px solid ${T.b1}`}}><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,marginBottom:2}}>{s.l}</p><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.em}}>{s.v}</p></div>)}</div><div style={{padding:"10px 13px",borderRadius:10,background:T.gold+"0a",border:`1px solid ${T.gold}20`}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.65}}>💡 Connecting {b.name} lets Hearth automatically match every transaction to a real store logo, update spend caps live, and notify you the instant any payment leaves your account.</p></div></div>)}
              </div>
            ))}
          </div>
        </div>
      )}
      {tab==="stores"&&(
        <>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM}}><strong style={{color:T.goldL}}>{favStores.length}</strong> stores selected</p><button className="btn btn-ghost" style={{fontSize:11,padding:"5px 10px"}} onClick={()=>setFavStores([])}>Clear all</button></div>
          <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>{storeCats.map(c=><button key={c} className={`tag ${storeCat===c?"on":""}`} style={{fontSize:11}} onClick={()=>setStoreCat(c)}>{c}</button>)}</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {filteredStores.map(s=>{
              const on=favStores.includes(s.id); const br=BRAND[s.id]||BRAND.unknown;
              const st=txns.filter(t=>t.brand===s.id); const total=st.reduce((a,t)=>a+t.amount,0); const isOpen=selStore===s.id;
              return(
                <div key={s.id}>
                  <div style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",borderRadius:isOpen?"12px 12px 0 0":"12px",border:`1.5px solid ${on?T.gold+"50":T.b1}`,background:on?T.gold+"07":T.card,transition:"all .14s"}}>
                    <div onClick={()=>setFavStores(p=>on?p.filter(x=>x!==s.id):[...p,s.id])} style={{display:"flex",alignItems:"center",gap:10,flex:1,cursor:"pointer"}}>
                      <BrandLogo id={s.id} size={36}/><div style={{flex:1,minWidth:0}}><p style={{fontFamily:"'DM Sans'",fontWeight:500,fontSize:13,color:T.txt}}>{br.text}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{s.cat}{st.length>0?` · ${st.length} visit${st.length>1?"s":""}`:""}</p></div>
                      {on&&<span style={{color:T.goldL,fontSize:13}}>✓</span>}
                    </div>
                    {st.length>0&&<div style={{display:"flex",alignItems:"center",gap:10}}><p style={{fontFamily:"'Cormorant Garamond'",fontSize:16,color:T.goldL}}>£{total.toFixed(2)}</p><button onClick={()=>setSelStore(isOpen?null:s.id)} style={{background:"none",border:"none",color:T.txtD,cursor:"pointer",fontSize:12,transform:isOpen?"rotate(180deg)":"rotate(0)",transition:"transform .2s"}}>▾</button></div>}
                  </div>
                  {isOpen&&st.length>0&&(<div className="fi" style={{padding:"14px 16px",borderRadius:"0 0 12px 12px",background:T.s2,border:`1.5px solid ${T.gold}30`,borderTop:"none"}}><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:10}}>Your history at {br.text}</p>{st.map((t,ti)=><div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:ti<st.length-1?`1px solid ${T.b1}`:"none"}}><div><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txt}}>{t.date} · {t.time}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{t.place} · {t.paidBy}</p></div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:16,color:T.txt}}>£{t.amount.toFixed(2)}</p></div>)}<div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0",marginTop:6}}><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.txtM}}>Total spent</p><p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:T.goldL}}>£{total.toFixed(2)}</p></div></div>)}
                </div>
              );
            })}
          </div>
        </>
      )}
      {modal&&(
        <div className="fi" style={{position:"fixed",inset:0,background:"rgba(0,0,0,.88)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:24,backdropFilter:"blur(6px)"}}>
          <div className="fu card" style={{width:"100%",maxWidth:400,padding:38}}>
            {bankStep==="creds"&&(<><div style={{textAlign:"center",marginBottom:26}}><div style={{display:"inline-block",marginBottom:12}}><BrandLogo id={modal.id} size={60} radius={16}/></div><h3 style={{fontFamily:"'Cormorant Garamond'",fontSize:24,color:T.txt,marginBottom:3}}>Connect {modal.name}</h3><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>Read-only · Credentials never stored</p></div><div style={{display:"flex",flexDirection:"column",gap:13,marginBottom:18}}><div><label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:6,letterSpacing:".05em",textTransform:"uppercase"}}>Username</label><input type="text" placeholder="Online banking username" value={creds.u} onChange={e=>setCreds(c=>({...c,u:e.target.value}))}/></div><div><label style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,display:"block",marginBottom:6,letterSpacing:".05em",textTransform:"uppercase"}}>Password</label><input type="password" placeholder="Password" value={creds.p} onChange={e=>setCreds(c=>({...c,p:e.target.value}))}/></div></div><div style={{padding:"10px 14px",borderRadius:10,background:T.emD,border:`1px solid ${T.em}25`,marginBottom:16}}><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.em}}>🔒 Your credentials are used once to authorise access, then immediately discarded.</p></div><div style={{display:"flex",gap:9}}><button className="btn btn-ghost" style={{flex:1}} onClick={()=>setModal(null)}>Cancel</button><button className="btn btn-white" style={{flex:1}} onClick={connectBank}>Connect Securely</button></div></>)}
            {bankStep==="loading"&&<div style={{textAlign:"center",padding:"26px 0"}}><div style={{width:50,height:50,borderRadius:"50%",border:`2px solid ${T.b2}`,borderTop:`2px solid ${T.gold}`,margin:"0 auto 20px",animation:"spin .9s linear infinite"}}/><h3 style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:T.txt,marginBottom:4}}>Connecting…</h3><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtD}}>Encrypted tunnel to {modal.name}</p></div>}
            {bankStep==="done"&&<div style={{textAlign:"center",padding:"10px 0"}}><div style={{width:58,height:58,borderRadius:"50%",background:T.emD,border:`2px solid ${T.em}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,margin:"0 auto 14px",color:T.em}}>✓</div><h3 style={{fontFamily:"'Cormorant Garamond'",fontSize:22,color:T.txt,marginBottom:5}}>Connected!</h3><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM,marginBottom:20}}>Transactions syncing automatically.</p><button className="btn btn-white" style={{width:"100%"}} onClick={()=>{setModal(null);setBankStep("creds");}}>Done</button></div>}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PRICING ─────────────────────────────────────────────────────────────────────
function PricingPage(){
  const [yearly,setYearly]=useState(false);
  const plans=[
    {name:"Free",price:0,color:T.em,desc:"For solo users and first-timers",features:["1 household member","Manual transaction entry","3 spend cap categories","Upcoming bills tracker","Basic notifications","7-day payment history"],cta:"You're on this plan",current:true},
    {name:"Household",price:yearly?4.99:5.99,color:T.gold,desc:"For couples, families & flatmates",features:["Up to 6 household members","Open Banking connection","All 8 spend cap categories","Full transaction history","Smart notifications","Fair split rules","Payday allocator","Household spending view","Priority support"],cta:"Start free 14-day trial",highlight:true},
    {name:"Premium",price:yearly?8.99:10.99,color:T.violet,desc:"For households who want everything",features:["Everything in Household","AI money assistant","Investment tracking","Custom categories","Receipt scanning & OCR","CSV & PDF export","Dedicated account manager","Early access to new features"],cta:"Start free 14-day trial"},
  ];
  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:24}}>
      <Head sup="Plans" h="Simple, Honest Pricing"/>
      <div style={{padding:"14px 18px",borderRadius:13,background:T.gold+"0a",border:`1px solid ${T.gold}22`,textAlign:"center"}}>
        <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM}}>No ads. No data sold. No hidden fees. We promise to never remove features from a plan you're already on.</p>
      </div>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:14}}>
        <p style={{fontFamily:"'DM Sans'",fontSize:13,color:yearly?T.txtD:T.txt}}>Monthly</p>
        <div onClick={()=>setYearly(v=>!v)} style={{width:48,height:26,borderRadius:13,background:yearly?T.gold:T.b2,cursor:"pointer",position:"relative",transition:"background .2s"}}><div style={{position:"absolute",top:3,left:yearly?26:3,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .2s"}}/></div>
        <p style={{fontFamily:"'DM Sans'",fontSize:13,color:yearly?T.txt:T.txtD}}>Yearly <span style={{color:T.em,fontWeight:600}}>Save 17%</span></p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {plans.map(p=>(
          <div key={p.name} className="card" style={{padding:"24px 26px",border:`1.5px solid ${p.highlight?T.gold+"50":T.b1}`,position:"relative"}}>
            {p.highlight&&<div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:`linear-gradient(135deg,${T.gold},${T.goldL})`,color:"#000",fontFamily:"'DM Sans'",fontWeight:700,fontSize:11,padding:"4px 14px",borderRadius:20,letterSpacing:".06em",whiteSpace:"nowrap"}}>MOST POPULAR</div>}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
              <div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:24,color:p.color,marginBottom:3}}>{p.name}</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>{p.desc}</p></div>
              <div style={{textAlign:"right"}}>{p.price===0?<p style={{fontFamily:"'Cormorant Garamond'",fontSize:32,color:T.em}}>Free</p>:<><p style={{fontFamily:"'Cormorant Garamond'",fontSize:32,color:p.color}}>£{p.price}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>/month{yearly?" billed yearly":""}</p></>}</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:18}}>
              {p.features.map((f,fi)=><div key={fi} style={{display:"flex",alignItems:"center",gap:9}}><span style={{color:p.color,fontSize:13,flexShrink:0}}>✓</span><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtM}}>{f}</p></div>)}
            </div>
            <button className={p.current?"btn btn-ghost":p.highlight?"btn btn-gold":"btn btn-white"} style={{width:"100%",fontSize:13,padding:"12px",opacity:p.current?.6:1}} disabled={p.current}>{p.cta}</button>
          </div>
        ))}
      </div>
      <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD,textAlign:"center"}}>Cancel anytime. Your data always remains yours.</p>
    </div>
  );
}

// ─── NOTIFICATIONS PAGE ──────────────────────────────────────────────────────────
function NotifPage({notifs,setNotifs}){
  const unread=notifs.filter(n=>!n.read).length;
  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:14}}>
      <Head sup="Alerts" h="Notification Centre" right={unread>0&&<button className="btn btn-ghost" style={{fontSize:11,padding:"6px 12px"}} onClick={()=>setNotifs(n=>n.map(x=>({...x,read:true})))}>Mark all read</button>}/>
      {notifs.length===0?<Empty icon="🔔" msg="No notifications yet."/>:notifs.map(n=>(
        <div key={n.id} onClick={()=>setNotifs(p=>p.map(x=>x.id===n.id?{...x,read:true}:x))} style={{display:"flex",gap:12,padding:"14px 16px",borderRadius:14,background:n.read?"transparent":TYPE_COLOR[n.type]+"0d",border:`1px solid ${n.read?T.b1:TYPE_COLOR[n.type]+"30"}`,cursor:"pointer",transition:"all .15s",position:"relative"}}>
          <div style={{position:"absolute",left:0,top:10,bottom:10,width:2,background:n.read?"transparent":TYPE_COLOR[n.type],borderRadius:2}}/>
          {n.brand?<BrandLogo id={n.brand} size={40}/>:<div style={{width:40,height:40,borderRadius:11,background:TYPE_COLOR[n.type]+"18",border:`1px solid ${TYPE_COLOR[n.type]}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,flexShrink:0}}>{TYPE_ICON[n.type]}</div>}
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <p style={{fontFamily:"'DM Sans'",fontWeight:n.read?400:600,fontSize:13,color:T.txt,lineHeight:1.3,flex:1,paddingRight:8}}>{n.title}</p>
              {!n.read&&<div style={{width:7,height:7,borderRadius:"50%",background:TYPE_COLOR[n.type],flexShrink:0,marginTop:4}}/>}
            </div>
            <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtM,lineHeight:1.45,marginBottom:4}}>{n.body}</p>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{n.time}</p>
              {n.action&&<button style={{fontFamily:"'DM Sans'",fontSize:11,fontWeight:600,color:TYPE_COLOR[n.type],background:"none",border:"none",cursor:"pointer",padding:0}}>{n.action} →</button>}
            </div>
          </div>
          <button onClick={e=>{e.stopPropagation();setNotifs(p=>p.filter(x=>x.id!==n.id));}} style={{background:"none",border:"none",color:T.txtD,cursor:"pointer",fontSize:14,flexShrink:0,padding:0}}>×</button>
        </div>
      ))}
    </div>
  );
}

// ─── SETTINGS PAGE ───────────────────────────────────────────────────────────────
function SettingsPage({user,setUser}){
  const [settings,setSettings]=useState({
    pushNotifs:true, emailDigest:true, smsAlerts:user.phoneVerified||false,
    capAlerts:true, billReminders:true, paymentConfirm:true, weeklyReport:true,
    darkMode:true, compactView:false, showPence:true, currencyGBP:true,
    biometric:false, autoLock:true, hideBalances:false,
    openBanking:false, autoSync:true, receiptScan:true,
    sharedSpending:true, fairSplit:true, partnerAlerts:false,
  });
  const tog=(k)=>setSettings(p=>({...p,[k]:!p[k]}));

  const Toggle=({k,label,desc,color=T.em,locked=false})=>(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${T.b1}`}}>
      <div style={{flex:1,paddingRight:16}}>
        <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:locked?T.txtD:T.txt,marginBottom:2}}>{label}{locked&&<span style={{fontFamily:"'DM Sans'",fontSize:10,color:T.amber,marginLeft:8,background:T.amberD,padding:"2px 7px",borderRadius:10}}>PRO</span>}</p>
        <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,lineHeight:1.5}}>{desc}</p>
      </div>
      <div onClick={()=>!locked&&tog(k)} style={{width:46,height:26,borderRadius:13,background:settings[k]&&!locked?color:T.b2,cursor:locked?"not-allowed":"pointer",transition:"background .2s",position:"relative",flexShrink:0}}>
        <div style={{position:"absolute",top:3,left:settings[k]&&!locked?22:3,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,.3)"}}/>
      </div>
    </div>
  );

  const sections=[
    {title:"🔔 Notifications",items:[
      {k:"pushNotifs",    label:"Push notifications",    desc:"In-app alerts for payments and reminders"},
      {k:"emailDigest",   label:"Weekly email digest",   desc:"Summary of your household spending every Monday"},
      {k:"smsAlerts",     label:"SMS payment alerts",    desc:"Text message when bills are due or paid",locked:!user.phoneVerified},
      {k:"capAlerts",     label:"Spend cap warnings",    desc:"Alert when you're approaching or exceed a cap"},
      {k:"billReminders", label:"Bill reminders",        desc:"3-day and 1-day warnings before bills are due"},
      {k:"paymentConfirm",label:"Payment confirmations", desc:"Instant confirmation when a payment is recorded"},
      {k:"weeklyReport",  label:"Weekly report",         desc:"Your household health score and summary each week"},
    ]},
    {title:"🎨 Display & Appearance",items:[
      {k:"darkMode",    label:"Dark mode",       desc:"Dark obsidian theme (recommended)"},
      {k:"compactView", label:"Compact view",    desc:"Tighter spacing to fit more on screen"},
      {k:"showPence",   label:"Show pence",      desc:"Display full amounts like £12.49 instead of £12"},
      {k:"hideBalances",label:"Hide balances",   desc:"Blur amounts for privacy in public"},
    ]},
    {title:"🔒 Privacy & Security",items:[
      {k:"biometric", label:"Biometric login",   desc:"Use Face ID or fingerprint to unlock Hearth",locked:true},
      {k:"autoLock",  label:"Auto-lock",         desc:"Lock the app after 5 minutes of inactivity"},
      {k:"hideBalances",label:"Balance privacy", desc:"Tap to reveal amounts rather than showing by default"},
    ]},
    {title:"🏦 Banking & Sync",items:[
      {k:"openBanking",label:"Open Banking",   desc:"Connect your bank for automatic transaction sync",locked:true},
      {k:"autoSync",   label:"Auto sync",      desc:"Refresh transactions automatically in the background",locked:true},
      {k:"receiptScan",label:"Receipt scanner",desc:"Scan paper receipts to log transactions instantly",locked:true},
    ]},
    {title:"👥 Household",items:[
      {k:"sharedSpending",label:"Shared spending view", desc:"See your partner's spending alongside yours"},
      {k:"fairSplit",     label:"Fair split reminders", desc:"Notify when household contributions drift out of balance"},
      {k:"partnerAlerts", label:"Partner notifications",desc:"Get notified when your partner makes a large payment"},
    ]},
  ];

  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:18}}>
      <Head sup="Preferences" h="Settings"/>
      {sections.map(sec=>(
        <div key={sec.title} className="card" style={{padding:"20px 24px"}}>
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:4}}>{sec.title}</p>
          {sec.items.map(it=><Toggle key={it.k} {...it}/>)}
        </div>
      ))}
      <div className="card" style={{padding:"20px 24px"}}>
        <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:14}}>⚠️ Danger Zone</p>
        {[
          {l:"Change password",  d:"Update your login credentials",           btn:"Change", c:T.gold},
          {l:"Download my data", d:"Export everything as CSV",                 btn:"Export", c:T.sky},
          {l:"Delete account",   d:"Permanently remove your account and data", btn:"Delete", c:T.ruby},
        ].map(item=>(
          <div key={item.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 0",borderBottom:`1px solid ${T.b1}`}}>
            <div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt,marginBottom:2}}>{item.l}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{item.d}</p></div>
            <button className="btn btn-ghost" style={{fontSize:11,padding:"7px 14px",flexShrink:0,color:item.c,borderColor:item.c+"40"}}>{item.btn}</button>
          </div>
        ))}
      </div>
    </div>
  );
}


// ─── SETTINGS PAGE ───────────────────────────────────────────────────────────────
function SettingsPage({user}){
  const [s,setS]=useState({
    pushNotifs:true,emailDigest:true,smsAlerts:false,capAlerts:true,billReminders:true,
    paymentConfirm:true,weeklyReport:true,darkMode:true,compactView:false,showPence:true,
    hideBalances:false,biometric:false,autoLock:true,openBanking:false,autoSync:true,
    receiptScan:true,sharedSpending:true,fairSplit:true,partnerAlerts:false,
  });
  const tog=(k)=>setS(p=>({...p,[k]:!p[k]}));

  const Toggle=({k,label,desc,color=T.em,locked=false})=>(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${T.b1}`}}>
      <div style={{flex:1,paddingRight:16}}>
        <p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:locked?T.txtD:T.txt,marginBottom:2}}>
          {label}
          {locked&&<span style={{fontFamily:"'DM Sans'",fontSize:10,color:T.amber,marginLeft:8,background:T.amberD,padding:"2px 8px",borderRadius:10}}>PRO</span>}
        </p>
        <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,lineHeight:1.5}}>{desc}</p>
      </div>
      <div onClick={()=>!locked&&tog(k)} style={{width:46,height:26,borderRadius:13,background:s[k]&&!locked?color:T.b2,cursor:locked?"not-allowed":"pointer",transition:"background .2s",position:"relative",flexShrink:0}}>
        <div style={{position:"absolute",top:3,left:s[k]&&!locked?22:3,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,.35)"}}/>
      </div>
    </div>
  );

  const sections=[
    {title:"🔔 Notifications",items:[
      {k:"pushNotifs",    label:"Push notifications",     desc:"In-app alerts for payments and reminders"},
      {k:"emailDigest",   label:"Weekly email digest",    desc:"Summary of your household spending every Monday"},
      {k:"smsAlerts",     label:"SMS payment alerts",     desc:"Text when bills are due or paid",locked:true},
      {k:"capAlerts",     label:"Spend cap warnings",     desc:"Alert when you approach or exceed a cap"},
      {k:"billReminders", label:"Bill reminders",         desc:"3-day and 1-day warnings before bills are due"},
      {k:"paymentConfirm",label:"Payment confirmations",  desc:"Instant confirmation when a payment is recorded"},
      {k:"weeklyReport",  label:"Weekly health report",   desc:"Your household score and spending summary each week"},
    ]},
    {title:"🎨 Display",items:[
      {k:"darkMode",     label:"Dark mode",      desc:"Dark obsidian theme (recommended)"},
      {k:"compactView",  label:"Compact view",   desc:"Tighter spacing to fit more on screen"},
      {k:"showPence",    label:"Show pence",     desc:"Show full amounts like £12.49 instead of £12"},
      {k:"hideBalances", label:"Hide balances",  desc:"Blur amounts for privacy in public — tap to reveal"},
    ]},
    {title:"🔒 Privacy & Security",items:[
      {k:"biometric",    label:"Biometric login", desc:"Use Face ID or fingerprint to unlock Hearth",locked:true},
      {k:"autoLock",     label:"Auto-lock",        desc:"Lock app after 5 minutes of inactivity"},
    ]},
    {title:"🏦 Banking & Sync",items:[
      {k:"openBanking",  label:"Open Banking",    desc:"Connect your bank for automatic transaction import",locked:true},
      {k:"autoSync",     label:"Auto sync",       desc:"Refresh transactions automatically in background",locked:true},
      {k:"receiptScan",  label:"Receipt scanner", desc:"Scan paper receipts to log transactions instantly",locked:true},
    ]},
    {title:"👥 Household",items:[
      {k:"sharedSpending",label:"Shared spending view",  desc:"See household spending side by side"},
      {k:"fairSplit",     label:"Fair split reminders",  desc:"Notify when contributions drift out of balance"},
      {k:"partnerAlerts", label:"Partner notifications", desc:"Get notified when a household member makes a large payment"},
    ]},
  ];

  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:18}}>
      <Head sup="Preferences" h="Settings"/>
      {sections.map(sec=>(
        <div key={sec.title} className="card" style={{padding:"20px 24px"}}>
          <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:6}}>{sec.title}</p>
          {sec.items.map(it=><Toggle key={it.k} {...it}/>)}
        </div>
      ))}
      <div className="card" style={{padding:"20px 24px"}}>
        <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:14}}>⚠️ Danger Zone</p>
        {[
          {l:"Change password",  d:"Update your login credentials",           btn:"Change", c:T.gold},
          {l:"Download my data", d:"Export everything as a CSV file",          btn:"Export", c:T.sky},
          {l:"Delete account",   d:"Permanently remove your account and data", btn:"Delete", c:T.ruby},
        ].map((item,i,a)=>(
          <div key={item.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:i<a.length-1?`1px solid ${T.b1}`:"none"}}>
            <div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt,marginBottom:2}}>{item.l}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{item.d}</p></div>
            <button className="btn btn-ghost" style={{fontSize:11,padding:"7px 14px",flexShrink:0,color:item.c,borderColor:item.c+"40"}}>{item.btn}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ────────────────────────────────────────────────────────────────
function ProfilePage({user,setUser}){
  const [ptab,setPtab]=useState("about");
  const [editing,setEditing]=useState(false);
  const [form,setForm]=useState({
    displayName:user.displayName||user.name.split(" ")[0],
    email:user.email||"",phone:user.phone||"",
    income:user.income||"",payday:user.payday||"",
    age:user.age||"",gender:user.gender||"",
    job:user.job||"",hobby:user.hobby||"",
  });
  const upd=(k,v)=>setForm(p=>({...p,[k]:v}));

  const [emailStep,setEmailStep]=useState("idle");
  const [emailErr,setEmailErr]=useState(""); const [emailInput,setEmailInput]=useState("");
  const [phoneStep,setPhoneStep]=useState("idle");
  const [phoneErr,setPhoneErr]=useState(""); const [phoneInput,setPhoneInput]=useState("");

  const sendEmailCode=()=>{ if(!form.email.includes("@")) return; setEmailStep("sending"); setTimeout(()=>setEmailStep("code"),1500); };
  const verifyEmail=()=>{ if(emailInput==="123456"){setEmailStep("verified");setUser(u=>({...u,emailVerified:true,email:form.email}));} else setEmailErr("wrong"); };
  const sendPhoneCode=()=>{ if(form.phone.length<6) return; setPhoneStep("sending"); setTimeout(()=>setPhoneStep("code"),1500); };
  const verifyPhone=()=>{ if(phoneInput==="654321"){setPhoneStep("verified");setUser(u=>({...u,phoneVerified:true,phone:form.phone}));} else setPhoneErr("wrong"); };
  const saveProfile=()=>{ setUser(u=>({...u,...form})); setEditing(false); };
  const handlePhoto=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=ev=>setUser(u=>({...u,photoPreview:ev.target.result})); r.readAsDataURL(f); };

  const AGES=["Under 18","18–24","25–34","35–44","45–54","55–64","65+","Prefer not to say"];
  const GENDERS=["Male","Female","Non-binary","Prefer not to say","Other"];
  const JOBS=["Student","Teacher","Engineer","Doctor / Nurse","Accountant","Designer","Developer","Manager","Retail / Hospitality","Tradesperson","Self-employed","Driver","Retired","Other"];
  const HOBBIES=["Cooking","Gaming","Fitness","Reading","Travel","Music","Football","Cycling","Photography","Art","DIY","Gardening","Cinema","Hiking","Yoga","Shopping","Podcasts","Other"];
  const INCOMES=["Under £20k","£20k–£30k","£30k–£40k","£40k–£50k","£50k–£70k","£70k+","Prefer not to say"];
  const PAYDAYS=["1st","5th","15th","20th","25th","28th","Last day","Variable"];

  const Chips=({opts,val,onPick,multi=false})=>(
    <div style={{display:"flex",flexWrap:"wrap",gap:7,marginTop:8}}>
      {opts.map(o=>{
        const active=multi?(val||"").split(",").map(x=>x.trim()).includes(o):val===o;
        return(
          <button key={o} onClick={()=>{
            if(multi){const arr=(val||"").split(",").map(x=>x.trim()).filter(Boolean);const next=arr.includes(o)?arr.filter(x=>x!==o):[...arr,o];onPick(next.join(", "));}
            else onPick(active?"":o);
          }} style={{padding:"7px 14px",borderRadius:20,border:`1.5px solid ${active?T.gold+"80":T.b1}`,background:active?T.gold+"18":"transparent",color:active?T.goldL:T.txtM,cursor:"pointer",fontFamily:"'DM Sans'",fontSize:12,fontWeight:active?600:400,transition:"all .14s"}}>
            {active&&<span style={{marginRight:5}}>✓</span>}{o}
          </button>
        );
      })}
    </div>
  );

  const Lbl=({children,hint})=>(
    <div style={{marginBottom:6}}>
      <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM,letterSpacing:".06em",textTransform:"uppercase",fontWeight:600}}>{children}</p>
      {hint&&<p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD,marginTop:2}}>{hint}</p>}
    </div>
  );

  const PTABS=[{id:"about",l:"About Me",icon:"👤"},{id:"contact",l:"Contact",icon:"📬"},{id:"security",l:"Security",icon:"🔒"}];

  return(
    <div className="fu" style={{display:"flex",flexDirection:"column",gap:18}}>
      <Head sup="Account" h="My Profile"/>

      {/* Avatar card */}
      <div className="card" style={{padding:"24px 26px"}}>
        <div style={{display:"flex",alignItems:"center",gap:20}}>
          <div style={{position:"relative",cursor:"pointer",flexShrink:0}} onClick={()=>document.getElementById("pPhoto").click()}>
            {user.photoPreview
              ?<img src={user.photoPreview} style={{width:84,height:84,borderRadius:"50%",objectFit:"cover",border:`3px solid ${T.gold}60`}}/>
              :<div style={{width:84,height:84,borderRadius:"50%",background:`linear-gradient(135deg,${user.color}cc,${user.color}44)`,border:`2px solid ${user.color}60`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"'DM Sans'",fontWeight:700,fontSize:30}}>{user.name[0]}</div>}
            <div style={{position:"absolute",bottom:0,right:0,width:26,height:26,borderRadius:"50%",background:T.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,border:`2px solid ${T.bg}`}}>📷</div>
          </div>
          <input id="pPhoto" type="file" accept="image/*" onChange={handlePhoto} style={{display:"none"}}/>
          <div style={{flex:1,minWidth:0}}>
            <h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:26,color:T.txt,marginBottom:3}}>{user.displayName||user.name.split(" ")[0]}</h2>
            <p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD,marginBottom:8}}>{user.name} · {user.groupIcon} {user.groupLabel}</p>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              <span className={`pill ${user.role==="admin"?"pe":"pa"}`}>{user.role}</span>
              {user.emailVerified&&<span className="pill pe">✓ Email</span>}
              {user.phoneVerified&&<span className="pill pt">✓ Phone</span>}
              {form.age&&<span className="pill pg">{form.age}</span>}
              {form.gender&&<span className="pill pv">{form.gender}</span>}
              {form.job&&<span className="pill ps">{form.job}</span>}
            </div>
          </div>
          <button className="btn btn-gold" style={{fontSize:12,padding:"10px 18px",flexShrink:0}} onClick={()=>{setEditing(v=>!v);setPtab("about");}}>
            {editing?"✕ Cancel":"✏️ Edit Profile"}
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{display:"flex",gap:4,background:T.s2,borderRadius:14,padding:4,border:`1px solid ${T.b1}`}}>
        {PTABS.map(t=>(
          <button key={t.id} onClick={()=>setPtab(t.id)} style={{flex:1,padding:"10px 8px",borderRadius:11,fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,border:"none",cursor:"pointer",transition:"all .15s",background:ptab===t.id?T.gold:"transparent",color:ptab===t.id?"#000":T.txtM,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
            <span>{t.icon}</span><span>{t.l}</span>
          </button>
        ))}
      </div>

      {/* ── ABOUT ME ── */}
      {ptab==="about"&&(
        <div className="card" style={{padding:"22px 26px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt}}>Personal Details</p>
            {!editing&&<button className="btn btn-ghost" style={{fontSize:11}} onClick={()=>setEditing(true)}>✏️ Edit</button>}
          </div>
          {!editing?(
            <div>
              {[["Display name",form.displayName||"—"],["Age",form.age||"—"],["Gender",form.gender||"—"],["Job / Occupation",form.job||"—"],["Hobbies",form.hobby||"—"]].map(([k,v],i,a)=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"11px 0",borderBottom:i<a.length-1?`1px solid ${T.b1}`:"none"}}>
                  <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtD,flexShrink:0}}>{k}</p>
                  <p style={{fontFamily:"'DM Sans'",fontSize:13,color:v==="—"?T.txtD:T.txt,fontWeight:v==="—"?400:500,maxWidth:"60%",textAlign:"right"}}>{v}</p>
                </div>
              ))}
            </div>
          ):(
            <div>
              {/* Display name */}
              <div style={{marginBottom:18}}>
                <Lbl hint="How Hearth addresses you in messages">Display name</Lbl>
                <input type="text" value={form.displayName} onChange={e=>upd("displayName",e.target.value)} placeholder="e.g. Alex"/>
              </div>

              {/* Age */}
              <div style={{marginBottom:18}}>
                <Lbl hint="Helps us personalise financial tips for your life stage">Age range</Lbl>
                <Chips opts={AGES} val={form.age} onPick={v=>upd("age",v)}/>
              </div>

              {/* Gender */}
              <div style={{marginBottom:18}}>
                <Lbl hint="Optional — used only to personalise your experience">Gender</Lbl>
                <Chips opts={GENDERS} val={form.gender} onPick={v=>upd("gender",v)}/>
              </div>

              {/* Job */}
              <div style={{marginBottom:18}}>
                <Lbl hint="Used to suggest relevant spend categories and tips">Job / Occupation</Lbl>
                <input type="text" value={form.job} onChange={e=>upd("job",e.target.value)} placeholder="Type your job or pick below" style={{marginBottom:8}}/>
                <Chips opts={JOBS} val={form.job} onPick={v=>upd("job",v)}/>
              </div>

              {/* Hobbies */}
              <div style={{marginBottom:22}}>
                <Lbl hint="Select all that apply — helps tailor spend cap suggestions">Hobbies & Interests</Lbl>
                <Chips opts={HOBBIES} val={form.hobby} onPick={v=>upd("hobby",v)} multi={true}/>
                {form.hobby&&<p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.goldL,marginTop:8}}>Selected: {form.hobby}</p>}
              </div>

              <button className="btn btn-gold" style={{width:"100%",fontSize:14,padding:"13px"}} onClick={saveProfile}>Save Changes →</button>
            </div>
          )}
        </div>
      )}

      {/* ── CONTACT ── */}
      {ptab==="contact"&&(
        <div style={{display:"flex",flexDirection:"column",gap:16}}>

          {/* Income + payday */}
          <div className="card" style={{padding:"22px 26px"}}>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:16}}>💰 Financial Info</p>
            {!editing?(
              <div>
                {[["Income range",form.income||"—"],["Payday",form.payday||"—"]].map(([k,v],i,a)=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:i<a.length-1?`1px solid ${T.b1}`:"none"}}>
                    <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txtD}}>{k}</p>
                    <p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.txt,fontWeight:500}}>{v}</p>
                  </div>
                ))}
                <button className="btn btn-ghost" style={{marginTop:12,fontSize:12}} onClick={()=>setEditing(true)}>✏️ Edit</button>
              </div>
            ):(
              <div>
                <div style={{marginBottom:18}}>
                  <Lbl hint="Sets sensible spend cap defaults for you">Income range</Lbl>
                  <Chips opts={INCOMES} val={form.income} onPick={v=>upd("income",v)}/>
                </div>
                <div style={{marginBottom:18}}>
                  <Lbl hint="Hearth reminds you the day before and helps allocate your pot">Payday date</Lbl>
                  <Chips opts={PAYDAYS} val={form.payday} onPick={v=>upd("payday",v)}/>
                </div>
                <button className="btn btn-gold" style={{width:"100%",fontSize:14,padding:"12px"}} onClick={saveProfile}>Save →</button>
              </div>
            )}
          </div>

          {/* Email */}
          <div className="card" style={{padding:"22px 26px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:2}}>📧 Email Address</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>For receipts, reports and account recovery</p></div>
              {(emailStep==="verified"||user.emailVerified)&&<span className="pill pe">✓ Verified</span>}
            </div>
            {(emailStep==="verified"||user.emailVerified)
              ?<div style={{padding:"11px 14px",borderRadius:11,background:T.emD,border:`1px solid ${T.em}28`,display:"flex",gap:10,alignItems:"center"}}><span>✅</span><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.em}}>{user.email||form.email} is verified</p></div>
              :<><div style={{display:"flex",gap:9,marginBottom:10}}><input type="email" placeholder="your@email.com" value={form.email} onChange={e=>upd("email",e.target.value)} style={{flex:1}}/><button className="btn btn-ghost" style={{fontSize:12,padding:"0 14px",flexShrink:0,whiteSpace:"nowrap"}} onClick={sendEmailCode} disabled={emailStep==="sending"||emailStep==="code"}>{emailStep==="sending"?<div style={{width:14,height:14,borderRadius:"50%",border:`2px solid ${T.b2}`,borderTop:`2px solid ${T.gold}`,animation:"spin .8s linear infinite"}}/>:emailStep==="code"?"Sent ✓":"Send code"}</button></div>
              {emailStep==="code"&&<div className="fi"><div style={{display:"flex",gap:9,marginBottom:6}}><input type="text" placeholder="123456" value={emailInput} onChange={e=>{setEmailInput(e.target.value);setEmailErr("");}} maxLength={6} style={{flex:1,letterSpacing:"0.3em",fontSize:18,textAlign:"center"}}/><button className="btn btn-gold" style={{fontSize:12,padding:"0 14px",flexShrink:0}} onClick={verifyEmail}>Verify</button></div>{emailErr==="wrong"&&<p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.ruby,marginBottom:6}}>Wrong code — try again. (Demo: 123456)</p>}<button onClick={sendEmailCode} style={{background:"none",border:"none",color:T.gold,cursor:"pointer",fontFamily:"'DM Sans'",fontSize:11,padding:0}}>Resend code</button></div>}</>}
          </div>

          {/* Phone */}
          <div className="card" style={{padding:"22px 26px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:2}}>📱 Phone Number</p><p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.txtD}}>For SMS alerts and account recovery</p></div>
              {(phoneStep==="verified"||user.phoneVerified)&&<span className="pill pt">✓ Verified</span>}
            </div>
            {(phoneStep==="verified"||user.phoneVerified)
              ?<div style={{padding:"11px 14px",borderRadius:11,background:T.tealD,border:`1px solid ${T.teal}28`,display:"flex",gap:10,alignItems:"center"}}><span>✅</span><p style={{fontFamily:"'DM Sans'",fontSize:13,color:T.teal}}>{user.phone||form.phone} is verified</p></div>
              :<><div style={{display:"flex",gap:9,marginBottom:10}}><div style={{position:"relative",flex:1}}><span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",color:T.txtM,fontFamily:"'DM Sans'",fontSize:13,pointerEvents:"none"}}>🇬🇧 +44</span><input type="tel" placeholder="7700 900000" value={form.phone} onChange={e=>upd("phone",e.target.value)} style={{paddingLeft:78}}/></div><button className="btn btn-ghost" style={{fontSize:12,padding:"0 14px",flexShrink:0,whiteSpace:"nowrap"}} onClick={sendPhoneCode} disabled={phoneStep==="sending"||phoneStep==="code"}>{phoneStep==="sending"?<div style={{width:14,height:14,borderRadius:"50%",border:`2px solid ${T.b2}`,borderTop:`2px solid ${T.gold}`,animation:"spin .8s linear infinite"}}/>:phoneStep==="code"?"Sent ✓":"Send SMS"}</button></div>
              {phoneStep==="code"&&<div className="fi"><div style={{display:"flex",gap:9,marginBottom:6}}><input type="text" placeholder="654321" value={phoneInput} onChange={e=>{setPhoneInput(e.target.value);setPhoneErr("");}} maxLength={6} style={{flex:1,letterSpacing:"0.3em",fontSize:18,textAlign:"center"}}/><button className="btn btn-gold" style={{fontSize:12,padding:"0 14px",flexShrink:0}} onClick={verifyPhone}>Verify</button></div>{phoneErr==="wrong"&&<p style={{fontFamily:"'DM Sans'",fontSize:12,color:T.ruby,marginBottom:6}}>Wrong code — try again. (Demo: 654321)</p>}<button onClick={sendPhoneCode} style={{background:"none",border:"none",color:T.gold,cursor:"pointer",fontFamily:"'DM Sans'",fontSize:11,padding:0}}>Resend code</button></div>}</>}
          </div>
        </div>
      )}

      {/* ── SECURITY ── */}
      {ptab==="security"&&(
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <div className="card" style={{padding:"22px 26px"}}>
            <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt,marginBottom:4}}>🔒 Security & Access</p>
            {[
              {l:"Change password",  d:"Update your login password",                    btn:"Change", c:T.gold},
              {l:"Two-factor auth",  d:"Add an extra layer of security (coming soon)",  btn:"Set up", c:T.sky},
              {l:"Active sessions",  d:"See all devices currently signed in",           btn:"View",   c:T.violet},
            ].map((item,i,a)=>(
              <div key={item.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:i<a.length-1?`1px solid ${T.b1}`:"none"}}>
                <div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt,marginBottom:2}}>{item.l}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{item.d}</p></div>
                <button className="btn btn-ghost" style={{fontSize:11,padding:"7px 14px",flexShrink:0,color:item.c,borderColor:item.c+"30"}}>{item.btn}</button>
              </div>
            ))}
          </div>
          <div className="card" style={{padding:"22px 26px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
              <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt}}>👥 Household Members</p>
              <button className="btn btn-gold" style={{fontSize:11,padding:"7px 14px"}}>+ Invite</button>
            </div>
            {(GROUP_MEMBERS[user.groupType]||[]).map((m,i,arr)=>(
              <div key={m.id} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:i<arr.length-1?`1px solid ${T.b1}`:"none"}}>
                <Av name={m.name} color={m.color} size={40}/>
                <div style={{flex:1}}><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:13,color:T.txt}}>{m.name}</p><p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtD}}>{m.role}{m.age?` · Age ${m.age}`:""}</p></div>
                <span className={`pill ${m.role==="admin"?"pe":"pa"}`} style={{fontSize:10}}>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const NAV=[
  {id:"home",    l:"Home",             icon:"⬡"},
  {id:"profile", l:"My Profile",       icon:"👤"},
  {id:"bills",   l:"Bills & Caps",     icon:"📅"},
  {id:"pot",     l:"Pot & Payday",     icon:"💰"},
  {id:"ledger",  l:"Spending History", icon:"📋"},
  {id:"connect", l:"Banks & Stores",   icon:"🏦"},
  {id:"notifs",  l:"Notifications",    icon:"🔔",badge:true},
  {id:"settings",l:"Settings",         icon:"⚙️"},
  {id:"pricing", l:"Plans",            icon:"💎"},
];
const MOB_NAV=[
  {id:"home",    icon:"⬡", l:"Home"},
  {id:"bills",   icon:"📅",l:"Bills"},
  {id:"ledger",  icon:"📋",l:"History"},
  {id:"pot",     icon:"💰",l:"Pot"},
  {id:"profile", icon:"👤",l:"Profile"},
];

export default function App(){
  const [loginUser,setLoginUser]=useState(null);
  const [user,setUser]=useState(null);
  const [showSuccess,setShowSuccess]=useState(false);
  const [tab,setTab]=useState("home");
  const [txns,setTxns]=useState(SEED_TX);
  const [bills,setBills]=useState(SEED_BILLS);
  const [notifs,setNotifs]=useState(NOTIF_SEED);
  const [toasts,setToasts]=useState([]);
  const [bellRing,setBellRing]=useState(false);
  const [showAdd,setShowAdd]=useState(false);

  const unread=notifs.filter(n=>!n.read).length;
  const health=user?computeHealth(txns,CAP_DEFS,bills):0;
  const isAdmin=user?.role==="admin";

  const ring=()=>{setBellRing(true);setTimeout(()=>setBellRing(false),700);};

  const addTx=(txn)=>{
    setTxns(prev=>{
      const next=[txn,...prev];
      CAP_DEFS.forEach(def=>{
        if(txn.cat!==def.cat) return;
        const ps=prev.filter(t=>t.cat===def.cat).reduce((a,t)=>a+t.amount,0);
        const ns=ps+txn.amount;
        if(ns/def.cap>=1&&ps/def.cap<1){
          const n={id:Date.now()+2,type:"cap",brand:null,title:`${def.cat} cap exceeded 🚨`,body:`£${ns.toFixed(0)} of £${def.cap} ${def.cat.toLowerCase()} cap used. Time to review.`,time:"Just now",read:false,action:"View cap"};
          setNotifs(p=>[n,...p]);setToasts(p=>[...p,n]);ring();
        } else if(ns/def.cap>=.8&&ps/def.cap<.8){
          const n={id:Date.now()+2,type:"cap",brand:null,title:`${def.cat} cap at ${Math.round(ns/def.cap*100)}% 📊`,body:`£${ns.toFixed(0)} of £${def.cap} used. £${(def.cap-ns).toFixed(0)} remaining.`,time:"Just now",read:false,action:"View cap"};
          setNotifs(p=>[n,...p]);setToasts(p=>[...p,n]);ring();
        }
      });
      const conf={id:Date.now()+1,type:"spend",brand:txn.brand||"unknown",title:`Payment recorded — ${txn.name}`,body:`£${txn.amount.toFixed(2)} · ${txn.cat} · ${txn.paidBy}. Caps updated.`,time:"Just now",read:false,action:"View"};
      setNotifs(p=>[conf,...p]);setToasts(p=>[...p,conf]);ring();
      return next;
    });
  };

  useEffect(()=>{
    if(!user) return;
    const t1=setTimeout(()=>{
      const n={id:9001,type:"spend",brand:"greggs",title:"Payment confirmed — Greggs",body:"£3.20 at Dartford High Street · Just now · Sarah. Dining cap updated.",time:"Just now",read:false,action:"View"};
      setNotifs(p=>[n,...p]);setToasts(p=>[...p,n]);ring();
    },5000);
    const t2=setTimeout(()=>{
      const n={id:9002,type:"reminder3",brand:"nationwide_mor",title:"Mortgage in 4 days 📅",body:"£2,100 to Nationwide due 10 Mar. Auto-pay is OFF — please action this.",time:"Just now",read:false,action:"View bill"};
      setNotifs(p=>[n,...p]);setToasts(p=>[...p,n]);ring();
    },11000);
    return()=>{clearTimeout(t1);clearTimeout(t2);};
  },[user]);

  if(!loginUser) return <Login onDone={u=>setLoginUser(u)}/>;
  if(!user) return <WelcomeSetup user={loginUser} onDone={u=>{setUser(u);setShowSuccess(true);}}/>;
  if(showSuccess) return <SetupSuccess user={user} payday={user.payday} onEnter={()=>setShowSuccess(false)}/>;

  const sc=health>=80?T.em:health>=60?T.amber:T.ruby;

  const SideContent=()=>(
    <>
      {/* Logo */}
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"0 4px 16px"}}>
        <div style={{width:30,height:30,borderRadius:9,background:`linear-gradient(135deg,${T.gold},${T.goldL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,boxShadow:`0 4px 14px ${T.gold}30`}}>🏡</div>
        <div><p style={{fontFamily:"'Cormorant Garamond'",fontSize:17,color:T.txt,fontWeight:500}}>Hearth</p><p style={{fontFamily:"'DM Sans'",fontSize:9,color:T.goldD,letterSpacing:".12em",textTransform:"uppercase"}}>Household Finance</p></div>
      </div>

      {/* PROFILE — big, obvious, always at top */}
      <div onClick={()=>setTab("profile")} style={{padding:"14px 14px",borderRadius:14,background:tab==="profile"?`linear-gradient(135deg,${T.gold}18,${T.gold}08)`:`linear-gradient(135deg,${T.s2},${T.card})`,border:`1.5px solid ${tab==="profile"?T.gold+"60":T.b2}`,marginBottom:14,cursor:"pointer",transition:"all .18s"}}>
        <div style={{display:"flex",alignItems:"center",gap:11}}>
          <div style={{position:"relative",flexShrink:0}}>
            <Av name={user.name} color={user.color} size={42} img={user.photoPreview}/>
            <div style={{position:"absolute",bottom:-1,right:-1,width:16,height:16,borderRadius:"50%",background:T.gold,border:`2px solid ${T.s1}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8}}>✏️</div>
          </div>
          <div style={{flex:1,minWidth:0}}>
            <p style={{fontFamily:"'DM Sans'",fontWeight:700,fontSize:13,color:T.txt,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{user.displayName||user.name.split(" ")[0]}</p>
            <p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD,marginBottom:4}}>{user.groupIcon} {user.groupLabel}</p>
            <span style={{fontFamily:"'DM Sans'",fontSize:10,color:T.goldL,fontWeight:600}}>Tap to edit profile →</span>
          </div>
        </div>
      </div>

      {/* Health score */}
      <div style={{padding:"8px 12px",borderRadius:10,background:health>=80?T.emD:health>=60?T.amberD:T.rubyD,border:`1px solid ${sc}28`,marginBottom:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <p style={{fontFamily:"'DM Sans'",fontSize:11,color:T.txtM}}>Health score</p>
        <p style={{fontFamily:"'Cormorant Garamond'",fontSize:18,color:sc}}>{health}</p>
      </div>

      {/* Nav */}
      <div style={{flex:1}}>
        {NAV.filter(n=>n.id!=="profile").map(n=>(
          <button key={n.id} className={`nav ${tab===n.id?"on":""}`} onClick={()=>setTab(n.id)} style={{marginBottom:3}}>
            <span style={{fontSize:14}}>{n.icon}</span><span>{n.l}</span>
            {n.badge&&unread>0&&<div style={{marginLeft:"auto",minWidth:18,height:18,borderRadius:9,background:T.ruby,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans'",fontSize:10,fontWeight:700,color:"#fff",padding:"0 4px"}}>{unread>9?"9+":unread}</div>}
          </button>
        ))}
      </div>
      <div style={{padding:"10px 12px",borderRadius:10,background:T.gold+"0a",border:`1px solid ${T.gold}18`,marginBottom:10,display:"flex",alignItems:"center",gap:10}}>
        <span style={{fontSize:18}}>🔥</span>
        <div><p style={{fontFamily:"'DM Sans'",fontWeight:600,fontSize:12,color:T.goldL}}>12-day streak</p><p style={{fontFamily:"'DM Sans'",fontSize:10,color:T.txtD}}>Checked in daily — keep it up!</p></div>
      </div>
      <button onClick={()=>{setUser(null);setLoginUser(null);setTab("home");setTxns(SEED_TX);setBills(SEED_BILLS);setNotifs(NOTIF_SEED);}} style={{background:"none",border:`1px solid ${T.b1}`,borderRadius:10,color:T.txtD,cursor:"pointer",padding:"8px",fontFamily:"'DM Sans'",fontSize:12,width:"100%"}}>Sign out ⇥</button>
    </>
  );

  const pages={
    home:     <HomeHub user={user} txns={txns} bills={bills} setBills={setBills} notifs={notifs} health={health} onAdd={()=>setShowAdd(true)} onGoTo={setTab}/>,
    bills:    <BillsPage txns={txns} bills={bills} setBills={setBills}/>,
    pot:      <SharedPot user={user}/>,
    ledger:   <Ledger txns={txns} onAdd={()=>setShowAdd(true)}/>,
    connect:  <ConnectPage isAdmin={isAdmin} txns={txns}/>,
    notifs:   <NotifPage notifs={notifs} setNotifs={setNotifs}/>,
    profile:  <ProfilePage user={user} setUser={setUser}/>,
    settings: <SettingsPage user={user}/>,
    pricing:  <PricingPage/>,
  };

  return(
    <>
      <style>{FONTS+CSS}</style>
      <div style={{position:"fixed",top:20,right:20,zIndex:500,display:"flex",flexDirection:"column",gap:10,pointerEvents:"none"}}>
        {toasts.map(t=><div key={t.id} style={{pointerEvents:"auto"}}><Toast notif={t} onDismiss={()=>setToasts(p=>p.filter(x=>x.id!==t.id))}/></div>)}
      </div>
      {showAdd&&<AddTxModal onAdd={addTx} onClose={()=>setShowAdd(false)} user={user}/>}
      <div style={{display:"flex",minHeight:"100vh",background:T.bg}}>
        <aside className="sidebar" style={{width:224,background:T.s1,borderRight:`1px solid ${T.b1}`,padding:"22px 12px",display:"flex",flexDirection:"column",flexShrink:0,position:"sticky",top:0,height:"100vh",overflowY:"auto"}}>
          <SideContent/>
        </aside>
        <main className="main" style={{flex:1,padding:"28px 34px 60px",overflowY:"auto",maxWidth:1060}}>
          {/* Mobile top bar */}
          <div className="mob-bar" style={{display:"none",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:30,height:30,borderRadius:9,background:`linear-gradient(135deg,${T.gold},${T.goldL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>🏡</div>
              <p style={{fontFamily:"'Cormorant Garamond'",fontSize:20,color:T.txt}}>Hearth</p>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <div style={{padding:"6px 10px",borderRadius:9,background:sc+"18",border:`1px solid ${sc}28`}}>
                <p style={{fontFamily:"'DM Sans'",fontSize:11,fontWeight:600,color:sc}}>♥ {health}</p>
              </div>
              <Bell count={unread} onClick={()=>setTab("notifs")} ringing={bellRing}/>
              <button className="btn btn-gold" style={{fontSize:12,padding:"7px 12px"}} onClick={()=>setShowAdd(true)}>+ Add</button>
              <div onClick={()=>setTab("profile")} style={{cursor:"pointer",flexShrink:0}}>
                <Av name={user.name} color={user.color} size={36} img={user.photoPreview}/>
              </div>
            </div>
          </div>
          {pages[tab]||<Empty icon="🔧" msg="Coming soon."/>}
        </main>
      </div>
      <nav className="mob-nav" style={{display:"none"}}>
        <div style={{display:"flex",width:"100%",justifyContent:"space-around",alignItems:"center"}}>
          {MOB_NAV.map(n=>(
            <button key={n.id} onClick={()=>setTab(n.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:"6px 10px",borderRadius:10,position:"relative"}}>
              <span style={{fontSize:20}}>{n.icon}</span>
              <span style={{fontFamily:"'DM Sans'",fontSize:9,fontWeight:tab===n.id?700:400,color:tab===n.id?T.goldL:T.txtD,letterSpacing:".04em"}}>{n.l}</span>
              {tab===n.id&&<div style={{position:"absolute",top:-1,left:"50%",transform:"translateX(-50%)",width:20,height:2,borderRadius:1,background:T.gold}}/>}
              {n.badge&&unread>0&&<div style={{position:"absolute",top:2,right:6,minWidth:15,height:15,borderRadius:8,background:T.ruby,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans'",fontSize:8,fontWeight:700,color:"#fff",padding:"0 3px"}}>{unread>9?"9+":unread}</div>}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
