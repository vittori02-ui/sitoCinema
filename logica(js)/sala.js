var numFile=Number(localStorage.getItem("numFile"));
var postiTot=Number(localStorage.getItem("postiTotali"));
var postiOccupati=(localStorage.getItem("postiOccupati"));
var indici=JSON.parse(localStorage.getItem("carello"));
var colonne=postiTot/numFile;
var filmUnici=[];
var quant=[];
var selezionati=[];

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
            if(!matrice[r][c])
            {
                matrice[r][c]=true;
                messi++;
            }
        }
        return matrice;
    }
}
