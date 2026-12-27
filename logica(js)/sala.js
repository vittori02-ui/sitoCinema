const postPerFila=10;
var numFile=Number(localStorage.getItem("numFile"));
var postiTot=Number(localStorage.getItem("postiTotali"));
var postiOccupati=Number(localStorage.getItem("postiOccupati"));
var indici=JSON.parse(localStorage.getItem("carello"));
var colonne=postPerFila;
var filmUnici=[];
var quant=[];
var selezionati=[];

function esiste(r,c)
{
    return r*colonne+c<postiTot;
}

function mostraDati()
{
    document.getElementById("datiSala").textContent="File: "+numFile+" | Posti totali: "+postiTot+" | Occupati: "+postiOccupati;
}

function salvaPosti()
{
    const posti={};
    for(let k=0;k<filmUnici.length;k++)
    {
        posti[elencoFilm.indexOf(filmUnici[k])]=selezionati[k];
    }
    localStorage.setItem("posti",JSON.stringify(posti));
}
const postiSalvati=JSON.parse(localStorage.getItem("posti"))||{};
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
            selezionati.push(postiSalvati[indici[i]]||[]);
        }
        else quant[pos]++;
    }
}

function filmOccupati(k)
{
    let chiave="occupati"+elencoFilm.indexOf(filmUnici[k]);
    let salvata=localStorage.getItem(chiave);
    if(salvata)return JSON.parse(salvata);
    let m=generaOccupati();
    localStorage.setItem(chiave,JSON.stringify(m));
    return m;
}

    function generaOccupati()
    {
        const matrice=[];
        for(let r=0;r<numFile;r++)
        {
            matrice.push(new Array(colonne).fill(false));
        }
        let messi=0;
        while(messi<postiOccupati)
        {
            const r=Math.floor(Math.random()*numFile);
            const c=Math.floor(Math.random()*colonne);
            if(esiste(r,c)&&!matrice[r][c])
            {
                matrice[r][c]=true;
                messi++;
            }
        }
        return matrice;
    }

    function creaSala(k)
    {
        const f=filmUnici[k];
        const occupati=filmOccupati(k);
        const sezione=document.createElement("section");
        sezione.className="sezioneSala";
        const titolo=document.createElement("h2");
        titolo.textContent=f.titolo+" - "+f.orario;
        const contatore=document.createElement("p");
        contatore.textContent="Posti scelti: 0 / "+quant[k];
        const schermo=document.createElement("div");
        schermo.className="schermo";
        schermo.textContent="SCHERMO";
        const griglia=document.createElement("div");
        griglia.className="griglia";
        griglia.style.gridTemplateColumns="40px repeat(5,48px) 40px repeat(5,48px)";
        for(let r=0;r<numFile;r++)
        {
            if(!esiste(r,0))break;
            const etichetta=document.createElement("span");
            etichetta.className="etichetta";
            etichetta.textContent=String.fromCharCode(65+r);
            griglia.appendChild(etichetta);
            for(let c=0;c<colonne;c++)
            {
                if(c==5)griglia.appendChild(document.createElement("span"));
                if(!esiste(r,c))
                {
                    griglia.appendChild(document.createElement("span"));
                    continue;
                }
                const id=r+"-"+c;
                const posto=document.createElement("button");
                posto.className="posto";
                posto.textContent=c+1;
                if(selezionati[k].indexOf(id)!=-1)posto.classList.add("scelto");
                if(occupati[r][c])
                {
                    posto.classList.add("occupato");
                    posto.disabled=true;
                }
                else
                {
                    posto.addEventListener("click",function ()
                    {
                        const scelti=selezionati[k];
                        console.log(scelti);
                        const pos=scelti.indexOf(id);
                        if(pos!=-1)
                        {
                            scelti.splice(pos,1);
                            posto.classList.remove("scelto");
                        }
                        else if(scelti.length<quant[k])
                        {
                            scelti.push(id);
                            posto.classList.add("scelto");
                        }
                        else
                        {
                            alert("Hai già scelto "+quant[k]+" posti per questo film");
                        }
                        contatore.textContent="Posti scelti: "+selezionati[k].length+" / "+quant[k];
                        aggCarelloSala();
                        salvaPosti();
                    });
                }
                griglia.appendChild(posto);
            }
        }
        sezione.appendChild(titolo);
        sezione.appendChild(contatore);
        sezione.appendChild(schermo);
        sezione.appendChild(griglia);
        if(quant[k]>postiTot-postiOccupati)
        {
            const avviso=document.createElement("p");
            avviso.textContent="attenzione i posti sono meno dei posti scelti";
            sezione.appendChild(avviso);
        }
        return sezione;
    }

function mostraSala()
{
    const cont=document.getElementById("sale");
    for(let k=0;k<filmUnici.length;k++)
    {
        cont.appendChild(creaSala(k));
    }
}

function nomePosto(id)
{
    const parti=id.split("-");
    return String.fromCharCode(65+Number(parti[0]))+(Number(parti[1])+1);
}

function aggCarelloSala()
{
    const cont=document.getElementById("carello");
    cont.innerHTML="";
    const titolo=document.createElement("h2");
    titolo.textContent="CARRELLO";
    cont.appendChild(titolo);
    const lista=document.createElement("ul");
    let totale=0;
    for(let k=0;k<filmUnici.length;k++)
    {
        const totale1=filmUnici[k].prezzo*quant[k];
        totale+=totale1;
        const riga=document.createElement("li");
        const nomi=selezionati[k].map(nomePosto);
        const postiTesto=nomi.length>0?nomi.join(", "):"nessun posto scelto";
        const testo=document.createElement("span");
        testo.textContent=filmUnici[k].titolo+" x"+quant[k]+" - "+totale1.toFixed(2)+" € | Posti: "+postiTesto;
        riga.appendChild(testo);
        lista.appendChild(riga);
    }
    cont.appendChild(lista);
    const tot=document.createElement("p");
    tot.textContent="Totale: "+totale.toFixed(2)+" €";
    tot.style.fontWeight="bold";
    cont.appendChild(tot);
}

document.getElementById("reset").addEventListener("click",function ()
{
    localStorage.clear();
    window.location.href="index.html";
});

document.getElementById("indietro").addEventListener("click",function ()
{
    localStorage.setItem("carello",JSON.stringify(indici));
    window.location.href="film.html";
});
document.getElementById("conferma").addEventListener("click",function ()
{
    for(let k=0;k<filmUnici.length;k++)
    {
        if(selezionati[k].length!=quant[k])
        {
            alert("Per "+filmUnici[k].titolo+" devi scegliere "+quant[k]+" posti.");
            return;
        }
    }
    salvaPosti();
    window.location.href="riepilogo.html";
});

contaFilm();
for(let k=0;k<filmUnici.length;k++)
{
    selezionati[k]=selezionati[k].slice(0,quant[k]);
}
salvaPosti();
console.log("indici",indici);
console.log("postiSalvati",postiSalvati);
console.log("selezionati",selezionati);
mostraSala();
mostraDati();
aggCarelloSala();

