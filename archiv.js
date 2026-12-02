/* =====================================================================
   ATV 1845 – Beitragsarchiv der alten Seite (www.atv1845.de)
   Holt alle Beiträge live über die WordPress-REST-API der alten Seite,
   wandelt den WPBakery-/Salient-Baukasten (vc_row, vc_gallery,
   image_with_animation …) in die Blöcke des Prototyps um und hängt sie
   an POSTS an. Liste/Filter kommen aus einem Index (im Browser
   zwischengespeichert), der volle Artikel wird erst beim Öffnen geladen.
   Später im WordPress-Theme entfällt das: die Beiträge liegen dann
   direkt in WordPress.
   ===================================================================== */
const ARCHIV_API="https://www.atv1845.de/wp-json/wp/v2/";
const ARCHIV_KEY="atv-archiv-v1";
const ARCHIV_MAX_AGE=12*3600*1000; // Index alle 12 Stunden neu holen

/* Kategorien der alten Seite → Mannschaft / Sportart */
const ARCHIV_TEAM={29:"1. Damen",49:"2. Damen",30:"Hockey Erwachsene",37:"mU16",24:"mU14",46:"mU12",32:"mU10",38:"mU18",
  172:"wU16",173:"wU14",44:"wU12",48:"wU10",45:"wU18",33:"U8",47:"Minis",41:"Elternhockey"};
const ARCHIV_SPORT={20:"tennis",31:"tennis",21:"lacrosse",132:"frisbee",23:"hockey",28:"hockey",30:"hockey"};
const ARCHIV_TEAM_ORDER=["1. Damen","2. Damen","Hockey Erwachsene","mU18","wU18","mU16","wU16","mU14","wU14","mU12","wU12","mU10","wU10","U8","Minis","Elternhockey"];

const arDec=s=>s.replace(/&#8220;|&#8221;|&#8243;|&#8222;|&#8217;/g,m=>m==="&#8217;"?"'":'"');
const arAttr=(s,k)=>{const m=arDec(s).match(new RegExp("\\b"+k+'="([^"]*)"'));return m?m[1]:null;};
const arEnt=s=>{const t=document.createElement("textarea");t.innerHTML=s;return t.value;};
const arText=h=>new DOMParser().parseFromString(h,"text/html").body.textContent.replace(/\s+/g," ").trim();

/* WPBakery-Inhalt → Blöcke {type:p|h|img|gallery|video|ngg} mit Media-IDs (mid/mids) */
function archivConvert(raw){
  const blocks=[];let html="";
  const flush=()=>{
    if(!html.trim()){html="";return;}
    const doc=new DOMParser().parseFromString("<div>"+html+"</div>","text/html").body.firstChild;
    let para="";
    const pushP=()=>{
      const h=para.replace(/^(\s|<br\s*\/?>|&nbsp;)+|(\s|<br\s*\/?>|&nbsp;)+$/g,"");para="";
      if(!h.replace(/<[^>]+>|&nbsp;/g,"").trim())return;
      // Absatz, der nur aus Fettdruck besteht → Zwischenüberschrift
      const only=h.match(/^<(strong|b)>([\s\S]*?)<\/\1>$/i);
      if(only&&!/<(strong|b)>/i.test(only[2])&&arText(only[2]).length<120){blocks.push({type:"h",text:arText(only[2])});return;}
      blocks.push({type:"p",html:h});
    };
    doc.childNodes.forEach(n=>{
      if(n.nodeType===1&&/^H[1-6]$/.test(n.tagName)){pushP();const t=n.textContent.trim();if(t)blocks.push({type:"h",text:t});return;}
      if(n.nodeType===1&&(n.tagName==="IMG"||n.querySelector("img"))){
        pushP();
        const imgs=n.tagName==="IMG"?[n]:[...n.querySelectorAll("img")];
        imgs.forEach(i=>{const id=(i.className.match(/wp-image-(\d+)/)||[])[1];blocks.push({type:"img",mid:id?+id:null,src:i.getAttribute("src")});});
        if(n.tagName!=="IMG"){const k=n.cloneNode(true);k.querySelectorAll("img").forEach(i=>i.remove());if(k.textContent.trim()){para=k.innerHTML;pushP();}}
        return;
      }
      if(n.nodeType===1&&n.tagName==="P"){pushP();para=n.innerHTML;pushP();return;}
      if(n.nodeType===1&&/^(UL|OL)$/.test(n.tagName)){pushP();para=[...n.querySelectorAll("li")].map(li=>"• "+li.innerHTML).join("<br>");pushP();return;}
      if(n.nodeType===1&&/^(BLOCKQUOTE|DIV|TABLE)$/.test(n.tagName)){pushP();para=n.innerHTML;pushP();return;}
      para+=n.nodeType===1?n.outerHTML:n.textContent.replace(/\n{2,}/g,"§§");
      if(para.includes("§§")){const parts=para.split("§§");parts.slice(0,-1).forEach(x=>{para=x;pushP();});para=parts[parts.length-1];}
    });
    pushP();html="";
  };
  const re=/\[(\/?)([a-z_]+)([^\]]*)\]/g;let last=0,m;
  while((m=re.exec(raw))){
    html+=raw.slice(last,m.index);last=re.lastIndex;
    const cl=m[1],t=m[2],a=m[3];
    if(cl){if(/^vc_(row|column)/.test(t))flush();continue;}
    if(t==="vc_gallery"){flush();const ids=(arAttr(a,"images")||"").split(",").map(Number).filter(Boolean);if(ids.length)blocks.push({type:"gallery",mids:ids});}
    else if(t==="image_with_animation"||t==="nectar_image_comparison"){flush();const id=+arAttr(a,"image_url");if(id)blocks.push({type:"img",mid:id});}
    else if(t==="nectar_cascading_images"){flush();const ids=[1,2,3,4].map(i=>+arAttr(a,"image_"+i+"_url")).filter(Boolean);
      if(ids.length>1)blocks.push({type:"gallery",mids:ids});else if(ids.length)blocks.push({type:"img",mid:ids[0]});}
    else if(t==="nectar_video_player_self_hosted"){flush();const u=arAttr(a,"video_mp4")||arAttr(a,"video_webm");if(u)blocks.push({type:"video",src:u});}
    else if(t==="vc_text_separator"){flush();const ti=arAttr(a,"title");if(ti)blocks.push({type:"h",text:arEnt(ti)});}
    else if(t==="ngg"){flush();blocks.push({type:"ngg"});}
    else if(/^(vc_|divider$|nectar_)/.test(t)){if(/^vc_(row|column)/.test(t))flush();}
    else html+=m[0]; // kein Shortcode, z. B. „[evtl. …]“ im Text
  }
  html+=raw.slice(last);flush();
  return blocks;
}

