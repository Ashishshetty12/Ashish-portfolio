// =======================
// RHYTHMHUB MUSIC PLAYER
// =======================

// Songs List

const songs = [

{
title:"Kesariya",
artist:"Arijit Singh",
image:"images/arijit.jpg",
file:"music/kesariya.mp3",
moods:["Happy","Romantic","Relax"]
},

{
title:"Tum Hi Ho",
artist:"Arijit Singh",
image:"images/arijit.jpg",
file:"music/tumhiho.mp3",
moods:["Sad","Romantic","Relax"]
},

{
title:"Agar Tum Saath Ho",
artist:"Arijit Singh",
image:"images/arijit.jpg",
file:"music/agartumsaathho.mp3",
moods:["Sad","Romantic","Relax"]
},

{
title:"Zara Sa",
artist:"KK",
image:"images/kk.jpg",
file:"music/zarasa.mp3",
moods:["Happy","Workout","Romantic"]
},

{
title:"Tu Hi Meri Shab Hai",
artist:"KK",
image:"images/kk.jpg",
file:"music/tuhi.mp3",
moods:["Happy","Workout"]
},

{
title:"Khuda Jaane",
artist:"KK",
image:"images/kk.jpg",
file:"music/khudajaane.mp3",
moods:["Happy","Workout"]
},

{
title:"Jeena Jeena",
artist:"Atif Aslam",
image:"images/atif.jpg",
file:"music/jeenajeena.mp3",
moods:["Happy","Workout"]
},

{
title:"Tera Hone Laga Hoon",
artist:"Atif Aslam",
image:"images/atif.jpg",
file:"music/terahone.mp3",
moods:["Romantic","Happy"]
},

{
title:"Pehli Nazar Mein",
artist:"Atif Aslam",
image:"images/atif.jpg",
file:"music/pehlinazar.mp3",
moods:["Romantic","Happy"]
},

{
title:"Lut Gaye",
artist:"Jubin Nautiyal",
image:"images/jubin.jpg",
file:"music/lutgaye.mp3",
moods:["Romantic","Sad","Rain"]
},

{
title:"Raataan Lambiyan",
artist:"Jubin Nautiyal",
image:"images/jubin.jpg",
file:"music/raataanlambiyan.mp3",
moods:["Romantic","Rain","Relax"]
},

{
title:"Tum Hi Aana",
artist:"Jubin Nautiyal",
image:"images/jubin.jpg",
file:"music/tumhiaana.mp3",
moods:["Romantic","Sad","Rain"]
}

];

const lyricsData = {
    "Kesariya":[
        {time:0, text:"Kesariya tera ishq hai piya"},
        {time:7, text:"Rang jaaun jo main haath lagaaun"},
        {time:13, text:"Din beete saara teri fikr mein"},
        {time:20, text:"Reh loon main"}
    ],
    "Zara Sa":[
        {time:0, text:"Zara sa khwaab sa hai"},
        {time:6, text:"Zara sa pyaar sa hai"},
        {time:12, text:"Zara sa nasha sa hai"},
        {time:18, text:"Zara sa"}
    ],
    "Tum Hi Ho":[
        {time:0, text:"Hum tere bin ab reh nahi sakte"},
        {time:7, text:"Tere bina kya wajood mera"},
        {time:13, text:"Tujh se juda gar ho jaayenge"},
        {time:20, text:"Toh khud se hi ho jaayenge judaa"}
    ],
    "Lut Gaye":[
        {time:0, text:"Dil tu mera kho gaya"},
        {time:7, text:"Kis mod pe le aaya"},
        {time:13, text:"Kyun haq se daha jaa raha"},
        {time:20, text:"Tu hai toh har gham bhi hai jaisa khushi"}
    ]
};

// =======================
// PLAYER ELEMENTS
// =======================

const audio = document.getElementById("audioPlayer");

const progressBar = document.getElementById("progressBar");

const volume = document.getElementById("volume");

let currentSong = 0;

