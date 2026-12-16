/* Bilder und Videos im Ordner /assets werden automatisch gefunden. */
const OWNER="buhntech-dev", REPO="Gemeind-Eigeltingen";
let leaks=[], activeFilter="all";
const grid=document.getElementById("leakGrid"), search=document.getElementById("searchInput");
const IMAGE=/\.(png|jpe?g|gif|webp|avif|svg)$/i, VIDEO=/\.(mp4|webm|mov|m4v|ogv)$/i;
const titleFromName=name=>decodeURIComponent(name.replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\b\w/g,c=>c.toUpperCase()));
async function loadLeaks(){
  const collected=[];
  try{
    const response=await fetch("https://api.github.com/repos/"+OWNER+"/"+REPO+"/contents/assets",{headers:{"Accept":"application/vnd.github+json"},cache:"no-store"});
    if(response.ok){
      const files=await response.json();
      files.filter(f=>f.type==="file"&&(IMAGE.test(f.name)||VIDEO.test(f.name))).forEach(f=>collected.push({title:titleFromName(f.name),description:"Datei aus dem Assets-Ordner",date:"GITHUB ASSETS",type:VIDEO.test(f.name)?"video":"image",media:f.download_url,name:f.name}));
    }
  }catch(e){console.warn("Assets konnten nicht geladen werden",e);}
  try{
    const response=await fetch("data/leaks.json",{cache:"no-store"});
    if(response.ok){const entries=await response.json();if(Array.isArray(entries))collected.push(...entries);}
  }catch(e){console.info("Keine zusätzlichen News-Einträge gefunden.");}
  leaks=collected.sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  renderLeaks();
}
function safeText(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderLeaks(){
  const term=search.value.trim().toLowerCase();
  const shown=leaks.filter(item=>(activeFilter==="all"||item.type===activeFilter)&&[item.title,item.description,item.date].join(" ").toLowerCase().includes(term));
  document.getElementById("leakCount").textContent=leaks.length;
  document.getElementById("resultCount").textContent=shown.length+" EINTRÄGE";
  if(!shown.length){grid.innerHTML='<div class="empty-state"><span class="empty-icon">✦</span><h3>'+(leaks.length?"Keine passenden Einträge":"Noch keine Dateien hochgeladen")+'</h3><p>'+(leaks.length?"Versuche einen anderen Suchbegriff oder Filter.":"Lade Bilder oder Videos in den Ordner assets im GitHub-Repository hoch. Sie erscheinen hier automatisch.")+'</p></div>';return;}
  grid.innerHTML=shown.map((item,index)=>{
    const label=item.type==="video"?"VIDEO":item.type==="news"?"NEWS":"BILD";
    const media=item.media?(item.type==="video"?'<video src="'+safeText(item.media)+'" muted playsinline preload="metadata"></video>':'<img src="'+safeText(item.media)+'" alt="'+safeText(item.title)+'" loading="lazy">'):'<span class="media-placeholder">EIGELTINGEN</span>';
    return '<article class="leak-card" data-index="'+index+'" tabindex="0" role="button"><div class="card-media">'+media+'<span class="type-tag">'+label+'</span></div><div class="card-body"><div class="card-date">'+safeText(item.date||"NEUIGKEIT")+'</div><h3>'+safeText(item.title)+'</h3><p>'+safeText(item.description||"")+'</p><span class="card-open">ANSEHEN ↗</span></div></article>';
  }).join("");
  grid.querySelectorAll(".leak-card").forEach((card,index)=>{const open=()=>openLeak(shown[index]);card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});});
}
function openLeak(item){
 const target=document.getElementById("lightboxContent");
 target.innerHTML=item.media?(item.type==="video"?'<video src="'+safeText(item.media)+'" controls autoplay playsinline></video>':'<img src="'+safeText(item.media)+'" alt="'+safeText(item.title)+'">'):'<div class="empty-state"><h3>'+safeText(item.title)+'</h3><p>'+safeText(item.description||"")+'</p></div>';
 const box=document.getElementById("lightbox");box.classList.add("open");box.setAttribute("aria-hidden","false");
}
function closeLightbox(){const box=document.getElementById("lightbox");box.classList.remove("open");box.setAttribute("aria-hidden","true");document.getElementById("lightboxContent").innerHTML="";}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));button.classList.add("active");activeFilter=button.dataset.filter;renderLeaks();}));
search.addEventListener("input",renderLeaks);
document.getElementById("lightboxClose").addEventListener("click",closeLightbox);
document.getElementById("lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("open"));
loadLeaks();
