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
            selezionati.push([]);
        }
        else quant[pos]++;
    }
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
        const occupati=generaOccupati();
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
        griglia.style.gridTemplateColumns="30px repeat(5,32px) 30px repeat(5,32px)";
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
                        contatore.textContent="Posti scelti: "+scelti.length+" / "+quant[k];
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

contaFilm();
mostraSala();