function buildPlayerEqualizer(){

const titleEl = document.getElementById("playerTitle");
const artistEl = document.getElementById("playerArtist");

if(!titleEl || !artistEl) return;

if(document.querySelector(".player-track-meta")) return;

const infoContainer = titleEl.parentElement;

if(!infoContainer) return;

const meta = document.createElement("div");
meta.className = "player-track-meta";

const text = document.createElement("div");
text.className = "player-track-text";
text.appendChild(titleEl);
text.appendChild(artistEl);

const bars = document.createElement("div");
bars.className = "equalizer-bars";
bars.setAttribute("aria-hidden", "true");
bars.innerHTML = `
<span class="equalizer-bar"></span>
<span class="equalizer-bar"></span>
<span class="equalizer-bar"></span>
<span class="equalizer-bar"></span>
<span class="equalizer-bar"></span>`;

meta.appendChild(text);
meta.appendChild(bars);
infoContainer.replaceWith(meta);

}

function setPlaybackState(isPlaying){

const meta = document.querySelector(".player-track-meta");

if(meta){
meta.classList.toggle("is-playing", isPlaying);
}

}

buildPlayerEqualizer();

// =======================
// LOAD SONG
// =======================

function loadSong(index){

audio.src = songs[index].file;

document.getElementById("playerTitle").innerHTML =
songs[index].title;

document.getElementById("playerArtist").innerHTML =
songs[index].artist;

document.getElementById("playerImage").src =
songs[index].image;

}

// =======================
// PLAY SONG
// =======================

function playSong(songName){

let index = songs.findIndex(song => song.title === songName);

if(index === -1) return;

currentSong = index;

loadSong(currentSong);

audio.play();
setPlaybackState(true);
recordRecentPlay(songName);
recordListeningStats(songName);
renderRecentPlayed();
renderListeningStats();

document.getElementById("playBtn").innerHTML =
'<i class="fa-solid fa-pause"></i>';

showToast("🎵 Playing " + songName);

}

// =======================
// PLAY / PAUSE
// =======================

function togglePlay(){

if(audio.paused){

audio.play();
setPlaybackState(true);

document.getElementById("playBtn").innerHTML =
'<i class="fa-solid fa-pause"></i>';

}else{

audio.pause();
setPlaybackState(false);

document.getElementById("playBtn").innerHTML =
'<i class="fa-solid fa-play"></i>';

}

}

// =======================
// NEXT SONG
// =======================

function nextSong(){

currentSong++;

if(currentSong >= songs.length){

currentSong = 0;

}

loadSong(currentSong);

audio.play();
setPlaybackState(true);
recordRecentPlay(songs[currentSong].title);
recordListeningStats(songs[currentSong].title);
renderRecentPlayed();
renderListeningStats();

document.getElementById("playBtn").innerHTML =
'<i class="fa-solid fa-pause"></i>';

}

// =======================
// PREVIOUS SONG
// =======================

function previousSong(){

currentSong--;

if(currentSong < 0){

currentSong = songs.length - 1;

}

loadSong(currentSong);

audio.play();
setPlaybackState(true);
recordRecentPlay(songs[currentSong].title);
renderRecentPlayed();



audio.play();
setPlaybackState(true);

document.getElementById("playBtn").innerHTML =
'<i class="fa-solid fa-pause"></i>';

}

// =======================
// PROGRESS BAR
// =======================

if(audio && progressBar){

audio.addEventListener("timeupdate",function(){

if(audio.duration){

progressBar.value =
(audio.currentTime/audio.duration)*100;

}

updateLyricsHighlight();

});

progressBar.addEventListener("input",function(){

if(audio.duration){

audio.currentTime =
(progressBar.value/100)*audio.duration;

}

});

}

// =======================
// VOLUME
// =======================

if(volume){

volume.addEventListener("input",function(){

audio.volume = volume.value;

});

}

// =======================
// AUTO NEXT
// =======================

if(audio){

audio.addEventListener("play",function(){
setPlaybackState(true);
});

audio.addEventListener("pause",function(){
setPlaybackState(false);
});

audio.addEventListener("ended",function(){
setPlaybackState(false);
nextSong();

});

}

