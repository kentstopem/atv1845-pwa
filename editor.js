/* =====================================================================
   Beitragseditor (Admin) + Beitragsansicht
   Blockbasiert: Absatz, Zwischenüberschrift, Einzelbild, Slideshow.
   Datenmodell: siehe POSTS in script.js.
   ===================================================================== */

const MAX_IMG_W=2000;                                   // größere Bilder werden beim Hochladen verkleinert
const NEED_W={full:1200,medium:800,left:480,right:480,gallery:1200}; // empfohlene Mindestbreite je Darstellung
const SIZE_LABEL={full:"Volle Breite",medium:"Mittel",left:"Klein, links",right:"Klein, rechts"};
const TEXT_COLORS=[["red","Vereinsrot"],["orange","Orange"],["green","Grün"],["teal","Türkis"],["blue","Blau"],["gray","Grau"]];
const SAMPLE_IMG="header.jpg";
let _bid=100;const nid=()=>++_bid;
const $=id=>document.getElementById(id);

/* ---------- Kleinkram ---------- */
function fmtBytes(n){
  if(n==null)return "";
  return n<1048576?Math.max(1,Math.round(n/1024))+" KB":(n/1048576).toFixed(1).replace(".",",")+" MB";
}
function toast(msg){
  let t=$("edToast");
  if(!t){t=document.createElement("div");t.id="edToast";t.className="toast";t.setAttribute("role","status");document.body.appendChild(t);}
  t.textContent=msg;t.classList.add("show");
  clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),4200);
}
const adminOn=()=>$("admToggle").getAttribute("aria-pressed")==="true";

/* ---------- HTML-Bereinigung (nur Fett, Kursiv, Links, Farbklassen, Zeilenumbruch) ---------- */
const COLOR_CLASSES=TEXT_COLORS.map(c=>"tc-"+c[0]);
function cleanHtml(html){
  const root=new DOMParser().parseFromString("<body>"+html+"</body>","text/html").body;
  const walk=node=>{
    let out="";
    node.childNodes.forEach(n=>{
      if(n.nodeType===3){out+=esc(n.nodeValue);return;}
      if(n.nodeType!==1)return;
      const tag=n.tagName.toLowerCase(),inner=walk(n);
      if(tag==="b"||tag==="strong")out+=inner?"<b>"+inner+"</b>":"";
      else if(tag==="i"||tag==="em")out+=inner?"<i>"+inner+"</i>":"";
      else if(tag==="br")out+="<br>";
      else if(tag==="span"&&COLOR_CLASSES.includes(n.className))out+=inner?`<span class="${n.className}">${inner}</span>`:"";
      else if(tag==="a"){
        const href=(n.getAttribute("href")||"").trim();
        out+=/^(https?:|mailto:|tel:)/i.test(href)&&inner?`<a href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>`:inner;
      }
      else if(tag==="script"||tag==="style"){/* verwerfen */}
      else if(tag==="div"||tag==="p")out+=inner+(n.nextSibling?"<br>":"");
      else out+=inner;
    });
    return out;
  };
  return walk(root).replace(/(<br>)+$/,"");
}

/* ---------- Bilder: einlesen, verkleinern, prüfen ---------- */
function loadImg(url){
  return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error("load"));i.src=url;});
}
async function processFile(file){
  if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw new Error(`„${file.name}“ ist kein unterstütztes Bildformat (JPG, PNG, WebP). iPhone-Fotos bitte als JPG exportieren.`);
  const url=URL.createObjectURL(file);
  let img;
  try{img=await loadImg(url);}catch(e){URL.revokeObjectURL(url);throw new Error(`„${file.name}“ konnte nicht gelesen werden.`);}
  const out={src:url,w:img.naturalWidth,h:img.naturalHeight,bytes:file.size,origW:img.naturalWidth,origH:img.naturalHeight,origBytes:file.size,name:file.name};
  if(img.naturalWidth>MAX_IMG_W&&file.type!=="image/gif"){
    const w=MAX_IMG_W,h=Math.round(img.naturalHeight*MAX_IMG_W/img.naturalWidth);
    const c=document.createElement("canvas");c.width=w;c.height=h;
    const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);ctx.imageSmoothingQuality="high";ctx.drawImage(img,0,0,w,h);
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.86));
    if(blob){URL.revokeObjectURL(url);Object.assign(out,{src:URL.createObjectURL(blob),w,h,bytes:blob.size});}
  }
  return out;
}
async function sampleImage(){
  const img=await loadImg(SAMPLE_IMG);
  return {src:SAMPLE_IMG,w:img.naturalWidth,h:img.naturalHeight,bytes:149952,origW:img.naturalWidth,origH:img.naturalHeight,origBytes:149952,name:"Luftbild"};
}
const lowRes=(item,size)=>item.w<NEED_W[size];
function fitSuggestion(w){
  const f=["full","medium","left"].find(s=>w>=NEED_W[s]);
  return f?`Bei dieser Auflösung passt noch „${SIZE_LABEL[f]}“.`:`Das Bild ist für jede Darstellung zu klein (mindestens ${NEED_W.left} px Breite nötig).`;
}

