var numFile=Number(localStorage.getItem("numFile"));
var postiTot=Number(localStorage.getItem("postiTotali"));
var postiOccupati=Number(localStorage.getItem("postiOccupati"));
var indici=JSON.parse(localStorage.getItem("carello"))||[];
var postiSalvati=JSON.parse(localStorage.getItem("posti"))||{};
var filmUnici=[];
var quant=[];

function contaFilm()
{
    for(let i=0;i<indici.length;i++)
    {
        let f=elencoFilm[indici[i]];
        let pos=filmUnici.indexOf(f);
        if(pos==-1)
        {
            filmUnici.push(f);
            quant.push(1);
        }
        else quant[pos]++;
    }
}

function nomePosto(id)
{
    const parti=id.split("-");
    return String.fromCharCode(65+Number(parti[0]))+(Number(parti[1])+1);
}

function mostraDati()
{
    document.getElementById("datiSala").textContent="File: "+numFile+" | Posti totali: "+postiTot+" | Occupati: "+postiOccupati;
}

function mostraRiepilogo()
{
    const cont=document.getElementById("elenco");
    cont.innerHTML="";
    const lista=document.createElement("ul");
    let tot=0;
    for(let k=0;k<filmUnici.length;k++)
    {
        const tot1=filmUnici[k].prezzo*quant[k];
        tot+=tot1;
        const posti=postiSalvati[elencoFilm.indexOf(filmUnici[k])]||[];
        const nomi=posti.map(nomePosto);
        const testoPosti=nomi.length>0?nomi.join(", "):"nessun posto scelto";
        const riga=document.createElement("li");
        riga.textContent=filmUnici[k].titolo+" ("+filmUnici[k].orario+") x"+quant[k]+" - "+tot1.toFixed(2)+" € | Posti: "+testoPosti;
        lista.appendChild(riga);
    }
    cont.appendChild(lista);
    const tot2=document.createElement("p");
    tot2.textContent="Totale: "+tot.toFixed(2)+" €";
    tot2.style.fontWeight="bold";
    cont.appendChild(tot2);
}
const dialogo=document.getElementById("dialogoConferma");
document.getElementById("indietro").addEventListener("click",function ()
{
    window.location.href="sala.html";
});
document.getElementById("conferma").addEventListener("click",function()
{
    dialogo.showModal();
});
document.getElementById("no").addEventListener("click",function ()
{
    dialogo.close();
});
document.getElementById("si").addEventListener("click",function ()
{
    localStorage.clear();
    window.location.href="index.html";
});
contaFilm();
mostraDati();
mostraRiepilogo();