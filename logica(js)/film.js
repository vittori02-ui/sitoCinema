/*
async function caricaFilm()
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

function aggCarello()
{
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

mostraFilm();