/* ---------- Beitragsansicht (öffentlich + Vorschau) ---------- */
function blockHTML(b){
  if(b.type==="p"){const h=cleanHtml(b.html);return h.replace(/<br>/g,"").trim()?`<p>${h}</p>`:"";}
  if(b.type==="h")return b.text&&b.text.trim()?`<h3>${esc(b.text)}</h3>`:"";
  if(b.type==="img"&&b.src)
    return `<figure class="fig ${b.size}"><img src="${esc(b.src)}" width="${b.w}" height="${b.h}" alt="${esc(b.alt||"")}" loading="lazy">${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:""}</figure>`;
  if(b.type==="video"&&b.src)return `<figure class="fig medium"><video src="${esc(b.src)}" controls preload="metadata" playsinline style="width:100%;border-radius:8px"></video></figure>`;
  if(b.type==="gallery"&&b.items.length){
    const n=b.items.length;
    return `<figure class="fig gallery"><div class="ss" tabindex="0" role="group" aria-roledescription="Slideshow" aria-label="${esc(b.caption||"Bildergalerie")}">
      <div class="ss-track">${b.items.map((it,i)=>`<div class="ss-slide" role="group" aria-label="Bild ${i+1} von ${n}"><img src="${esc(it.src)}" width="${it.w}" height="${it.h}" alt="" loading="${i?"lazy":"eager"}"></div>`).join("")}</div>
      ${n>1?`<button type="button" class="ss-nav prev" aria-label="Vorheriges Bild">‹</button><button type="button" class="ss-nav next" aria-label="Nächstes Bild">›</button><div class="ss-count" aria-live="polite">1 / ${n}</div>`:""}
      </div>${n>1?`<div class="ss-dots">${b.items.map((_,i)=>`<button type="button" data-i="${i}" class="${i?"":"on"}" aria-label="Bild ${i+1}"></button>`).join("")}</div>`:""}${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:""}</figure>`;
  }
  return "";
}
function articleHTML(p){
  const lead=p.teaser&&p.teaser.trim();
  return `<header class="art-head">
      <div class="meta">${p.example?'<span class="chip beispiel">Beispiel</span>':""}${p.status==="draft"?'<span class="chip">Entwurf</span>':""}<span class="chip">${esc(p.type)}</span><span>${esc(p.team)}</span><span>${fmtDate(p.date)}</span></div>
      <h1>${esc(p.title||"(ohne Titel)")}</h1>${lead?`<p class="lead">${esc(lead)}</p>`:""}
    </header><div class="art-body">${p.blocks.map(blockHTML).join("")}</div>`;
}
let currentArticleId=null;
function renderArticleView(id){
  const p=POSTS.find(x=>x.id===id&&(x.status==="published"||adminOn()));
  if(!p)return false;
  currentArticleId=id;
  $("articleHost").innerHTML=articleHTML(p);
  $("artEdit").hidden=!adminOn();
  return true;
}
$("artEdit").addEventListener("click",()=>{
  const p=POSTS.find(x=>x.id===currentArticleId);if(!p)return;
  history.replaceState(null,"","#intern");showView("intern");
  loadIntoEditor(p,true);
  $("editor").scrollIntoView({behavior:"smooth",block:"start"});
});

