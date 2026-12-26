const $ = (id) => document.getElementById(id);
const audio = $("audio");
let tracks = [];
let currentIndex = -1;
let liked = new Set();
let repeat = false;
let shuffle = false;
let toastTimer;

const palettes = [
  ["#624b91","#d77b9e"],["#1e6474","#5bb9a9"],["#9a593c","#e8a15e"],
  ["#443d80","#a88bea"],["#8b4263","#e78cae"],["#315b79","#78a9cb"]
];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function notify(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function time(sec){if(!Number.isFinite(sec))return "0:00";return `${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,"0")}`}
function colorFor(i){return palettes[i%palettes.length]}
function setView(view){
  ["home","search","library","liked"].forEach(v=>$(v+"View").classList.toggle("hidden",v!==view));
  document.querySelectorAll(".nav-link[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  if(view==="library")renderLibrary();if(view==="liked")renderLiked();
  if(view==="search")$("bigSearch").focus();
}
function addFiles(files){
  const valid=[...files].filter(f=>f.type.startsWith("audio/"));
  if(!valid.length){notify("Please choose audio files.");return}
  valid.forEach(file=>{
    const url=URL.createObjectURL(file);
    const title=file.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ");
    tracks.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),title,artist:"Your device",url,file,liked:false});
  });
  renderAll();notify(`${valid.length} song${valid.length===1?"":"s"} added to this session`);
  if(currentIndex<0)playTrack(0);
}
function renderRows(target,items){
  if(!items.length){target.innerHTML='<div class="empty-state compact"><strong>Nothing here yet</strong><p>Add audio files from your device to start listening.</p></div>';return}
  target.innerHTML=items.map((t)=>{const idx=tracks.indexOf(t),p=colorFor(Math.max(0,idx));return `<div class="track-row"><div class="track-cover" style="background:linear-gradient(135deg,${p[0]},${p[1]})">♫</div><div class="track-info"><strong>${esc(t.title)}</strong><small>${esc(t.artist)}</small></div><div class="track-duration">${t.duration||"—"}</div><div class="track-actions"><button data-play="${idx}" title="Play">▶</button><button data-like="${idx}" class="${t.liked?"liked":""}" title="Like">${t.liked?"♥":"♡"}</button></div></div>`}).join("");
}
function renderAll(){
  renderRows($("recentTracks"),tracks.slice(0,5));renderLibrary();renderLiked();
  $("libraryCount").textContent=`${tracks.length} song${tracks.length===1?"":"s"}`;
}
function renderLibrary(){renderRows($("libraryTracks"),tracks)}
function renderLiked(){renderRows($("likedTracks"),tracks.filter(t=>t.liked))}
function playTrack(index){
  if(!tracks.length){$("fileInput").click();return}
  currentIndex=(index+tracks.length)%tracks.length;
  const t=tracks[currentIndex];audio.src=t.url;audio.play().then(()=>{$("playBtn").textContent="Ⅱ"}).catch(()=>{$("playBtn").textContent="▶";notify("Press play to start this song")});
  $("nowTitle").textContent=t.title;$("nowArtist").textContent=t.artist;$("playingArt").style.background=`linear-gradient(135deg,${colorFor(currentIndex).join(",")})`;
  $("nowLike").textContent=t.liked?"♥":"♡";$("nowLike").classList.toggle("liked",t.liked);
  document.title=`${t.title} — zhvspace`;
}
function togglePlay(){if(currentIndex<0){playTrack(0);return}if(audio.paused){audio.play();$("playBtn").textContent="Ⅱ"}else{audio.pause();$("playBtn").textContent="▶"}}
function toggleLike(index=currentIndex){
  if(index<0||!tracks[index])return;tracks[index].liked=!tracks[index].liked;
  if(index===currentIndex){$("nowLike").textContent=tracks[index].liked?"♥":"♡";$("nowLike").classList.toggle("liked",tracks[index].liked)}
  renderAll();
}
function search(query){
  const q=query.trim().toLowerCase();const found=q?tracks.filter(t=>(t.title+" "+t.artist).toLowerCase().includes(q)):tracks;
  renderRows($("searchResults"),found);
}
$("fileInput").addEventListener("change",e=>{addFiles(e.target.files);e.target.value=""});
["emptyAdd","libraryAdd","heroPlay"].forEach(id=>$(id).addEventListener("click",()=>id==="heroPlay"&&tracks.length?togglePlay():$("fileInput").click()));
$("playBtn").addEventListener("click",togglePlay);
$("prevBtn").addEventListener("click",()=>{if(audio.currentTime>3)audio.currentTime=0;else playTrack(currentIndex-1)});
$("nextBtn").addEventListener("click",()=>playTrack(shuffle?Math.floor(Math.random()*tracks.length):currentIndex+1));
$("nowLike").addEventListener("click",()=>toggleLike());
$("shuffleBtn").addEventListener("click",()=>{shuffle=!shuffle;$("shuffleBtn").classList.toggle("active",shuffle);notify(shuffle?"Shuffle on":"Shuffle off")});
$("repeatBtn").addEventListener("click",()=>{repeat=!repeat;$("repeatBtn").classList.toggle("active",repeat);notify(repeat?"Repeat on":"Repeat off")});
$("volume").addEventListener("input",e=>audio.volume=Number(e.target.value));
$("progress").addEventListener("input",e=>{if(audio.duration)audio.currentTime=(Number(e.target.value)/100)*audio.duration});
audio.addEventListener("timeupdate",()=>{if(audio.duration){$("progress").value=audio.currentTime/audio.duration*100;$("currentTime").textContent=time(audio.currentTime);$("duration").textContent=time(audio.duration)}});
audio.addEventListener("loadedmetadata",()=>{if(currentIndex>=0){tracks[currentIndex].duration=time(audio.duration);renderAll()}});
audio.addEventListener("ended",()=>{if(repeat){audio.currentTime=0;audio.play()}else playTrack(shuffle?Math.floor(Math.random()*tracks.length):currentIndex+1)});
document.addEventListener("click",e=>{
  const play=e.target.closest("[data-play]");if(play)playTrack(Number(play.dataset.play));
  const like=e.target.closest("[data-like]");if(like)toggleLike(Number(like.dataset.like));
  const nav=e.target.closest("[data-view]");if(nav)setView(nav.dataset.view);
  const mood=e.target.closest("[data-mood]");if(mood){setView("search");$("bigSearch").value="";search("");notify(`${mood.dataset.mood} mood — add matching songs to your library`)}
});
$("searchInput").addEventListener("input",e=>{setView("search");$("bigSearch").value=e.target.value;search(e.target.value)});
$("bigSearch").addEventListener("input",e=>{$("searchInput").value=e.target.value;search(e.target.value)});
$("newPlaylist").addEventListener("click",()=>notify("Playlist folders are coming soon — use Liked songs for now."));
$("goBack").addEventListener("click",()=>setView("home"));$("goForward").addEventListener("click",()=>setView("library"));
$("todayLabel").textContent=new Date().toLocaleDateString(undefined,{month:"short",day:"numeric"}).toUpperCase();
audio.volume=.8;renderAll();