/* Media-IDs → Bilddaten (in Portionen zu 100) */
async function archivMedia(ids){
  const out={};ids=[...new Set(ids.filter(Boolean))];
  for(let i=0;i<ids.length;i+=100){
    const r=await fetch(ARCHIV_API+"media?per_page=100&include="+ids.slice(i,i+100).join(","));
    if(!r.ok)continue;
    (await r.json()).forEach(m=>{
      const s=(m.media_details&&m.media_details.sizes)||{};
      const big=s["2048x2048"]||s.large||s.full||{source_url:m.source_url,width:m.media_details&&m.media_details.width,height:m.media_details&&m.media_details.height};
      const th=s["portfolio-thumb"]||s.medium_large||s.large||s.medium||big;
      out[m.id]={src:big.source_url||m.source_url,w:big.width||"",h:big.height||"",thumb:th.source_url||m.source_url,alt:m.alt_text||""};
    });
  }
  return out;
}

function archivIndexEntry(p,blocks,media){
  const teams=[...new Set(p.categories.filter(c=>ARCHIV_TEAM[c]).map(c=>ARCHIV_TEAM[c]))]
    .sort((a,b)=>ARCHIV_TEAM_ORDER.indexOf(a)-ARCHIV_TEAM_ORDER.indexOf(b));
  let sport=teams.length?"hockey":(p.categories.map(c=>ARCHIV_SPORT[c]).find(Boolean)||"");
  if(!sport){
    const t=(p.title.rendered+" "+((blocks.find(x=>x.type==="p")||{}).html||"")).toLowerCase();
    sport=/volleyball/.test(t)?"volleyball":/padel/.test(t)?"padel":/lacrosse/.test(t)?"lacrosse":/tennis/.test(t)?"tennis":/hockey/.test(t)?"hockey":"verein";
  }
  const team=teams[0]||(sport==="verein"?"Verein":SPORT_META[sport]?SPORT_META[sport].n:"Verein");
  let teaser=arText(blocks.filter(x=>x.type==="p").map(x=>x.html).join(" "));
  if(teaser.length>160)teaser=teaser.slice(0,160).replace(/\s+\S*$/,"")+" …";
  const firstImg=blocks.find(b=>b.type==="img"&&b.mid)||blocks.find(b=>b.type==="gallery");
  const fm=media[p.featured_media]||(firstImg&&media[firstImg.mid||firstImg.mids[0]]);
  return {w:p.id,d:p.date.slice(0,10),t:arEnt(p.title.rendered),tm:team,ts:teams.length>1?teams:undefined,s:sport,x:teaser,i:fm?fm.thumb:"",fm:p.featured_media||0,l:p.link};
}

/* Kompletter Index: alle Seiten der REST-API */
async function archivBuildIndex(onProgress){
  const raw=[];let pages=1;
  for(let pg=1;pg<=pages;pg++){
    const r=await fetch(ARCHIV_API+"posts?per_page=100&page="+pg);
    if(!r.ok)throw new Error("HTTP "+r.status);
    pages=+(r.headers.get("X-WP-TotalPages")||pages);
    raw.push(...await r.json());
    onProgress&&onProgress(raw.length);
  }
  const conv=raw.map(p=>archivConvert(p.content.rendered));
  const need=raw.map((p,i)=>{if(p.featured_media)return p.featured_media;const f=conv[i].find(b=>b.type==="img"&&b.mid)||conv[i].find(b=>b.type==="gallery");return f?(f.mid||f.mids[0]):0;});
  const media=await archivMedia(need);
  return raw.map((p,i)=>archivIndexEntry(p,conv[i],media));
}