/* ---------- Slideshow ---------- */
function ssIndex(t){return Math.round(t.scrollLeft/Math.max(1,t.clientWidth));}
function ssGo(ss,i){const t=ss.querySelector(".ss-track");t.scrollTo({left:i*t.clientWidth,behavior:"smooth"});}
document.addEventListener("click",e=>{
  const nav=e.target.closest(".ss-nav");
  if(nav){
    const ss=nav.closest(".ss"),t=ss.querySelector(".ss-track"),n=t.children.length,i=ssIndex(t)+(nav.classList.contains("next")?1:-1);
    ssGo(ss,(i+n)%n);return;
  }
  const dot=e.target.closest(".ss-dots button");
  if(dot)ssGo(dot.closest(".fig").querySelector(".ss"),+dot.dataset.i);
});
document.addEventListener("keydown",e=>{
  const ss=e.target.closest&&e.target.closest(".ss");
  if(!ss||(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"))return;
  const t=ss.querySelector(".ss-track"),n=t.children.length;
  e.preventDefault();ssGo(ss,(ssIndex(t)+(e.key==="ArrowRight"?1:-1)+n)%n);
});
document.addEventListener("scroll",e=>{
  const t=e.target;
  if(!(t instanceof Element)||!t.classList.contains("ss-track"))return;
  const i=ssIndex(t),n=t.children.length,fig=t.closest(".fig");
  const c=fig.querySelector(".ss-count");if(c)c.textContent=(i+1)+" / "+n;
  fig.querySelectorAll(".ss-dots button").forEach((d,k)=>d.classList.toggle("on",k===i));
},true);

/* =====================================================================
   Editor
   ===================================================================== */
let ed=null;            // aktueller Beitrag im Editor
let activeRT=null;      // zuletzt fokussierter Textabsatz
let savedRange=null;    // Markierung während der Link-Eingabe
const blocksEl=$("edBlocks");

function newPost(){
  return {id:null,status:"draft",type:"Spielbericht",team:"1. Herren",date:TODAY,title:"",teaser:"",cal:{on:false,d:"",time:"",end:"",venue:""},blocks:[{id:nid(),type:"p",html:""}],dirty:false};
}
function clonePost(p){
  return JSON.parse(JSON.stringify(p));
}

/* Mannschaftsliste aus dem Spielplan */
(function(){
  const sel=$("pteam");
  ["Damen","Herren","Jugend"].forEach(g=>{
    const og=document.createElement("optgroup");og.label=g;
    TEAMS.filter(x=>x.group===g).forEach(x=>{const o=document.createElement("option");o.value=o.textContent=x.t;og.appendChild(o);});
    sel.appendChild(og);
  });
  const og=document.createElement("optgroup");og.label="Übergreifend";
  ["Verein","Förderverein","Tennis","Frisbee","Gymnastik","Lacrosse","Volleyball"].forEach(t=>{const o=document.createElement("option");o.value=o.textContent=t;og.appendChild(o);});
  sel.appendChild(og);
  $("edSwatches").innerHTML=
    `<button type="button" class="swatch std" data-color="" title="Standardfarbe" aria-label="Standardfarbe">A</button>`+
    TEXT_COLORS.map(([k,n])=>`<button type="button" class="swatch tcbg-${k}" data-color="tc-${k}" title="${n}" aria-label="${n}"></button>`).join("");
})();

/* ---------- Block-Gerüst ---------- */
const BLOCK_LABEL={p:"Absatz",h:"Zwischenüberschrift",img:"Bild",gallery:"Slideshow"};
const ICO={
  p:'<svg viewBox="0 0 20 20"><path d="M3 5h14M3 9h14M3 13h9"/></svg>',
  h:'<svg viewBox="0 0 20 20"><path d="M4 4v12M4 10h8M12 4v12M16 8l2-1v9"/></svg>',
  img:'<svg viewBox="0 0 20 20"><rect x="2.5" y="4" width="15" height="12" rx="2"/><circle cx="7" cy="8.5" r="1.4"/><path d="M3 15l4.5-4 3.5 3 2.5-2 3.5 3"/></svg>',
  gallery:'<svg viewBox="0 0 20 20"><rect x="5" y="4" width="12" height="9" rx="1.6"/><path d="M3 7v7.5a1.5 1.5 0 001.5 1.5H14"/></svg>'
};
const SIZE_ICO={
  full:'<svg viewBox="0 0 24 16"><rect x="2" y="2" width="20" height="8" rx="1.5" class="f"/><path d="M2 13h20"/></svg>',
  medium:'<svg viewBox="0 0 24 16"><rect x="6" y="2" width="12" height="8" rx="1.5" class="f"/><path d="M2 13h20"/></svg>',
  left:'<svg viewBox="0 0 24 16"><rect x="2" y="2" width="9" height="7" rx="1.5" class="f"/><path d="M14 3h8M14 6h8M2 12h20M2 15h14"/></svg>',
  right:'<svg viewBox="0 0 24 16"><rect x="13" y="2" width="9" height="7" rx="1.5" class="f"/><path d="M2 3h8M2 6h8M2 12h20M2 15h14"/></svg>'
};
const ADD_ITEMS=[["p","Absatz"],["h","Zwischenüberschrift"],["img","Bild"],["gallery","Slideshow"]];
const addMenu=(at)=>ADD_ITEMS.map(([t,l])=>`<button type="button" data-act="ins" data-t="${t}" data-at="${at}">${ICO[t]}<span>${l}</span></button>`).join("");

function dropzone(b,multiple){
  return `<label class="dz" data-dz="${b.id}">
    <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden data-file="${b.id}">
    ${b.busy?`<b>Bild wird verarbeitet …</b>`:`${ICO.img}<b>${b.type==="gallery"?"Bilder hierher ziehen oder auswählen":"Bild hierher ziehen oder auswählen"}</b>
    <span class="muted">JPG, PNG, WebP. Große Fotos werden automatisch auf höchstens ${MAX_IMG_W} px Breite verkleinert, mehrere Dateien ergeben eine Slideshow.</span>
    <button type="button" class="btn small ghost" data-act="sample">Beispielbild einfügen</button>`}
  </label>`;
}
function warnBox(html){return `<div class="warn" role="alert"><span aria-hidden="true">⚠</span><div>${html}</div></div>`;}

function imgBodyHTML(b){
  if(!b.src)return dropzone(b);
  const changed=b.origW!==b.w;
  const info=changed
    ?`Original ${b.origW}×${b.origH} px, ${fmtBytes(b.origBytes)} → optimiert ${b.w}×${b.h} px, ${fmtBytes(b.bytes)}`
    :`${b.w}×${b.h} px${b.bytes?", "+fmtBytes(b.bytes):""}`;
  const warn=lowRes(b,b.size)
    ?warnBox(`<b>Niedrige Auflösung.</b> Das Bild ist nur ${b.w} px breit, für „${SIZE_LABEL[b.size]}“ empfehlen wir mindestens ${NEED_W[b.size]} px. Es kann unscharf wirken. ${fitSuggestion(b.w)}`):"";
  return `<div class="img-ed">
    <div class="img-stage"><img src="${esc(b.src)}" alt=""><span class="px${lowRes(b,b.size)?" low":""}">${b.w} px</span></div>
    <div class="img-side">
      <div><span class="fl">Darstellung im Text</span>
        <div class="seg szseg" role="group" aria-label="Darstellung">${["full","medium","left","right"].map(s=>`<button type="button" data-act="size" data-s="${s}" class="${b.size===s?"on":""}" title="${SIZE_LABEL[s]}">${SIZE_ICO[s]}<span>${SIZE_LABEL[s]}</span></button>`).join("")}</div>
      </div>
      <div><label class="fl">Bildunterschrift <span class="opt">optional</span></label><input type="text" data-f="caption" value="${esc(b.caption)}" placeholder="z. B. Jubel nach dem 1:0"></div>
      <div><label class="fl">Alternativtext <span class="opt">für Screenreader</span></label><input type="text" data-f="alt" value="${esc(b.alt)}" placeholder="Was ist auf dem Bild zu sehen?"></div>
      <div class="img-info">${info}</div>
      ${warn}
      <label class="btn small ghost repl">Bild ersetzen<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden data-file="${b.id}" data-replace="1"></label>
    </div></div>`;
}
function galBodyHTML(b){
  if(!b.items.length)return dropzone(b);
  const low=b.items.map((it,i)=>[it,i]).filter(([it])=>lowRes(it,"gallery"));
  const warn=low.length
    ?warnBox(`<b>Niedrige Auflösung bei ${low.length} von ${b.items.length} Bildern</b> (${low.map(([it,i])=>`Bild ${i+1}: ${it.w} px`).join(", ")}). Für die Slideshow empfehlen wir mindestens ${NEED_W.gallery} px Breite, sonst können sie unscharf wirken.`):"";
  return `<div class="gal-ed">
    <div class="thumbs">${b.items.map((it,i)=>`<div class="th${lowRes(it,"gallery")?" low":""}"><img src="${esc(it.src)}" alt=""><span class="n">${i+1}</span>${lowRes(it,"gallery")?`<span class="wb" title="${it.w} px – niedrige Auflösung">⚠</span>`:""}
      <div class="th-btns"><button type="button" data-act="gl" data-i="${i}" aria-label="Nach links"${i===0?" disabled":""}>←</button><button type="button" data-act="gr" data-i="${i}" aria-label="Nach rechts"${i===b.items.length-1?" disabled":""}>→</button><button type="button" data-act="gx" data-i="${i}" aria-label="Entfernen" class="danger">✕</button></div></div>`).join("")}
      <label class="th add" data-dz="${b.id}"><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden data-file="${b.id}">${b.busy?"<small>Wird verarbeitet …</small>":"<span>+</span><small>Bilder hinzufügen</small>"}</label></div>
    <div><label class="fl">Bildunterschrift der Slideshow <span class="opt">optional</span></label><input type="text" data-f="caption" value="${esc(b.caption)}" placeholder="z. B. Impressionen vom Turnier"></div>
    <div class="img-info">${b.items.length} Bild${b.items.length===1?"":"er"}. Besucher blättern per Wischen, Pfeil oder Punkt. Reihenfolge oben mit den Pfeilen ändern.</div>
    ${warn}</div>`;
}
function blockEl(b){
  const el=document.createElement("div");
  el.className="blk blk-"+b.type;el.dataset.id=b.id;
  let body="";
  if(b.type==="p")body=`<div class="rt" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Absatz" lang="de" data-ph="Text schreiben … Mit Enter beginnt ein neuer Absatz."></div>`;
  else if(b.type==="h")body=`<input type="text" class="h-in" data-f="text" aria-label="Zwischenüberschrift" placeholder="Zwischenüberschrift" value="${esc(b.text)}">`;
  else if(b.type==="img")body=imgBodyHTML(b);
  else body=galBodyHTML(b);
  el.innerHTML=`<div class="blk-bar"><span class="blk-lbl">${ICO[b.type]}${BLOCK_LABEL[b.type]}</span>
    <span class="blk-btns"><button type="button" data-act="up" aria-label="Block nach oben" title="Nach oben">↑</button><button type="button" data-act="down" aria-label="Block nach unten" title="Nach unten">↓</button><button type="button" data-act="del" class="danger" aria-label="Block löschen" title="Block löschen">✕</button></span></div>
    <div class="blk-body">${body}</div>`;
  if(b.type==="p")el.querySelector(".rt").innerHTML=cleanHtml(b.html);
  return el;
}
function renderBlocks(){
  blocksEl.innerHTML="";
  ed.blocks.forEach((b,i)=>{
    const ins=document.createElement("div");ins.className="ins";
    ins.innerHTML=`<button type="button" class="ins-plus" data-act="ins-toggle" aria-label="Block hier einfügen" aria-expanded="false" title="Block hier einfügen">+</button><div class="ins-menu" hidden>${addMenu(i)}</div>`;
    blocksEl.appendChild(ins);
    blocksEl.appendChild(blockEl(b));
  });
  const add=document.createElement("div");add.className="addbar";
  add.innerHTML=`<span class="fl" style="margin:0">Hinzufügen</span><div class="ins-menu open">${addMenu(ed.blocks.length)}</div>`;
  blocksEl.appendChild(add);
  updateChecks();
}
function refreshBlock(id){
  const b=ed.blocks.find(x=>x.id===id);const old=blocksEl.querySelector(`.blk[data-id="${id}"]`);
  if(b&&old)old.replaceWith(blockEl(b));
  updateChecks();
}
function focusBlock(id,pos){
  const el=blocksEl.querySelector(`.blk[data-id="${id}"]`);if(!el)return;
  const t=el.querySelector(".rt,.h-in");if(!t)return;
  t.focus();
  if(t.classList.contains("rt")){
    const r=document.createRange();r.selectNodeContents(t);r.collapse(pos!=="end");
    const s=getSelection();s.removeAllRanges();s.addRange(r);
  }
}
function markDirty(){ed.dirty=true;}

/* ---------- Auswahl über Zeichenpositionen sichern (für Neuaufbau des DOM) ---------- */
function selOffsets(rt){
  const s=getSelection();if(!s.rangeCount||!rt.contains(s.anchorNode))return null;
  const r=s.getRangeAt(0),pre=r.cloneRange();pre.selectNodeContents(rt);
  pre.setEnd(r.startContainer,r.startOffset);const a=pre.toString().length;
  return {a,b:a+r.toString().length};
}
function setOffsets(rt,o){
  if(!o)return;
  const w=document.createTreeWalker(rt,NodeFilter.SHOW_TEXT);let pos=0,n,sN,sO,eN,eO;
  while((n=w.nextNode())){
    const l=n.nodeValue.length;
    if(sN==null&&o.a<=pos+l){sN=n;sO=o.a-pos;}
    if(eN==null&&o.b<=pos+l){eN=n;eO=o.b-pos;break;}
    pos+=l;
  }
  if(!sN)return;
  const r=document.createRange();r.setStart(sN,sO);if(eN)r.setEnd(eN,eO);else r.setEnd(sN,sO);
  const s=getSelection();s.removeAllRanges();s.addRange(r);
}
function syncRT(rt){
  if(rt.innerHTML==="<br>")rt.innerHTML="";
  const b=ed.blocks.find(x=>x.id===+rt.closest(".blk").dataset.id);
  if(b)b.html=cleanHtml(rt.innerHTML);
}

/* ---------- Schriftfarbe: Klassen statt Inline-Styles (Dark Mode, einheitliches Design) ---------- */
function applyColor(cls){
  const s=getSelection();
  if(!activeRT||!s.rangeCount||!activeRT.contains(s.anchorNode)||s.isCollapsed){toast("Erst im Text eine Passage markieren, dann die Farbe wählen.");return;}
  const rt=activeRT,r=s.getRangeAt(0);
  if(r.endContainer.nodeType===3&&r.endOffset>0&&r.endOffset<r.endContainer.length)r.endContainer.splitText(r.endOffset);
  if(r.startContainer.nodeType===3&&r.startOffset>0&&r.startOffset<r.startContainer.length){
    const same=r.startContainer===r.endContainer,n=r.startContainer.splitText(r.startOffset);
    r.setStart(n,0);if(same)r.setEnd(n,n.length);
  }
  const offs=selOffsets(rt);
  const texts=[];const w=document.createTreeWalker(rt,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode()))texts.push(n);
  const plan=texts.map(t=>{
    const inSel=t.length>0&&r.comparePoint(t,0)===0&&r.comparePoint(t,t.length)===0;
    const own=t.parentElement.closest('span[class^="tc-"]');
    return [t,inSel?cls:(own?own.className:"")];
  });
  rt.querySelectorAll('span[class^="tc-"]').forEach(sp=>{while(sp.firstChild)sp.parentNode.insertBefore(sp.firstChild,sp);sp.remove();});
  plan.forEach(([t,c])=>{if(!c||!t.parentNode)return;const sp=document.createElement("span");sp.className=c;t.parentNode.insertBefore(sp,t);sp.appendChild(t);});
  rt.querySelectorAll('span[class^="tc-"]').forEach(sp=>{
    let nx=sp.nextSibling;
    while(nx&&nx.nodeType===1&&nx.tagName==="SPAN"&&nx.className===sp.className){while(nx.firstChild)sp.appendChild(nx.firstChild);const d=nx;nx=nx.nextSibling;d.remove();}
  });
  rt.normalize();
  setOffsets(rt,offs);
  syncRT(rt);markDirty();updateChecks();
}

/* ---------- Toolbar ---------- */
const tools=$("edTools");
tools.addEventListener("mousedown",e=>{if(!e.target.closest("input"))e.preventDefault();});   // Markierung behalten
function selInRT(){const s=getSelection();return activeRT&&s.rangeCount&&activeRT.contains(s.anchorNode);}
function closestLink(){
  const s=getSelection();if(!s.rangeCount)return null;
  const n=s.anchorNode&&(s.anchorNode.nodeType===3?s.anchorNode.parentElement:s.anchorNode);
  return n?n.closest("a"):null;
}
tools.addEventListener("click",e=>{
  const btn=e.target.closest("button");if(!btn)return;
  if(btn.dataset.color!==undefined){applyColor(btn.dataset.color);return;}
  const lk=btn.dataset.link;
  if(lk){linkAction(lk);return;}
  const cmd=btn.dataset.cmd;if(!cmd)return;
  if(!selInRT()){toast("Erst in einen Textabsatz klicken und Text markieren.");return;}
  if(cmd==="bold"||cmd==="italic"){document.execCommand(cmd);}
  else if(cmd==="clear"){
    document.execCommand("removeFormat");document.execCommand("unlink");
    if(!getSelection().isCollapsed)applyColor("");
  }
  else if(cmd==="link"){
    const s=getSelection(),a=closestLink();
    if(s.isCollapsed&&!a){toast("Erst den Text markieren, der verlinkt werden soll.");return;}
    savedRange=s.getRangeAt(0).cloneRange();
    $("edLinkUrl").value=a?a.getAttribute("href"):"";
    $("edLinkbar").hidden=false;$("edLinkUrl").focus();return;
  }
  syncRT(activeRT);markDirty();updateToolState();
});
function linkAction(kind){
  const bar=$("edLinkbar");
  const restore=()=>{activeRT.focus();const s=getSelection();s.removeAllRanges();if(savedRange)s.addRange(savedRange);};
  if(kind==="cancel"){bar.hidden=true;restore();return;}
  restore();
  if(kind==="remove"){
    const a=closestLink();
    if(a){const r=document.createRange();r.selectNodeContents(a);const s=getSelection();s.removeAllRanges();s.addRange(r);}
    document.execCommand("unlink");
  }else{
    let url=$("edLinkUrl").value.trim();if(!url)return;
    if(!/^(https?:|mailto:|tel:)/i.test(url))url="https://"+url;
    document.execCommand("createLink",false,url);
  }
  bar.hidden=true;syncRT(activeRT);markDirty();
}
$("edLinkUrl").addEventListener("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();linkAction("ok");}
  if(e.key==="Escape"){e.preventDefault();linkAction("cancel");}
});
function updateToolState(){
  const on=selInRT();
  tools.querySelectorAll('[data-cmd="bold"],[data-cmd="italic"]').forEach(b=>{
    b.classList.toggle("on",!!on&&document.queryCommandState(b.dataset.cmd));
  });
}
document.addEventListener("selectionchange",updateToolState);