// =======================
// LIKE SONG
// =======================

function likeSong(song){

let favourites =
JSON.parse(localStorage.getItem("favourites")) || [];

if(!favourites.includes(song)){

favourites.push(song);

localStorage.setItem(
"favourites",
JSON.stringify(favourites)
);

showToast("❤️ " + song + " added to favourites");

}else{

showToast("❤️ " + song + " is already in favourites");

}

}

// =======================
// ADD TO PLAYLIST
// =======================

function addPlaylist(song){

let playlist =
JSON.parse(localStorage.getItem("playlist")) || [];

if(!playlist.includes(song)){

playlist.push(song);

localStorage.setItem(
"playlist",
JSON.stringify(playlist)
);

showToast("🎵 " + song + " added to playlist");

}else{

showToast("🎵 " + song + " is already in playlist");

}

}

// =======================
// RATE SONG
// =======================

function rateSong(song){

let rating = prompt("Rate " + song + " (1-5)");

if(rating === null) return;

if(rating >= 1 && rating <= 5){

showToast("⭐ You rated " + song + " " + rating + "/5");

}else{

showToast("❌ Please enter a rating between 1 and 5");

}

}

// =======================
// TOAST MESSAGE
// =======================

function showToast(message){

let toast=document.createElement("div");

toast.className="toast-message";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(function(){

toast.classList.add("show");

},100);

setTimeout(function(){

toast.classList.remove("show");

setTimeout(function(){

toast.remove();

},300);

},2500);

}

// =======================
// SEARCH SONGS
// =======================

function searchSongs() {

    let input = document.getElementById("searchInput");

    if (!input) return;

    let filter = input.value.toLowerCase();

    let cards = document.querySelectorAll(".song-card");

    cards.forEach(function(card){

        let title = card.querySelector("h3").textContent.toLowerCase();
        let artist = card.querySelector("p").textContent.toLowerCase();

        if(title.includes(filter) || artist.includes(filter)){
            card.style.display = "flex";
        }else{
            card.style.display = "none";
        }

    });

}
// =======================
// MOOD BASED RECOMMENDATIONS
// =======================

function renderMoodResults(mood){

const container = document.getElementById("moodResults");

if(!container) return;

const matches = songs.filter(song => song.moods && song.moods.includes(mood));

if(matches.length === 0){
container.innerHTML = '<p class="mood-empty">No songs found for this mood yet.</p>';
return;
}

container.innerHTML = matches.map(song => `
<div class="mood-song-card">
    <div class="mood-song-left">
        <img src="${song.image}" alt="${song.title}">
        <div class="mood-song-info">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
        </div>
    </div>
    <div class="mood-song-actions">
        <button onclick="playSong('${song.title}')" title="Play">
            <i class="fa-solid fa-play"></i>
        </button>
        <button onclick="likeSong('${song.title}')" title="Like">
            <i class="fa-solid fa-heart"></i>
        </button>
        <button onclick="addPlaylist('${song.title}')" title="Playlist">
            <i class="fa-solid fa-plus"></i>
        </button>
    </div>
</div>
`).join("");

}

function recordRecentPlay(songName){
    const key = "recentlyPlayed";
    const recent = JSON.parse(localStorage.getItem(key)) || [];
    const filtered = recent.filter(item => item !== songName);
    filtered.unshift(songName);
    const maxItems = 8;
    const updated = filtered.slice(0, maxItems);
    localStorage.setItem(key, JSON.stringify(updated));
}

function renderRecentPlayed(){
    const container = document.getElementById("recentlyPlayed");
    if(!container) return;
    const recent = JSON.parse(localStorage.getItem("recentlyPlayed")) || [];
    if(recent.length === 0){
        container.innerHTML = '<p class="recently-empty">Play a song and it will appear here.</p>';
        return;
    }
    container.innerHTML = recent.map(title => {
        const song = songs.find(item => item.title === title);
        if(!song) return '';
        return `
        <div class="recent-song-card">
            <img src="${song.image}" alt="${song.title}">
            <div class="recent-song-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>
            <button onclick="playSong('${song.title}')" title="Play">
                <i class="fa-solid fa-play"></i>
            </button>
        </div>
        `;
    }).join("");
}

