/*
async function caricaFilm()  per file json
{
    const risposta=await fetch("film.json");
    const elenco=await risposta.json();
    const cont=document.getElementById("elencoFilm");
    elenco.forEach(function(f)
    {
        const scheda=document.createElement("div");
        scheda.className="scheda";
        scheda.innerHTML=
        "<img src="+f.locandina+"'alt='"+f.titolo+"'>'"+
        "<h2>"+f.titolo+"</h2>"+ 
        "<p>"+f.genere+" . "+f.durata+" min</p>"+
        "<p>Orario" + f.orario +"</p>";
        cont.appendChild(scheda);
    });
}

caricaFilm();*/

var bottoneAvanti=document.getElementById("avanti");
var carello=document.querySelector("aside");
var filmScelti=[];
var salvati=JSON.parse(localStorage.getItem("carello"))||[];
for(let i=0;i<salvati.length;i++)
{
    filmScelti.push(elencoFilm[salvati[i]]);
}
function aggCarello()
{
    let filmUnici=[];
    let quantita=[];
    for(let i=0;i<filmScelti.length;i++)
    {
        let pos=filmUnici.indexOf(filmScelti[i]);
        if(pos==-1)
        {
            filmUnici.push(filmScelti[i]);
            quantita.push(1);
        }
        else quantita[pos]++;
    }
    carello.innerHTML="";
    const titolo=document.createElement("h2");
    titolo.textContent="CARRELLO";
    carello.appendChild(titolo);
    const lista=document.createElement("ul");
    let totale=0;
    for(let i=0;i<filmUnici.length;i++)
    {
        totale+=filmUnici[i].prezzo*quantita[i];
        const riga=document.createElement("li");
        const testoRiga=document.createElement("span");
        testoRiga.textContent=filmUnici[i].titolo+" x"+quantita[i]+" - "+(filmUnici[i].prezzo*quantita[i]).toFixed(2)+" €";
        riga.appendChild(testoRiga);
        lista.appendChild(riga);
        const cestino=document.createElement("button");
        cestino.textContent="🗑️";
        cestino.className="cestino";
        cestino.title="Rimuovi";
        cestino.addEventListener("click",function ()
        {
            rimuovi(filmUnici[i]);
        });
        riga.appendChild(cestino);
    }
    //console.log(filmScelti);
    console.log(filmUnici);
    console.log(quantita);
    carello.appendChild(lista);
    const testo=document.createElement("p");
    testo.textContent="Totale: "+totale.toFixed(2)+" €";
    testo.style.fontWeight="bold";
    carello.appendChild(testo);
    /*
    const lista=document.getElementById("listaCarello");
    lista.innerHTML="";
    filmScelti.forEach(function (f)
    {
        const voce=document.createElement("li");
        voce.textContent=f.titolo+" - "+f.prezzo.toFixed(2)+"€";
        lista.appendChild(voce);
    });
    /*
    let filmDopp=[filmScelti.length];
    for(var i=0;i<filmScelti.length;i++)
    {
        for(var j=0;j<filmScelti.length;i++)
        {
            if(filmScelti[j]==filmScelti[i])filmDopp[i]++;
        }
    }
    console.log(filmScelti);
    console.log(filmDopp);*/
}

function rimuovi(film)
{
    const pos=filmScelti.indexOf(film);
    if(pos!=-1)
    {
        filmScelti.splice(pos,1);
    }
    aggCarello();
    if(filmScelti.length==0)carello.classList.remove("visibile");
}

function creaScheda(f,indice)
{
    const scheda=document.createElement("div");
    scheda.className="scheda";
    const titolo=document.createElement("h2");
    titolo.textContent=f.titolo;
    const img=document.createElement("img");
    img.src=f.locandina;
    img.alt=f.titolo;
    const info=document.createElement("p");
    info.textContent=f.genere;
    const durata=document.createElement("p");
    durata.textContent="Durata: "+ f.durata+"min";
    const orario=document.createElement("p");
    orario.textContent="Orario: "+f.orario;
    const prezzo=document.createElement("p");
    prezzo.textContent="Prezzo: "+f.prezzo+" €";
    const dialogo=document.createElement("details");
    dialogo.className="trama";
    const sum=document.createElement("summary");
    sum.textContent="TRAMA";
    const info2=document.createElement("p");
    info2.textContent=f.info;
    dialogo.appendChild(sum);
    dialogo.appendChild(info2);
    dialogo.addEventListener("click",function(e)
    {
        e.stopPropagation(); //per non far contare il click
    });
    //console.log(f.info);
    scheda.appendChild(img);
    scheda.appendChild(titolo);
    scheda.appendChild(info);
    scheda.appendChild(durata);
    scheda.appendChild(orario);
    scheda.appendChild(prezzo);
    scheda.appendChild(dialogo);
    scheda.addEventListener("click",function()
    {
        filmScelti.push(f);
        aggCarello();
        carello.classList.add("visibile");
        //console.log("suca");
    });
    return scheda;
}

function mostraFilm()
{
    const cont=document.getElementById("elencoFilm");
    elencoFilm.forEach(function (f,indice)
    {
        cont.appendChild(creaScheda(f,indice));
    });
}

bottoneAvanti.addEventListener("click",function ()
{
    if(filmScelti.length==0)
    {
        alert("Devi selezionare almeno un film");
        return;
    }
    const indici=filmScelti.map(function (f)
    {
        return elencoFilm.indexOf(f);
    });
    localStorage.setItem("carello",JSON.stringify(indici));
    window.location.href="sala.html";
});

mostraFilm();
if(filmScelti.length>0)
{
    aggCarello();
    carello.classList.add("visibile");
}