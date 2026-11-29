const PHONE_WA = "201092137354";
const MENU = [
  {name:"بامبوليني", items:[["لوتس",20,30],["وايت شوكليت",20,30],["نوتيلا",20,30],["بلوبيري",25,35],["كراميل",25,35],["كيندر",25,35]]},
  {name:"دوناتس",   items:[["لوتس",15,20],["وايت شوكليت",15,20],["نوتيلا",15,20],["بلوبيري",20,25],["كراميل",20,25],["كيندر",20,25]]},
  {name:"سينابون",  items:[["كلاسيك",50,60],["نوتيلا",50,60],["لوتس",50,60]]}
];
const SIZES = ["ميني","لارج"];
const cart = {};   // key "c-i-s" -> qty
const $ = s => document.querySelector(s);

// ---- render menu ----
$("#tabs").innerHTML = MENU.map((c,i)=>`<a class="tab${i?"":" on"}" href="#cat-${i}" data-t="${i}">${c.name}</a>`).join("");
$("#grid").innerHTML = MENU.map((c,ci)=>`
  <section class="cat rv" id="cat-${ci}" style="--d:${ci*.08}s">
    <header><h3>${c.name}</h3></header>
    ${c.items.map((it,ii)=>`<div class="row"><span class="nm">${it[0]}</span>
      <div class="chips">${[0,1].map(s=>`<div class="chip" data-k="${ci}-${ii}-${s}" role="button" tabindex="0"></div>`).join("")}</div></div>`).join("")}
  </section>`).join("");

const price = k => { const [c,i,s]=k.split("-").map(Number); return MENU[c].items[i][1+s]; };
const label = k => { const [c,i,s]=k.split("-").map(Number); return {cat:MENU[c].name,item:MENU[c].items[i][0],size:SIZES[s]}; };

function chipHTML(k){
  const q = cart[k]||0, p = price(k);
  if(!q) return `<span class="lb">${SIZES[+k.split("-")[2]]}</span><span class="pr">${p}<small>ج.م</small></span>`;
  return `<span class="lb">${SIZES[+k.split("-")[2]]} · ${p}</span><span class="stp"><button class="mn" data-act="m" data-k="${k}" aria-label="نقّص">−</button><b>${q}</b><button data-act="p" data-k="${k}" aria-label="زوّد">+</button></span>`;
}
function paintChip(k,animate){
  document.querySelectorAll(`.chip[data-k="${k}"]`).forEach(el=>{
    el.innerHTML = chipHTML(k); el.classList.toggle("has",!!cart[k]);
    if(animate){el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");}
  });
}
document.querySelectorAll(".chip").forEach(el=>paintChip(el.dataset.k));

function change(k,d){
  const n = Math.max(0,(cart[k]||0)+d);
  if(n) cart[k]=n; else delete cart[k];
  paintChip(k,d>0); render();
}
document.addEventListener("click",e=>{
  const b = e.target.closest("[data-act]");
  if(b){ e.preventDefault(); change(b.dataset.k, b.dataset.act==="p"?1:-1); return; }
  const chip = e.target.closest(".chip");
  if(chip && !cart[chip.dataset.k]) change(chip.dataset.k,1);
});
document.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ")&&e.target.classList?.contains("chip")&&!cart[e.target.dataset.k]){e.preventDefault();change(e.target.dataset.k,1);}
});

