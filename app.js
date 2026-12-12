const apps = [
  ["Instagram","Ijtimoiy tarmoqlar","https://www.instagram.com/","#d94b91","IG"],
  ["Facebook","Ijtimoiy tarmoqlar","https://www.facebook.com/","#1877f2","f"],
  ["TikTok","Ijtimoiy tarmoqlar","https://www.tiktok.com/","#111111","♪"],
  ["Telegram","Ijtimoiy tarmoqlar","https://web.telegram.org/","#229ed9","➤"],
  ["WhatsApp","Ijtimoiy tarmoqlar","https://web.whatsapp.com/","#25d366","☎"],
  ["X","Ijtimoiy tarmoqlar","https://x.com/","#171717","𝕏"],
  ["Pinterest","Ijtimoiy tarmoqlar","https://www.pinterest.com/","#bd081c","P"],
  ["Snapchat","Ijtimoiy tarmoqlar","https://www.snapchat.com/","#ffeb00","👻"],
  ["Reddit","Ijtimoiy tarmoqlar","https://www.reddit.com/","#ff4500","r"],
  ["LinkedIn","Ijtimoiy tarmoqlar","https://www.linkedin.com/","#0a66c2","in"],
  ["Discord","Ijtimoiy tarmoqlar","https://discord.com/app","#5865f2","◉"],
  ["Threads","Ijtimoiy tarmoqlar","https://www.threads.net/","#252525","@"],
  ["YouTube","Ko‘ngilochar","https://www.youtube.com/","#ff0033","▶"],
  ["Netflix","Ko‘ngilochar","https://www.netflix.com/","#e50914","N"],
  ["Spotify","Ko‘ngilochar","https://open.spotify.com/","#1ed760","♫"],
  ["Twitch","Ko‘ngilochar","https://www.twitch.tv/","#9146ff","▣"],
  ["Prime Video","Ko‘ngilochar","https://www.primevideo.com/","#159bd7","▶"],
  ["Disney+","Ko‘ngilochar","https://www.disneyplus.com/","#123c91","D+"],
  ["SoundCloud","Ko‘ngilochar","https://soundcloud.com/","#ff5500","☁"],
  ["Vimeo","Ko‘ngilochar","https://vimeo.com/","#1ab7ea","v"],
  ["Google","Ish va unumdorlik","https://www.google.com/","#4285f4","G"],
  ["Gmail","Ish va unumdorlik","https://mail.google.com/","#ea4335","M"],
  ["Google Drive","Ish va unumdorlik","https://drive.google.com/","#0f9d58","△"],
  ["Google Docs","Ish va unumdorlik","https://docs.google.com/","#4285f4","D"],
  ["Google Sheets","Ish va unumdorlik","https://sheets.google.com/","#0f9d58","▦"],
  ["Google Calendar","Ish va unumdorlik","https://calendar.google.com/","#4285f4","31"],
  ["Notion","Ish va unumdorlik","https://www.notion.so/","#222222","N"],
  ["Trello","Ish va unumdorlik","https://trello.com/","#0079bf","▤"],
  ["Slack","Ish va unumdorlik","https://slack.com/","#611f69","#"],
  ["Zoom","Ish va unumdorlik","https://zoom.us/","#2d8cff","▣"],
  ["Microsoft 365","Ish va unumdorlik","https://www.microsoft365.com/","#d83b01","▦"],
  ["ChatGPT","Ish va unumdorlik","https://chatgpt.com/","#10a37f","✳"],
  ["Claude","Ish va unumdorlik","https://claude.ai/","#d97757","✳"],
  ["Canva","Dizayn va ijod","https://www.canva.com/","#00c4cc","C"],
  ["Figma","Dizayn va ijod","https://www.figma.com/","#a259ff","◈"],
  ["Adobe Express","Dizayn va ijod","https://www.adobe.com/express/","#eb1000","Ae"],
  ["Behance","Dizayn va ijod","https://www.behance.net/","#1769ff","Bē"],
  ["Dribbble","Dizayn va ijod","https://dribbble.com/","#ea4c89","◉"],
  ["Pinterest Create","Dizayn va ijod","https://www.pinterest.com/","#bd081c","✎"],
  ["Remove.bg","Dizayn va ijod","https://www.remove.bg/","#4b74ff","✂"],
  ["Photopea","Dizayn va ijod","https://www.photopea.com/","#18a8c9","P"],
  ["Amazon","Xarid va xizmatlar","https://www.amazon.com/","#ff9900","a"],
  ["AliExpress","Xarid va xizmatlar","https://www.aliexpress.com/","#e43225","A"],
  ["eBay","Xarid va xizmatlar","https://www.ebay.com/","#3665f3","e"],
  ["Temu","Xarid va xizmatlar","https://www.temu.com/","#fb6e22","T"],
  ["Booking.com","Xarid va xizmatlar","https://www.booking.com/","#003b95","B"],
  ["Airbnb","Xarid va xizmatlar","https://www.airbnb.com/","#ff5a5f","A"],
  ["Uber","Xarid va xizmatlar","https://www.uber.com/","#111111","U"],
  ["Yandex","Boshqa","https://yandex.com/","#fc3f1d","Я"],
  ["Maps","Boshqa","https://maps.google.com/","#34a853","⌖"],
  ["Duolingo","Boshqa","https://www.duolingo.com/","#58cc02","D"],
  ["Khan Academy","Boshqa","https://www.khanacademy.org/","#14bf96","K"],
  ["Coursera","Boshqa","https://www.coursera.org/","#0056d2","C"],
  ["GitHub","Boshqa","https://github.com/","#24292f","⌘"],
  ["Stack Overflow","Boshqa","https://stackoverflow.com/","#f48024","S"],
  ["CodePen","Boshqa","https://codepen.io/","#111111","C"],
  ["Speedtest","Boshqa","https://www.speedtest.net/","#141526","↗"],
  ["Weather","Boshqa","https://weather.com/","#4c9be8","☀"],
  ["Translate","Boshqa","https://translate.google.com/","#4285f4","文"],
  ["Dropbox","Ish va unumdorlik","https://www.dropbox.com/","#0061ff","◇"],
  ["Microsoft Teams","Ish va unumdorlik","https://teams.microsoft.com/","#6264a7","T"]
].map((a,i)=>({id:i,name:a[0],category:a[1],url:a[2],color:a[3],letter:a[4]}));

