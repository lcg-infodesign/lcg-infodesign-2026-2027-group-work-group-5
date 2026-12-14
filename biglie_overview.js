//è un file di sole funzioni, non uno sketch autonomo. non ha setup e draw perché non viene eseguito da solo

let coloriBiglie = {
  noData: "#ABB0A8",
  fascia0_25: "#84976F",
  fascia26_50: "#508272",
  fascia51_100: "#1C5151",
  ragazze18: "#D68A99",
  ragazze15: "#C9B6D9",
  ragazzi: "#9B4748"
}

function coloreSfondoDaPercentuale(pct18) { //sceglie il colore di sfondo della biglia in base alla percentuale pct18
  if (!Number.isFinite(pct18)) return coloriBiglie.noData; //se la percentuale non è un numero valido, da grigio prendendo il colore dalle variabili all'inizio
  else if (pct18 <= 25) return coloriBiglie.fascia0_25; //se è meno di 25 un colore
  else if (pct18 <= 50) return coloriBiglie.fascia26_50; //se è meno di 50 un altro colore
  else return coloriBiglie.fascia51_100; //sennò un altro colore
  // usa RETURN perchè cosi nel momento in cui identifica la percentuale e quindi assegna un colore la funzione si ferma
}


function calcolaDatiBigliaPaese(table, nomePaese) {
  let pct18 = 0;
  let pct15 = 0;
  let maschi18 = 0;

  if (table) { //controlla che table esista e sia collegata
    for (let r = 0; r < table.getRowCount(); r++) {
      if (
        table.getString(r, "area") === nomePaese &&
        table.getString(r, "sex") === "Women" &&
        table.getString(r, "measure") === "Percent" &&
        table.getString(r, "disaggregation") === "Total"
        ) {
        let val = parseFloat(table.getString(r, "value")); //parseFloat converte il valore della colonna value in numero decimale
        let indicatore = table.getString(r, "indicator"); //legge quale indicatore rappresenta quella riga
        if (Number.isFinite(val)) {
           //se il numero è finito salva in pct18 se l'indicatore è Married by 18 e in pct15 se è Married by 15
          if (indicatore === "Married by 18") pct18 = val;
          if (indicatore === "Married by 15") pct15 = val;
        }
      }

        if(
          table.getString(r, "area") === nomePaese &&
          table.getString(r, "sex") === "Men" &&
          table.getString(r, "measure") == "Percent" &&
          table.getString(r, "disaggregation") === "Total"
        ){
          let val = parseFloat(table.getString(r, "value"));
          let indicatore = table.getString(r, "indicator");
          if (Number.isFinite(val)&& indicatore === "Married by 18")
            maschi18 = val;
        } 
      }
    }
  

  // creazione griglia dei 100 punti più vicini al centro della biglia
  let R = 100; //raggio della biglia
  let spacing = 18.5; //spazio tra i pallini dentro ogni biglia (pallini che faranno poi la curva)
  let cols = 11;
  let punti = [];

  //cicli che creano una griglia quadrata invisibile e tenere solo i 100 punti che sono più vicini al centro (che formano il cerchio biglia)
  for (let riga = 0; riga < cols; riga++) { //ciclo sulle righe
    for (let col = 0; col < cols; col++) { //ciclo sulle colonne
      let x = -((cols * spacing) / 2) + col * spacing + spacing / 2; //c'è il meno perchè il cenrtro della biglia è in 0! così il punto di partenza si posiziona sul bordo sinistro del quadratino più a sinistra della biglia 
      //--> poi con spacing/2 sposto il punto di partenza al centro di questo quadratino più a sinistra
      let y = -((cols * spacing) / 2) + riga * spacing + spacing / 2;  // e questo sul quadratino più in alto 
      if (dist(0, 0, x, y) < R) { //calcola distanza tra coordinate centro e coordinate quadratino (<R così considera solo quelli che stanno nel cerchio con raggio 100, così scarta quelli che fanno gli angoli del quadrato)
        punti.push({ x: x, y: y });
      }
    }
  }

  //prendo ogni volta due punti e calcolo la distanza tra le coordinate del centro e le coordinate di A meno la distanza tra le coordinate del centro e le coordinate di B 
  // --> così ordino i punti dal più vicino al più lontano dal centro
  punti.sort((a, b) => dist(0, 0, a.x, a.y) - dist(0, 0, b.x, b.y));
  let pallini100 = punti.slice(0, 100); //prende solo i primi cento punti più centrali tra questi appena ordinati

  //ordina i 100 punti in base alla distanza dall'onda centrale
  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i];
    let ondaY = sin(map(p.x, -R, R, -PI, PI)) * 22; //rimappa che l'onda deve andare invece che da -raggio a raggio, da -PI a PI
    p.distCurva = abs(p.y - ondaY); //distanza verticale tra la y del punto in valore assoluto (perché se fosse negativo non andrebbe bene) e la curva
  }
  pallini100.sort((a, b) => a.distCurva - b.distCurva); //riordino i pallini in base alla distanza dall'onda (in modo da poterli colorare poi solo quelli che mi servono)

  //ritorna un oggetto con: pct18 e pct15, R, coloreSfondo, fascia18 e fascia15 --> dati che ci servono per colorare le biglie
  return {
    pct18: pct18,
    pct15: pct15,
    pallini: pallini100,
    maschi18: maschi18,
    R: R,
    coloreSfondo: coloreSfondoDaPercentuale(pct18),
    fascia18: calcolaCurvaDaPercentuale(pallini100, pct18, R, "donne"), //l'ultimo valore è il tipo che mi specifica se quei dati appartengono alle donne o agli uomini
    fascia15: calcolaCurvaDaPercentuale(pallini100, pct15, R, "donne"), //serve dopo perchè sennò non si distinguono
    fasciaMaschi18: calcolaCurvaDaPercentuale(pallini100, maschi18, R, "maschi")
  };
}


