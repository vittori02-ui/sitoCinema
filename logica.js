/*
parte del codice della prima pagina
*/
var bottone=document.getElementById("invia");
bottone.addEventListener("click",salva);
console.log(localStorage.getItem("numFile"));
console.log(localStorage.getItem("postiTotali"));
console.log(localStorage.getItem("postiOccupati"));
function salva()
{
    //alert("entrato");
    localStorage.setItem("numFile",document.getElementById("numFile").value);
    localStorage.setItem("postiTotali",document.getElementById("postiTotali").value);
    localStorage.setItem("postiOccupati",document.getElementById("postiOccupati").value);
    window.location.href="film.html";
}