/* ---------- Events im Block-Bereich ---------- */
function insertBlock(type,at){
  const b={id:nid(),type};
  if(type==="p")b.html="";
  if(type==="h")b.text="";
  if(type==="img")Object.assign(b,{src:"",w:0,h:0,bytes:null,origW:0,origH:0,origBytes:null,size:"full",caption:"",alt:""});
  if(type==="gallery")Object.assign(b,{items:[],caption:""});
  ed.blocks.splice(at,0,b);markDirty();renderBlocks();
  if(type==="p"||type==="h")focusBlock(b.id,"start");
  else blocksEl.querySelector(`.blk[data-id="${b.id}"]`).scrollIntoView({block:"nearest",behavior:"smooth"});
}
function moveBlock(id,dir){
  const i=ed.blocks.findIndex(b=>b.id===id),j=i+dir;
  if(j<0||j>=ed.blocks.length)return;
  [ed.blocks[i],ed.blocks[j]]=[ed.blocks[j],ed.blocks[i]];
  markDirty();renderBlocks();
  blocksEl.querySelector(`.blk[data-id="${id}"]`).scrollIntoView({block:"nearest",behavior:"smooth"});
}
function deleteBlock(id){
  const i=ed.blocks.findIndex(b=>b.id===id);if(i<0)return;
  ed.blocks.splice(i,1);
  if(!ed.blocks.length)ed.blocks.push({id:nid(),type:"p",html:""});
  markDirty();renderBlocks();
}

