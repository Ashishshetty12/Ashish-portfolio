let playlist =
JSON.parse(localStorage.getItem("playlist")) || [];

let container =
document.getElementById("playlistContainer");

if(playlist.length===0){

container.innerHTML="<h2>No songs in Playlist</h2>";

}else{

playlist.forEach((song,index)=>{

container.innerHTML+=`

<div class="song-card">

<div class="song-left">

<div>

<h3>${song}</h3>

<p>Saved Playlist</p>

</div>

</div>

<div class="song-actions">

<button onclick="removeSong(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</div>

`;

});

}

function removeSong(index){

playlist.splice(index,1);

localStorage.setItem("playlist",
JSON.stringify(playlist));

location.reload();

}