function getListeningStats(){
    return JSON.parse(localStorage.getItem("listeningStats")) || {};
}

function recordListeningStats(songName){
    const stats = getListeningStats();
    stats[songName] = (stats[songName] || 0) + 1;
    localStorage.setItem("listeningStats", JSON.stringify(stats));
}

function renderListeningStats(){
    const stats = getListeningStats();
    const entries = Object.entries(stats).sort((a,b) => b[1] - a[1]);
    const totalPlays = entries.reduce((sum, [,count]) => sum + count, 0);
    const uniqueSongs = entries.length;
    const topSong = entries[0] ? entries[0][0] : "No plays yet";
    const topCount = entries[0] ? entries[0][1] : 0;
    const totalPlaysEl = document.getElementById("totalPlays");
    const uniqueSongsEl = document.getElementById("uniqueSongs");
    const topTrackEl = document.getElementById("topTrack");
    const topTrackCountEl = document.getElementById("topTrackCount");
    const topListEl = document.getElementById("topListenList");
    if(totalPlaysEl) totalPlaysEl.textContent = totalPlays.toLocaleString();
    if(uniqueSongsEl) uniqueSongsEl.textContent = uniqueSongs.toLocaleString();
    if(topTrackEl) topTrackEl.textContent = topSong;
    if(topTrackCountEl) topTrackCountEl.textContent = topCount > 0 ? `${topCount} plays` : "Start listening to see your top song.";
    if(!topListEl) return;
    if(entries.length === 0){
        topListEl.innerHTML = '<p class="recently-empty">Your listening stats will appear here once you play a song.</p>';
        return;
    }
    topListEl.innerHTML = `
        <h3>Top Listened Tracks</h3>
        <div class="top-list-container">
            ${entries.slice(0, 4).map(([title, count]) => {
                const percent = totalPlays ? Math.round((count / totalPlays) * 100) : 0;
                return `
                    <div class="top-list-item">
                        <div>
                            <strong>${title}</strong>
                            <span>${count} plays</span>
                        </div>
                        <div class="top-list-bar">
                            <span style="width:${percent}%"></span>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

function getLyricsForSong(songTitle){
    return lyricsData[songTitle] || [];
}

function renderLyrics(){
    const panel = document.getElementById("lyricsPanel");
    const linesContainer = document.getElementById("lyricsLines");
    if(!panel || !linesContainer) return;
    const lyrics = getLyricsForSong(songs[currentSong].title);
    if(lyrics.length === 0){
        linesContainer.innerHTML = '<p class="recently-empty">No lyrics available for this track.</p>';
        return;
    }
    const html = lyrics.map((line, index) => `
        <div class="lyrics-line" data-index="${index}" data-time="${line.time}">
            ${line.text}
        </div>
    `).join("");
    linesContainer.innerHTML = html;
    updateLyricsHighlight();
}

function isKaraokeActive(){
    return document.body.classList.contains("karaoke-active");
}

function toggleKaraokeMode(){
    document.body.classList.toggle("karaoke-active");
    const panel = document.getElementById("lyricsPanel");
    const btn = document.getElementById("lyricsModeBtn");
    if(!panel || !btn) return;
    const active = isKaraokeActive();
    panel.classList.toggle("hidden", !active);
    btn.textContent = active ? "🎵 Hide Lyrics" : "🎤 Lyrics";
    if(active){
        renderLyrics();
    }
}

function updateLyricsHighlight(){
    const lyrics = getLyricsForSong(songs[currentSong].title);
    if(!isKaraokeActive() || !lyrics.length) return;
    const currentTime = audio.currentTime;
    let activeIndex = 0;
    for(let i=0;i<lyrics.length;i++){
        if(currentTime >= lyrics[i].time){
            activeIndex = i;
        } else {
            break;
        }
    }
    const lineEls = document.querySelectorAll(".lyrics-line");
    lineEls.forEach(el => {
        const index = Number(el.dataset.index);
        el.classList.toggle("active", index === activeIndex);
    });
    const activeEl = document.querySelector(".lyrics-line.active");
    if(activeEl){
        activeEl.scrollIntoView({behavior:"smooth", block:"center"});
    }
}

function initMoodSection(){

const buttons = document.querySelectorAll(".mood-btn");

if(!buttons.length) return;

buttons.forEach(button => {
button.addEventListener("click", function(){
buttons.forEach(btn => btn.classList.remove("active"));
button.classList.add("active");
renderMoodResults(button.dataset.mood);
});
});

const activeButton = document.querySelector(".mood-btn.active") || buttons[0];
activeButton.classList.add("active");
renderMoodResults(activeButton.dataset.mood);

}

// =======================
// PAGE LOAD
// =======================

window.onload = function(){

const loadingScreen = document.getElementById("loadingScreen");

if(loadingScreen){
    setTimeout(function(){
        loadingScreen.classList.add("hide");
        setTimeout(function(){
            loadingScreen.remove();
        }, 500);
    }, 1200);
}

if(audio){

loadSong(currentSong);
setPlaybackState(false);
audio.volume = 1;

}

if(volume){

volume.value = 1;

}

initMoodSection();
renderRecentPlayed();
    renderListeningStats();

// =======================
// REGISTER PAGE
// =======================

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let phone = document.getElementById("phone").value.trim();
let dob = document.getElementById("dob").value;
let gender = document.getElementById("gender").value;
let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;

if(password !== confirmPassword){

alert(" Passwords do not match!");
return;

}

if(phone.length != 10){

alert(" Enter a valid 10-digit mobile number!");
return;

}

let user = {

name:name,
email:email,
phone:phone,
dob:dob,
gender:gender,
password:password

};

localStorage.setItem("rhythmhubUser", JSON.stringify(user));

Swal.fire({
    position: "center",
    icon: "success",
    title: "Registration Complete! 🎉",
    text: "Your account has been created successfully.",
    background: "#1f2937",
    color: "#ffffff",
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
}).then(() => {
    window.location.href = "../index.html";
});

});

}