async function handleFiles(id,files,replace){
  const b=ed.blocks.find(x=>x.id===id);if(!b||!files.length)return;
  files=[...files];
  b.busy=true;refreshBlock(id);
  const done=[],errs=[];
  for(const f of files){try{done.push(await processFile(f));}catch(e){errs.push(e.message);}}
  b.busy=false;
  if(errs.length)toast(errs[0]+(errs.length>1?` (+${errs.length-1} weitere)`:""));
  if(done.length){
    markDirty();
    if(b.type==="img"){
      if(done.length>1&&!replace){
        b.type="gallery";b.items=done;b.caption=b.caption||"";
        delete b.src;
        toast(`${done.length} Bilder: der Block wurde zur Slideshow.`);
      }else Object.assign(b,done[0]);
    }else b.items.push(...done);
  }
  refreshBlock(id);
  const el=blocksEl.querySelector(`.blk[data-id="${id}"] .warn`);
  if(el)el.scrollIntoView({block:"nearest",behavior:"smooth"});
}

blocksEl.addEventListener("click",async e=>{
  const btn=e.target.closest("button[data-act]");if(!btn)return;
  const act=btn.dataset.act;
  if(act==="ins-toggle"){
    const menu=btn.nextElementSibling,open=menu.hidden;
    blocksEl.querySelectorAll(".ins .ins-menu").forEach(m=>{m.hidden=true;});
    blocksEl.querySelectorAll(".ins-plus").forEach(p=>p.setAttribute("aria-expanded","false"));
    menu.hidden=!open;btn.setAttribute("aria-expanded",String(open));return;
  }
  if(act==="ins"){insertBlock(btn.dataset.t,+btn.dataset.at);return;}
  const blk=btn.closest(".blk");const id=blk?+blk.dataset.id:null;
  if(act==="up")moveBlock(id,-1);
  else if(act==="down")moveBlock(id,1);
  else if(act==="del")deleteBlock(id);
  else if(act==="size"){const b=ed.blocks.find(x=>x.id===id);b.size=btn.dataset.s;markDirty();refreshBlock(id);}
  else if(act==="sample"){
    e.preventDefault();
    const b=ed.blocks.find(x=>x.id===id);
    try{const it=await sampleImage();if(b.type==="img")Object.assign(b,it);else b.items.push(it);markDirty();refreshBlock(id);}
    catch(_){toast("Beispielbild konnte nicht geladen werden.");}
  }
  else if(act==="gl"||act==="gr"||act==="gx"){
    const b=ed.blocks.find(x=>x.id===id),i=+btn.dataset.i;
    if(act==="gx")b.items.splice(i,1);
    else{const j=i+(act==="gl"?-1:1);[b.items[i],b.items[j]]=[b.items[j],b.items[i]];}
    markDirty();refreshBlock(id);
  }
});
blocksEl.addEventListener("change",e=>{
  const inp=e.target.closest("input[data-file]");if(!inp)return;
  handleFiles(+inp.dataset.file,inp.files,!!inp.dataset.replace);
  inp.value="";
});
blocksEl.addEventListener("input",e=>{
  const t=e.target;markDirty();
  if(t.classList.contains("rt"))syncRT(t);
  else if(t.dataset.f){
    const id=+t.closest(".blk").dataset.id,b=ed.blocks.find(x=>x.id===id);
    b[t.dataset.f]=t.value;
  }
  updateChecks();
});
blocksEl.addEventListener("focusin",e=>{if(e.target.classList.contains("rt"))activeRT=e.target;});