const grid=document.getElementById("appGrid");
const search=document.getElementById("searchInput");
const count=document.getElementById("resultCount");
const empty=document.getElementById("emptyState");
const toast=document.getElementById("toast");
let activeCategory="Barchasi", favorites=JSON.parse(localStorage.getItem("appgalaxy-favorites")||"[]"), toastTimer, favoritesOnly=false;

function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2300)}
function render(){
  const term=search.value.trim().toLowerCase();
  let list=apps.filter(app=>(activeCategory==="Barchasi"||app.category===activeCategory)&&app.name.toLowerCase().includes(term)&&(!favoritesOnly||favorites.includes(app.id)));
  if(document.getElementById("sortSelect").value==="az")list.sort((a,b)=>a.name.localeCompare(b.name));
  count.textContent=list.length;
  grid.innerHTML="";
  empty.hidden=list.length!==0;
  list.forEach((app,index)=>{
    const card=document.createElement("article");card.className="app-card";card.style.animationDelay=`${Math.min(index,18)*.018}s`;
    card.setAttribute("tabindex","0");card.setAttribute("role","link");card.setAttribute("aria-label",`${app.name} ilovasini ochish`);
    const icon=document.createElement("div");icon.className="app-icon";icon.style.background=`linear-gradient(140deg,${app.color},${app.color}bb)`;
    const fallback=document.createElement("span");fallback.className="fallback";fallback.textContent=app.letter;icon.appendChild(fallback);
    const img=document.createElement("img");img.alt="";img.loading="lazy";img.src=`https://www.google.com/s2/favicons?domain=${new URL(app.url).hostname}&sz=64`;img.onerror=()=>img.remove();icon.appendChild(img);
    const fav=document.createElement("button");fav.className="favorite"+(favorites.includes(app.id)?" selected":"");fav.type="button";fav.title="Sevimlilarga qo‘shish";fav.setAttribute("aria-label","Sevimlilarga qo‘shish");fav.textContent=favorites.includes(app.id)?"★":"☆";
    fav.addEventListener("click",e=>{e.stopPropagation();favorites=favorites.includes(app.id)?favorites.filter(id=>id!==app.id):[...favorites,app.id];localStorage.setItem("appgalaxy-favorites",JSON.stringify(favorites));fav.classList.toggle("selected",favorites.includes(app.id));fav.textContent=favorites.includes(app.id)?"★":"☆";showToast(favorites.includes(app.id)?"Sevimlilarga qo‘shildi":"Sevimlilardan olib tashlandi");if(favoritesOnly)render()});
    const name=document.createElement("div");name.className="app-name";name.textContent=app.name;
    const category=document.createElement("div");category.className="app-category";category.textContent=app.category;
    const hint=document.createElement("div");hint.className="app-open-hint";hint.textContent="OCHISH ↗";
    card.append(icon,fav,name,category,hint);
    const open=()=>window.open(app.url,"_blank","noopener,noreferrer");
    card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
    grid.appendChild(card);
  });
}
document.getElementById("categoryRow").addEventListener("click",e=>{const btn=e.target.closest("button[data-category]");if(!btn)return;activeCategory=btn.dataset.category;favoritesOnly=false;document.getElementById("favoritesToggle").classList.remove("active");document.getElementById("favoritesToggle").textContent="★ Sevimlilarni ko‘rish";document.getElementById("gridHeading").textContent="Barcha ilovalar";document.querySelectorAll(".category-chip").forEach(b=>b.classList.toggle("active",b===btn));render()});
document.getElementById("favoritesToggle").addEventListener("click",()=>{favoritesOnly=!favoritesOnly;document.getElementById("favoritesToggle").classList.toggle("active",favoritesOnly);document.getElementById("favoritesToggle").textContent=favoritesOnly?"← Barcha ilovalar":"★ Sevimlilarni ko‘rish";document.getElementById("gridHeading").textContent=favoritesOnly?"Sevimli ilovalar":"Barcha ilovalar";render()});
search.addEventListener("input",render);document.getElementById("sortSelect").addEventListener("change",render);
document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("appgalaxy-theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("appgalaxy-theme")==="light")document.body.classList.add("light");
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".top-links").classList.toggle("open"));
document.querySelectorAll(".top-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".top-links").classList.remove("open")));
document.getElementById("profileBtn").addEventListener("click",()=>showToast("AppGalaxy mehmon rejimida ishlamoqda"));
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});