// =======================
// DARK / LIGHT THEME
// =======================

function toggleTheme(){

document.body.classList.toggle("light-theme");

let btn = document.getElementById("themeBtn");

if(document.body.classList.contains("light-theme")){

btn.innerHTML =
'<i class="fa-solid fa-sun"></i>';

localStorage.setItem("theme","light");

}else{

btn.innerHTML =
'<i class="fa-solid fa-moon"></i>';

localStorage.setItem("theme","dark");

}

}

// Load Saved Theme

window.addEventListener("load",function(){

let theme = localStorage.getItem("theme");

if(theme==="light"){

document.body.classList.add("light-theme");

let btn = document.getElementById("themeBtn");

if(btn){

btn.innerHTML =
'<i class="fa-solid fa-sun"></i>';

}

}

});

// =======================
// LOGIN
// =======================

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("loginEmail").value.trim();

let password=document.getElementById("loginPassword").value;

let user=JSON.parse(localStorage.getItem("rhythmhubUser"));

if(!user){

Swal.fire({

icon:"error",

title:"No Account Found",

text:"Please register first."

});

return;

}

if(email===user.email && password===user.password){

Swal.fire({

position:"center",

icon:"success",

title:"Login Successful! 🎉",

text:"Welcome back, "+user.name,

showConfirmButton:false,

timer:2000,

timerProgressBar:true,

background:"#1f2937",

color:"#ffffff"

}).then(()=>{

window.location.href="../index.html";

});

}else{

Swal.fire({

icon:"error",

title:"Login Failed",

text:"Invalid Email or Password.",

confirmButtonColor:"#ff4d6d"

});

}

});

}
function saveAlbum(album){

let albums =
JSON.parse(localStorage.getItem("savedAlbums")) || [];

if(!albums.includes(album)){

albums.push(album);

localStorage.setItem(
"savedAlbums",
JSON.stringify(albums)
);

showToast( album + " saved successfully!");

}else{

showToast(  + album + " is already saved!");

}

}
}