/* Drag & Drop von Bildern */
["dragenter","dragover"].forEach(ev=>blocksEl.addEventListener(ev,e=>{
  const z=e.target.closest("[data-dz]");
  if(z&&e.dataTransfer&&[...e.dataTransfer.types].includes("Files")){e.preventDefault();z.classList.add("over");}
}));
["dragleave","drop"].forEach(ev=>blocksEl.addEventListener(ev,e=>{
  const z=e.target.closest("[data-dz]");if(z)z.classList.remove("over");
}));
blocksEl.addEventListener("drop",e=>{
  const z=e.target.closest("[data-dz]");if(!z||!e.dataTransfer.files.length)return;
  e.preventDefault();handleFiles(+z.dataset.dz,e.dataTransfer.files,false);
});
window.addEventListener("dragover",e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes("Files")&&!e.target.closest("[data-dz]"))e.preventDefault();});
window.addEventListener("drop",e=>{if(e.dataTransfer&&e.dataTransfer.files.length&&!e.target.closest("[data-dz]"))e.preventDefault();});

/* Textabsatz: Enter teilt, Backspace auf leerem Absatz löscht, Einfügen nur als reiner Text */
function splitAtCaret(rt){
  const s=getSelection(),r=s.getRangeAt(0);r.deleteContents();
  const tail=document.createRange();tail.selectNodeContents(rt);tail.setStart(r.endContainer,r.endOffset);
  const holder=document.createElement("div");holder.appendChild(tail.extractContents());
  if(rt.innerHTML==="<br>")rt.innerHTML="";
  let h=cleanHtml(holder.innerHTML);if(h==="<br>")h="";
  return h;
}
blocksEl.addEventListener("keydown",e=>{
  const t=e.target,blk=t.closest&&t.closest(".blk");if(!blk)return;
  const id=+blk.dataset.id,i=ed.blocks.findIndex(b=>b.id===id),b=ed.blocks[i];
  if(t.classList.contains("rt")){
    if(e.key==="Enter"&&!e.shiftKey){
      e.preventDefault();
      const tail=splitAtCaret(t);syncRT(t);
      const nb={id:nid(),type:"p",html:tail};
      ed.blocks.splice(i+1,0,nb);markDirty();renderBlocks();focusBlock(nb.id,"start");
    }else if(e.key==="Enter"&&e.shiftKey){
      e.preventDefault();document.execCommand("insertLineBreak");
    }else if(e.key==="Backspace"&&t.textContent===""&&ed.blocks.length>1){
      e.preventDefault();
      ed.blocks.splice(i,1);markDirty();renderBlocks();
      const prev=ed.blocks[Math.max(0,i-1)];focusBlock(prev.id,"end");
    }
  }else if(t.classList.contains("h-in")&&e.key==="Enter"){
    e.preventDefault();
    const nb={id:nid(),type:"p",html:""};ed.blocks.splice(i+1,0,nb);markDirty();renderBlocks();focusBlock(nb.id,"start");
  }
});
blocksEl.addEventListener("paste",e=>{
  const t=e.target;if(!t.classList||!t.classList.contains("rt"))return;
  e.preventDefault();
  const text=(e.clipboardData||window.clipboardData).getData("text/plain").replace(/ /g," ");
  const paras=text.split(/\r?\n+/).map(s=>s.trim()).filter(Boolean);
  if(paras.length<=1){document.execCommand("insertText",false,paras[0]||"");syncRT(t);markDirty();return;}
  const id=+t.closest(".blk").dataset.id,i=ed.blocks.findIndex(b=>b.id===id);
  const tail=splitAtCaret(t);
  document.execCommand("insertText",false,paras[0]);
  syncRT(t);
  const last=paras[paras.length-1];
  const mids=paras.slice(1,-1).map(p=>({id:nid(),type:"p",html:esc(p)}));
  const lastB={id:nid(),type:"p",html:esc(last)+tail};
  ed.blocks.splice(i+1,0,...mids,lastB);markDirty();renderBlocks();
  const el=blocksEl.querySelector(`.blk[data-id="${lastB.id}"] .rt`);el.focus();setOffsets(el,{a:last.length,b:last.length});
});