function archivToPost(o){
  return {id:"wp"+o.w,wp:o.w,archiv:true,status:"published",type:o.tm==="Verein"?"Vereinsnachricht":"Bericht",
    team:o.ts?o.ts.join(" · "):o.tm,teams:o.ts||[o.tm],sport:o.s,date:o.d,title:o.t,teaser:"",excerpt:o.x,thumb:o.i,link:o.l,fm:o.fm,
    sc:o.s==="verein"?"var(--ink)":`var(--sport-${o.s==="volleyball"?"volley":o.s})`,ic:"ball",blocks:[]};
}

function archivApply(idx){
  for(let i=POSTS.length-1;i>=0;i--)if(POSTS[i].example||POSTS[i].archiv)POSTS.splice(i,1); // Beispielbeiträge raus
  idx.forEach(o=>POSTS.push(archivToPost(o)));
  renderBerichte();
  if(typeof renderPostList==="function")renderPostList();
  const h=(location.hash||"#aktuelles").slice(1);
  if(h.startsWith("meldungen")||h.startsWith("seite/")||h.startsWith("beitrag-wp"))showView(h);
}

async function archivInit(){
  let cache=null;
  try{cache=JSON.parse(localStorage.getItem(ARCHIV_KEY)||"null");}catch(e){}
  if(cache&&cache.idx)archivApply(cache.idx);
  if(cache&&Date.now()-cache.ts<ARCHIV_MAX_AGE)return;
  const bar=document.getElementById("nwLoad");if(bar&&!cache)bar.hidden=false;
  try{
    const idx=await archivBuildIndex(n=>{if(bar)bar.textContent=`Meldungen werden von atv1845.de geladen … ${n}`;});
    try{localStorage.setItem(ARCHIV_KEY,JSON.stringify({ts:Date.now(),idx}));}catch(e){}
    archivApply(idx);
    if(bar)bar.hidden=true;
  }catch(e){
    if(bar){bar.hidden=false;bar.textContent="Die Meldungen der alten Seite konnten nicht geladen werden (keine Internetverbindung?).";}
    console.warn("Archiv:",e);
  }
}

/* Voller Artikel: beim ersten Öffnen laden und umwandeln */
const archivLoading={};
async function archivLoadPost(p){
  if(archivLoading[p.id])return archivLoading[p.id];
  return archivLoading[p.id]=(async()=>{
    const r=await fetch(ARCHIV_API+"posts/"+p.wp);
    if(!r.ok)throw new Error("HTTP "+r.status);
    const raw=await r.json();
    const conv=archivConvert(raw.content.rendered);
    const ids=[p.fm];conv.forEach(b=>{if(b.mid)ids.push(b.mid);if(b.mids)ids.push(...b.mids);});
    const media=await archivMedia(ids);
    const blocks=[];let n=0;const nid=()=>"a"+(++n);
    const used=new Set(ids.slice(1));
    if(p.fm&&media[p.fm]&&!used.has(p.fm))blocks.push({id:nid(),type:"img",size:"full",...media[p.fm],caption:""});
    conv.forEach(b=>{
      if(b.type==="p")blocks.push({id:nid(),type:"p",html:b.html});
      else if(b.type==="h")blocks.push({id:nid(),type:"h",text:b.text});
      else if(b.type==="img"){const m=media[b.mid]||(b.src?{src:b.src,w:"",h:"",alt:""}:null);if(m)blocks.push({id:nid(),type:"img",size:"medium",...m,caption:""});}
      else if(b.type==="gallery"){const items=b.mids.map(id=>media[id]).filter(Boolean);if(items.length)blocks.push({id:nid(),type:"gallery",items,caption:""});}
      else if(b.type==="video")blocks.push({id:nid(),type:"video",src:b.src});
      else if(b.type==="ngg")blocks.push({id:nid(),type:"p",html:`Zu diesem Beitrag gibt es eine Bildergalerie auf der alten Seite: <a href="${esc(p.link)}">${esc(p.link)}</a>`});
    });
    blocks.push({id:nid(),type:"p",html:`<i>Ursprünglich veröffentlicht auf <a href="${esc(p.link)}">atv1845.de</a></i>`});
    p.blocks=blocks;p.loaded=true;
  })();
}

/* Artikelansicht: Archivbeiträge nachladen */
const _renderArticleView=renderArticleView;
renderArticleView=function(id){
  const p=POSTS.find(x=>x.id===id);
  if(p&&p.archiv&&!p.loaded){
    currentArticleId=id;
    $("articleHost").innerHTML=articleHTML(p)+`<p class="muted art-loading">Beitrag wird geladen …</p>`;
    $("artEdit").hidden=!adminOn();
    archivLoadPost(p).then(()=>{if(currentArticleId===id)_renderArticleView(id);})
      .catch(()=>{if(currentArticleId===id)$("articleHost").querySelector(".art-loading").textContent="Der Beitrag konnte nicht geladen werden.";});
    return true;
  }
  return _renderArticleView(id);
};

archivInit();
