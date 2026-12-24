/*
parte del codice della prima pagina
*/
//localStorage.clear();
//if(localStorage.length!=0)window.location.href="film.html";
var bottone=document.getElementById("invia");
bottone.addEventListener("click",salva);
console.log(localStorage.getItem("numFile"));
console.log(localStorage.getItem("postiTotali"));
console.log(localStorage.getItem("postiOccupati"));
var numFile;
var postiTotali;
var postiOccupati;
function salva()
{
    numFile=document.getElementById("numFile").value;
    postiTotali=document.getElementById("postiTotali").value;
    postiOccupati=document.getElementById("postiOccupati").value;
    //alert("entrato");
    if(numFile==""||postiTotali==""||postiOccupati=="")
    {
        alert("STAI ATTENTO!!!\nCompila tutti i campi");
        return;
    }
    if(Number(postiOccupati)>Number(postiTotali))
    {
        alert("Hai messo piu posti occupati");
        return;
    }
    localStorage.setItem("numFile",numFile);
    localStorage.setItem("postiTotali",postiTotali);
    localStorage.setItem("postiOccupati",postiOccupati);
    window.location.href="film.html";
}