/* ---------- Meta-Felder ---------- */
[["ptype","type"],["pteam","team"],["pdate","date"],["ptitle","title"],["pteaser","teaser"]].forEach(([id,key])=>{
  $(id).addEventListener("input",()=>{ed[key]=$(id).value;markDirty();updateChecks();});
});
/* Optional: Beitrag zusätzlich als Vereinstermin in den Kalender (EVENTS in script.js).
   Nur veröffentlichte Beiträge erscheinen dort; der Termin hängt per postId am Beitrag. */
function ensureCal(){if(!ed.cal)ed.cal={on:false,d:"",time:"",end:"",venue:""};return ed.cal;}
function fillCal(){
  const c=ensureCal();
  $("pcal").checked=c.on;$("pcalFields").hidden=!c.on;
  $("pcaldate").value=c.d||ed.date||TODAY;$("pcaltime").value=c.time||"";$("pcalend").value=c.end||"";$("pcalvenue").value=c.venue||"";
}
$("pcal").addEventListener("change",()=>{const c=ensureCal();c.on=$("pcal").checked;if(c.on&&!c.d)c.d=ed.date||TODAY;fillCal();markDirty();updateChecks();});
[["pcaldate","d"],["pcaltime","time"],["pcalend","end"],["pcalvenue","venue"]].forEach(([id,key])=>{
  $(id).addEventListener("input",()=>{ensureCal()[key]=$(id).value;markDirty();updateChecks();});
});
$("ptype").addEventListener("change",()=>{
  if(ed.type==="Veranstaltungshinweis"&&!ensureCal().on){ed.cal.on=true;ed.cal.d=ed.cal.d||ed.date||TODAY;fillCal();updateChecks();}
});
// "14:00–17:00" bzw. nur Beginn; ein Ende ohne Beginn wird als "bis 17:00" gezeigt.
function calTime(c){return c.time?(c.end?c.time+"–"+c.end:c.time):(c.end?"bis "+c.end:"");}
function syncPostEvent(p,remove){
  const i=EVENTS.findIndex(e=>e.postId===p.id);if(i>=0)EVENTS.splice(i,1);
  if(!remove&&p.status==="published"&&p.cal&&p.cal.on)
    EVENTS.push({d:p.cal.d||p.date,time:calTime(p.cal),t:p.title,venue:p.cal.venue||"",postId:p.id,beispiel:false});
  renderEventsWidget();renderEventPreview();renderUpcoming();renderSpielplan();
}
function fillMeta(){
  $("ptype").value=ed.type;$("pteam").value=ed.team;$("pdate").value=ed.date;$("ptitle").value=ed.title;$("pteaser").value=ed.teaser||"";
  fillCal();
  $("edHeading").textContent=ed.id?"Beitrag bearbeiten":"Neuen Beitrag verfassen";
  const pub=ed.id&&ed.status==="published";
  $("edPublish").textContent=pub?"Änderungen veröffentlichen":"Veröffentlichen";
  $("edDraft").textContent=pub?"Zurück zum Entwurf":"Als Entwurf speichern";
}

/* ---------- Prüfliste ---------- */
function cleanBlocks(blocks){
  return blocks.filter(b=>{
    if(b.type==="p")return cleanHtml(b.html).replace(/<br>/g,"").trim()!=="";
    if(b.type==="h")return !!(b.text&&b.text.trim());
    if(b.type==="img")return !!b.src;
    return b.items.length>0;
  });
}
function updateChecks(){
  const list=[];
  if(!ed.title.trim())list.push(["err","Titel fehlt"]);
  const real=cleanBlocks(ed.blocks);
  if(!real.length)list.push(["warn","Noch kein Inhalt"]);
  let low=0,noAlt=0;
  real.forEach(b=>{
    if(b.type==="img"){if(lowRes(b,b.size))low++;if(!b.alt.trim())noAlt++;}
    if(b.type==="gallery")b.items.forEach(it=>{if(lowRes(it,"gallery"))low++;});
  });
  if(low)list.push(["warn",`${low} Bild${low===1?"":"er"} mit niedriger Auflösung – kann unscharf wirken`]);
  if(noAlt)list.push(["info",`${noAlt} Bild${noAlt===1?"":"er"} ohne Alternativtext (Barrierefreiheit)`]);
  const c=ensureCal();
  if(c.on&&!c.d)list.push(["err","Termin-Datum für den Kalender fehlt"]);
  else if(c.on&&c.time&&c.end&&c.end<=c.time)list.push(["warn","Termin-Ende liegt nicht nach dem Beginn"]);
  if(c.on&&c.d)list.push(["info",`Erscheint nach dem Veröffentlichen auch im Kalender (${fmtDate(c.d)})`]);
  if(!list.some(x=>x[0]==="err"||x[0]==="warn"))list.push(["ok","Bereit zur Veröffentlichung"]);
  const sym={err:"✕",warn:"⚠",info:"i",ok:"✓"};
  $("edChecks").innerHTML=list.map(([k,t])=>`<li class="c-${k}"><span aria-hidden="true">${sym[k]}</span>${esc(t)}</li>`).join("");
  return list;
}

