let list = JSON.parse(localStorage.getItem("likedSongs")) || [];

let container = document.getElementById("favoriteList");

if(list.length==0){

container.innerHTML="<h2>No Favourite Songs Yet ❤️</h2>";

}else{

list.forEach(song=>{

container.innerHTML+=`

<div class="song-card">

<div class="song-left">

<div>

<h3>${song}</h3>

<p>Saved in favourites</p>

</div>

</div>

</div>

`;

});

}