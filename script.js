var MarvelMovies = [ "Captain America", " Ironman", "Thor", "Captain America: Winter Soldier", "Avengers"];
 var list = document.getElementById("MovieList");
for (var i = 0; i < MarvelMovies.length; i++){
var li = document.createElement("li");
 li.textContent = MarvelMovies[i];
      list.appendChild(li);
}