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

caricaFilm();