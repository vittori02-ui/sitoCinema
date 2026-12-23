/*
parte del codice della prima pagina
*/
var bottone=document.getElementById("invia");
bottone.addEventListener("click",salva());
function salva()
{
    localStorage.setItem("numFile",document.getElementById("numFile").value);
    localStorage.setItem("postiTotali",document.getElementById("postiTotali").value);
    localStorage.setItem("postiOccupati",document.getElementById("postiOccupati").value);
}