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