// ---- cart / whatsapp ----
function message(){
  const keys = Object.keys(cart).sort();
  let m = "أهلاً Maka Donuts 👋\n";
  if(!keys.length) return m + "عايز أطلب.";
  m += "عايز أطلب:\n";
  let total=0;
  keys.forEach(k=>{const l=label(k),q=cart[k],s=price(k)*q;total+=s;m+=`• ${l.cat} - ${l.item} (${l.size}) × ${q} = ${s} ج.م\n`;});
  m += `\nالإجمالي: ${total} ج.م`;
  const n=$("#fName").value.trim(), a=$("#fAddr").value.trim(), t=$("#fNote").value.trim();
  if(n) m+=`\nالاسم: ${n}`; if(a) m+=`\nالعنوان: ${a}`; if(t) m+=`\nملاحظات: ${t}`;
  return m;
}
function render(){
  const keys = Object.keys(cart).sort();
  let total=0,count=0;
  keys.forEach(k=>{total+=price(k)*cart[k];count+=cart[k];});
  $("#lines").innerHTML = keys.length ? keys.map(k=>{const l=label(k);return `<div class="line"><div class="t">${l.item}<small>${l.cat} · ${l.size}</small></div>
    <div class="stp"><button class="mn" data-act="m" data-k="${k}" aria-label="نقّص">−</button><b>${cart[k]}</b><button data-act="p" data-k="${k}" aria-label="زوّد">+</button></div>
    <div class="s">${price(k)*cart[k]} ج.م</div></div>`;}).join("")
    : `<div class="empty">لسه مفيش حاجة في طلبك. اختار من المنيو فوق، أو كلمنا مباشرة.</div>`;
  $("#totalRow").hidden = !keys.length;
  $("#total").textContent = total+" ج.م";
  $("#cnt").textContent = count; $("#barTotal").textContent = total+" ج.م";
  $("#bar").classList.toggle("has",!!keys.length);
  const href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message())}`;
  ["#waHero","#waSend","#waBar"].forEach(s=>$(s).href=href);
}
["#fName","#fAddr","#fNote"].forEach(s=>$(s).addEventListener("input",render));
render();


// ---- call: try the dialer, fall back to a sheet showing the number ----
const TEL = "tel:01092137354";
function openSheet(){ $("#sheet").classList.add("show"); }
function closeSheet(){ $("#sheet").classList.remove("show"); }
document.addEventListener("click",e=>{
  const a = e.target.closest('a[href^="tel:"]'); if(!a) return;
  e.preventDefault();
  let left = false; const mark = ()=>{ left = true; };
  window.addEventListener("blur",mark,{once:true});
  window.addEventListener("pagehide",mark,{once:true});
  document.addEventListener("visibilitychange",mark,{once:true});
  try{ (window.top && window.top!==window ? window.top : window).location.href = TEL; }
  catch(_){ try{ window.location.href = TEL; }catch(__){} }
  setTimeout(()=>{ if(!left) openSheet(); },900);
});
$("#copyBtn").addEventListener("click",async()=>{
  const m=$("#sheetMsg");
  try{ await Promise.race([navigator.clipboard.writeText("01092137354"),new Promise((_,rj)=>setTimeout(rj,700))]); m.textContent="اتنسخ الرقم ✓ افتح لوحة الاتصال والصقه."; }
  catch(_){ const r=document.createRange(); r.selectNodeContents($("#sheetNum")); const sel=getSelection(); sel.removeAllRanges(); sel.addRange(r); m.textContent="الرقم متحدد، اضغط عليه مطولًا وانسخه."; }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeSheet(); });

// ---- reveal + scrollspy ----
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute("href")==="#")return;
  const t=document.querySelector(a.getAttribute("href"));if(t){e.preventDefault();
  window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-76,behavior:"smooth"});}});
if(!("IntersectionObserver" in window)){document.querySelectorAll(".rv").forEach(el=>el.classList.add("in"));}
else{
const io = new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
}
const tabs = [...document.querySelectorAll(".tab")], cats = [...document.querySelectorAll(".cat")], tabsWrap = $("#tabs");
let cur = -1, ticking = false;
function spy(){
  ticking = false;
  if(Math.abs(cats[0].getBoundingClientRect().top-cats[1].getBoundingClientRect().top)<5) return; // desktop: 3 columns side by side
  let i = 0;
  cats.forEach((c,j)=>{ if(c.getBoundingClientRect().top <= window.innerHeight*0.35) i = j; });
  if(i === cur) return; cur = i;
  tabs.forEach((t,j)=>t.classList.toggle("on", j===i));
  const tr = tabs[i].getBoundingClientRect(), wr = tabsWrap.getBoundingClientRect();
  const d = (tr.left+tr.width/2) - (wr.left+wr.width/2);
  if(Math.abs(d) > 8) tabsWrap.scrollBy({left:d, behavior:"smooth"});
}
window.addEventListener("scroll",()=>{ if(!ticking){ ticking = true; requestAnimationFrame(spy); } },{passive:true});
spy();
