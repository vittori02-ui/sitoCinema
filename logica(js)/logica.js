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
    numFile=Number(document.getElementById("numFile").value);
    postiTotali=Number(document.getElementById("postiTotali").value);
    postiOccupati=Number(document.getElementById("postiOccupati").value);
    //alert("entrato");
    if(numFile<=0||postiTotali<=0||postiOccupati<=0)
    {
        alert("STAI ATTENTO!!!\nCompila tutti i campi con numeri positivi e coerenti");
        return;
    }
    if(postiOccupati>postiTotali)
    {
        alert("Hai messo piu posti occupati");
        return;
    }
    if(numFile>postiTotali)
    {
        alert("Non mettere tante file rispetto ai posti max");
        return;
    }
    localStorage.setItem("numFile",numFile);
    localStorage.setItem("postiTotali",postiTotali);
    localStorage.setItem("postiOccupati",postiOccupati);
    window.location.href="film.html";
}