const reviewForm=document.getElementById("reviewForm");
const reviewGrid=document.getElementById("reviewGrid");
function loadReviews(){
  let saved=[];try{saved=JSON.parse(localStorage.getItem("appgalaxy-reviews")||"[]")}catch(_){saved=[]}
  saved.forEach(item=>{
    const card=document.createElement("article");card.className="review-card user-review";
    const stars=document.createElement("div");stars.className="review-stars";stars.textContent="★".repeat(item.rating)+"☆".repeat(5-item.rating);
    const quote=document.createElement("p");quote.textContent="“"+item.message+"”";
    const author=document.createElement("div");author.className="review-author";
    const avatar=document.createElement("span");avatar.textContent=item.name.trim().slice(0,2).toUpperCase();
    const meta=document.createElement("div");const name=document.createElement("strong");name.textContent=item.name;const note=document.createElement("small");note.textContent="Sizning fikringiz";
    meta.append(name,note);author.append(avatar,meta);card.append(stars,quote,author);reviewGrid.append(card);
  });
  document.getElementById("reviewCount").textContent=(3+saved.length)+" ta fikr";
}
reviewForm.addEventListener("submit",e=>{
  e.preventDefault();
  const item={name:document.getElementById("reviewName").value.trim(),rating:Number(document.getElementById("reviewRating").value),message:document.getElementById("reviewMessage").value.trim()};
  if(!item.name||!item.message)return;
  let saved=[];try{saved=JSON.parse(localStorage.getItem("appgalaxy-reviews")||"[]")}catch(_){}
  saved.unshift(item);localStorage.setItem("appgalaxy-reviews",JSON.stringify(saved));
  const card=document.createElement("article");card.className="review-card user-review";
  const stars=document.createElement("div");stars.className="review-stars";stars.textContent="★".repeat(item.rating)+"☆".repeat(5-item.rating);
  const quote=document.createElement("p");quote.textContent="“"+item.message+"”";
  const author=document.createElement("div");author.className="review-author";const avatar=document.createElement("span");avatar.textContent=item.name.slice(0,2).toUpperCase();
  const meta=document.createElement("div");const name=document.createElement("strong");name.textContent=item.name;const note=document.createElement("small");note.textContent="Sizning fikringiz";meta.append(name,note);author.append(avatar,meta);card.append(stars,quote,author);reviewGrid.prepend(card);
  document.getElementById("reviewCount").textContent=(3+saved.length)+" ta fikr";reviewForm.reset();showToast("Fikringiz ushbu qurilmada saqlandi");
});
loadReviews();

render();