// ricava i punti della fascia curva a partire dalla percentuale
function calcolaCurvaDaPercentuale(pallini100, pct, R, tipo = "donne") { //tiene conto di i 100 pallini ordinati vicini all'onda, della percentuale totale, e del raggio
  let nColorati = constrain(round(pct), 0, pallini100.length); //constrain serve a bloccare un numero dentro un intervallo minimo e massimo, i suoi argomenti sono sempre (valore, minimo, massimo)
  let colorati = pallini100.slice(0, nColorati); //slice seleziona i pallini ordinati da 0 a ncolorati quanti ne servono per la fascia

  // raggruppa i punti per colonne
  let colonne = {};
  for (let i = 0; i < colorati.length; i++) {
    let p = colorati[i]; //salva in p il punto corrente del ciclo (ogni p è un punto di colorati)
    let xKey = String(round(p.x)); //xKey è inteso come nome chiave della colonna
    //string fa trasformare in testo la X del punto arrotondata 
    if (!colonne[xKey]) { //se dentro l'array colonne non esiste una voce xKey...
      colonne[xKey] = { x: round(p.x), minY: p.y, maxY: p.y }; //...allora la creiamo --> salvando la X e impostando minimo e massimo per la Y (che sono i limiti dello SPESSORE della fascia colorata)
      //la X salva quale colonna stiamo considerando, poi imposto il minimo e il massimo sulla Y al punto Y (in caso sia l'unico colorato), sennò tengo conto dei pallini più estremi (max e min sempre sulla Y) perchè gli intermedi si possono ingorare
    } else { //se invece xKey esiste già... (cioè abbiamo già trovato un punto con la stessa X)
      colonne[xKey].minY = min(colonne[xKey].minY, p.y); //...allora aggiorna min y e tiene il valore più piccolo della y
      colonne[xKey].maxY = max(colonne[xKey].maxY, p.y); //stessa cosa per max y
    }
  }

  let listaColonne = Object.values(colonne).sort((a, b) => a.x - b.x); //object.value è una funzione che estrae tutti gli oggetti colonne, ordinati da sinstra a destra in base alle coordinate X
  let semiSpessore = 14; //questo valore serve a far si che la fascia colorata non passi esattamente dalla Y del centro dei pallini,ma da una più spostata in alto, in modo che non si intraveda il semipallino che sborda
  let sopra = []; //contiene i punti del bordo superiore della fascia
  let sotto = []; //contiene i punti del bordo inferiore

  for (let i = 0; i < listaColonne.length; i++) {
    let c = listaColonne[i]; // C è la singola colonna
    sopra.push({ x: c.x, y: c.minY - semiSpessore }); //aggiungo all'array sopra un punto che ha la stessa x di C, però la y è la stessa di C ma meno il semispessore, quindi spostata verso l'alto
    sotto.push({ x: c.x, y: c.maxY + semiSpessore });
  }

  //media per smussare il profilo della curva, renderla più fluida
  sopra = mediaMobileY(sopra);
  sotto = mediaMobileY(sotto);

  // estende gli estremi oltre il raggio R così la fascia tocca i bordi sinistro e destro della biglia, non finisca prima
  if (sopra.length >= 2) { //se il bordo superiore della fascia è maggiore o uguale a 2
    sopra.unshift({ x: -R * 1.15, y: sopra[0].y }); //unshift aggiunge un elemento all'inizio della lista (è il contrario di push che li aggiunge in fondo ad una lista) --> serve perchè il punto deve essere messo prima di quello che era 0, così da "uscire" a sinistra del raggio
    sopra.push({ x: R * 1.15, y: sopra[sopra.length - 1].y }); //stessa cosa per il bordo destro del pallino
  }
  if (sotto.length >= 2) { //stessa cosa col bordo inferiore della fascia
    sotto.unshift({ x: -R * 1.15, y: sotto[0].y });
    sotto.push({ x: R * 1.15, y: sotto[sotto.length - 1].y });
  }

  return { tipo: tipo, nColorati: nColorati, sopra: sopra, sotto: sotto }; //ritorna un oggetto che tiene conto del tipo di dato(maschi o femmine), di quanti pallini sono colorati e i deu array sopa e sotto
}