/* ---------- Vorschau ---------- */
function setMode(m){
  document.querySelectorAll("#edMode button").forEach(b=>b.classList.toggle("on",b.dataset.v===m));
  $("edEdit").hidden=m!=="edit";$("edPreview").hidden=m!=="preview";
  if(m==="preview"){
    $("pvArticle").innerHTML=articleHTML({...ed,example:false,status:"published",blocks:cleanBlocks(ed.blocks)});
    $("editor").scrollIntoView({block:"start"});
  }
}
$("edMode").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setMode(b.dataset.v);});
$("pvDevice").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  [...$("pvDevice").children].forEach(x=>x.classList.toggle("on",x===b));
  $("pvFrame").style.setProperty("--w",b.dataset.w==="100%"?"100%":b.dataset.w+"px");
});

/* ---------- Speichern, Laden, Liste ---------- */
function showConfirm(html){
  const c=$("pconfirm");c.innerHTML=html;c.classList.add("show");
  clearTimeout(showConfirm._t);showConfirm._t=setTimeout(()=>c.classList.remove("show"),12000);
}
function savePost(status){
  const list=updateChecks();
  if(list.some(x=>x[0]==="err")){
    setMode("edit");const e=list.find(x=>x[0]==="err")[1];toast(e==="Titel fehlt"?"Bitte zuerst einen Titel eingeben.":e+".");return;
  }
  const existing=ed.id&&POSTS.find(p=>p.id===ed.id);
  const data={
    type:ed.type,team:ed.team,date:ed.date||TODAY,title:ed.title.trim(),teaser:ed.teaser.trim(),
    blocks:clonePost(cleanBlocks(ed.blocks)),status,cal:clonePost(ensureCal())
  };
  let post;
  if(existing){Object.assign(existing,data);post=existing;}
  else{post=Object.assign({id:"p"+Date.now().toString(36),sc:"var(--red)",ic:"ball"},data);POSTS.push(post);}
  renderBerichte();renderPostList();syncPostEvent(post);
  const warns=list.filter(x=>x[0]==="warn").length;
  if(status==="published"){
    showConfirm(`✓ Veröffentlicht – erscheint sofort unter „Aktuelles“${post.cal&&post.cal.on?" und im Kalender":""}. <a href="#beitrag-${post.id}">Beitrag ansehen →</a>${warns?` (${warns} Hinweis${warns>1?"e":""} beachten)`:""}`);
    loadIntoEditor(newPost(),true);setMode("edit");
  }else{
    ed.id=post.id;ed.status="draft";ed.dirty=false;fillMeta();
    showConfirm("✓ Als Entwurf gespeichert – noch nicht öffentlich sichtbar");
  }
}
$("edPublish").addEventListener("click",()=>savePost("published"));
$("edDraft").addEventListener("click",()=>savePost("draft"));

function loadIntoEditor(p,force){
  if(!force&&ed&&ed.dirty&&!confirm("Ungespeicherte Änderungen verwerfen?"))return false;
  ed=clonePost(p);ed.dirty=false;
  if(!ed.blocks.length)ed.blocks.push({id:nid(),type:"p",html:""});
  ed.blocks.forEach(b=>{if(!b.id)b.id=nid();});
  fillMeta();renderBlocks();setMode("edit");
  $("pconfirm").classList.remove("show");
  return true;
}
$("edNew").addEventListener("click",()=>loadIntoEditor(newPost()));

function renderPostList(){
  const wrap=$("postList");
  const rows=POSTS.slice().sort((a,b)=>b.date.localeCompare(a.date));
  wrap.innerHTML=rows.map(p=>`<div class="pl-row" data-id="${p.id}">
    <div class="pl-main"><h4>${esc(p.title)}${p.example?' <span class="chip beispiel">Beispiel</span>':""}</h4><div class="muted">${esc(p.type)} · ${esc(p.team)} · ${fmtDate(p.date)}</div></div>
    <span class="chip ${p.status==="published"?"live":""}">${p.status==="published"?"Veröffentlicht":"Entwurf"}</span>
    <div class="pl-btns"><a class="btn small ghost" href="#beitrag-${p.id}">Ansehen</a><button type="button" class="btn small ghost" data-edit="${p.id}">Bearbeiten</button><button type="button" class="btn small ghost danger" data-del="${p.id}">Löschen</button></div>
  </div>`).join("")||'<div class="empty">Noch keine Beiträge.</div>';
}
$("postList").addEventListener("click",e=>{
  const ed_=e.target.closest("[data-edit]");
  if(ed_){const p=POSTS.find(x=>x.id===ed_.dataset.edit);if(p&&loadIntoEditor(p)){$("editor").scrollIntoView({behavior:"smooth",block:"start"});}return;}
  const del=e.target.closest("[data-del]");
  if(del){
    if(del.classList.contains("armed")){
      const i=POSTS.findIndex(x=>x.id===del.dataset.del);
      if(i>=0){syncPostEvent(POSTS[i],true);POSTS.splice(i,1);}
      if(ed.id===del.dataset.del)loadIntoEditor(newPost(),true);
      renderBerichte();renderPostList();toast("Beitrag gelöscht.");
    }else{
      del.classList.add("armed");del.textContent="Wirklich löschen?";
      setTimeout(()=>{if(del.isConnected){del.classList.remove("armed");del.textContent="Löschen";}},3200);
    }
  }
});

/* ---------- Init ---------- */
loadIntoEditor(newPost(),true);
renderPostList();
showView((location.hash||"#aktuelles").slice(1));