//funzione per una curva fluida, senza scalini nella fascia
function mediaMobileY(punti) {
  if (punti.length <= 2) return punti; //se ci sono solo 1 o due punti, allora la funzione restituisce solo punti (non viene una fascia)
  return punti.map((pt, i) => { // scorre tutti i punti, pt è il punto attuale e i è la sua posizione nell'array
    let prev = punti[max(0, i - 1)].y; //prende la y del punto precedente al pt attuale (max 0, i-1 serve a non uscire dall'array quando stai analizzando il primo punto)
    let next = punti[min(punti.length - 1, i + 1)].y; //prende la y del punto successivo al pt attuale (min è il contrario di max, non permette di considerare punti che sono fuori dall'array)
    return { x: pt.x, y: prev * 0.25 + pt.y * 0.5 + next * 0.25 }; //ritorna un oggetto che ha come x la x del punto e come y la prev*0.25 + il 50% del pt attuale + next*0.25
  });
}


function disegnaStratoCurva(fascia, diametro, scala, colore, scalaSegno) {
  if (!fascia || fascia.nColorati <= 0) return; //se la fascia non esiste o il suo valore è 0, non disegna nulla

  fill(colore);
  noStroke();

  //maschi sempre a pallini anche a percentuali alte
  if (fascia.tipo === "maschi"){ //viene considerato solo se fa parte dei dati relativi ai maschi
    let raggio = diametro/2;
    let raggioPallino= diametro*0.045*scalaSegno;
    let passo = diametro *0.11*scalaSegno;
    let quanti= min(fascia.nColorati, 11); //metto un limite, in modo che i pallini non escano dalla biglia
    let inizioX= -((quanti-1)*passo)/2; //in questo modo la fila di pallini parte dal centro della biglia quindi è centrata

    for(let k=0; k<quanti; k++){
      let x = inizioX+k*passo;
      let y= sin(map(x, -raggio, raggio, -PI, PI))*(diametro*0.11*scalaSegno);
      circle(x, y, raggioPallino*2);
    }
    return;
  }

  //se sono pochi pallini, li lascio pallini e non fascia, che però comunque seguendo l'onda
  if (fascia.nColorati <= 4) {
    let raggio = diametro / 2;
    let raggioPallino = diametro * 0.045 * scalaSegno; //con scala segno la fascia secondaria è leggermente più piccola
    let passo = diametro * 0.11 * scalaSegno; //distanza orrizzontale tra centro del pallino e quello dopo
    let inizioX = -((fascia.nColorati - 1) * passo) / 2; //crea la x di partenza così il gruppetto di pallini è centrato

    for (let k = 0; k < fascia.nColorati; k++) {
      let x = inizioX + k * passo; //trovo la posizione x del pallino k-esimo (ognuno dei pallini) e mi sposto avanti di passo a ogni giro
      let y = sin(map(x, -raggio, raggio, -PI, PI)) * (diametro * 0.11); //gli dico che deve stare nella curva
      circle(x, y, raggioPallino * 2);
    }
    return;
  }

  
  if (fascia.sopra.length >= 2 && fascia.sotto.length >= 2) { // controlla che ci siano almeno due punti sul bordo superiore e due su quello inferiore, perchè senno non puoi fare una fascia
    beginShape(); //funzione che serve per creare una forma chiuda e colorata
    for (let i = 0; i < fascia.sopra.length; i++) { //scorre i bordi in alto
      vertex(fascia.sopra[i].x * scala, fascia.sopra[i].y * scala); //con vertex piazza i vertici, moltiplicando x e y per la scala
      //let scala serve per ingrandire o rimpicciolire i punti della fascia in base alla grandezza della biglia che disgenerò (fa la proporzione)
    }
    for (let i = fascia.sotto.length - 1; i >= 0; i--) { //stessa cosa per i bordi in basso DA DESTRA A SINISTRA (perchè senno il poligono sarebbe una specie di clessidra, si intersecherebbe)
      vertex(fascia.sotto[i].x * scala, fascia.sotto[i].y * scala);
    }
    endShape(CLOSE); //chiude il poligono, collegando l'ultimo vertice del bordo in basso, quindi tutto quello a sinistra, e il primo vertice del bordo in alto, sempre a sinistra --> poi lo riempie col colore
  }
}

// disegna la biglia
function disegnaBigliaIllustrata(dati, cx, cy, diametro, coloreSfondo, coloreFascia, coloreUnder15, coloreMaschi) {
  if (!dati) return; //se dati non esiste esce subito

  // se coloreSfondo non è una stringa/colore valido (es. se viene passato un oggetto o undefined), usa dati.coloreSfondo
  let sfondo = (typeof coloreSfondo === "string") ? coloreSfondo : dati.coloreSfondo;
  let fascia = (typeof coloreFascia === "string") ? coloreFascia : coloriBiglie.ragazze18;
  let under15 = (typeof coloreUnder15 === "string") ? coloreUnder15 : coloriBiglie.ragazze15;
  let maschi = (typeof coloreMaschi === "string") ? coloreMaschi: coloriBiglie.ragazzi;
  let scala = diametro / (dati.R * 2);

  push();
  translate(cx, cy); //sposta da 0,0 a cx, cy

  if (typeof clip === "function") { //controlla se esiste la funzione clip su p5
    clip(() => circle(0, 0, diametro)); //funziona come maschera , tutto quello ce fuori viene tagliato (così non si vede il resto dele striscia che esce)
  }

  //cerchio di base
  noStroke();
  fill(sfondo);
  circle(0, 0, diametro);

  //fasce colorate
  disegnaStratoCurva(dati.fascia18, diametro, scala, fascia, 1); 
  disegnaStratoCurva(dati.fascia15, diametro, scala, under15, 1);
  disegnaStratoCurva(dati.fasciaMaschi18, diametro, scala, maschi, 0.72);



  pop();
}