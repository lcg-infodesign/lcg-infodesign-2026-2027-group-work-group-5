let iconaContinente, iconaInfo, iconaTeam; //icone menu

let myTable;
let selectedCountry = "";
let valorePercentualeSotto18 = 0;
let valorePercentualeSotto15 = 0;
let valorePercentualeMaschi = 0; 

let vista = "girls"; //decide quale vista è attiva all'inizio
let vistaUnder = "sotto18"; //per modificare la pagina dopo il click sullo slider

let continente = "Africa";

//colori della pagina
let coloreSfondo = "#461E4C";
let coloreTesto = "#FFFCF2";
let colorePallinoVuoto = "#4D3D63"; //pallini non colorati
let coloreBottoni = "#7A4E2D"; //marrone targhette 

let descrizioneGirls = "Here 100% represents a sample of girls. The highlighted part shows the percentage of girls who were married before the age of 18.";
let descrizioneBoys = "Here 100% represents a sample of boys. The highlighted part shows the percentage of boys who were married before the age of 18.";

let legenda18 = "girls married before 18";
let legenda15 = "girls married before 15";

//posizioni 
let margineSinistro = 80;
let switchX = 218; //interruttore girls/boys
let switchY = 500;
let switchW = 217;
let switchH = 68;

//targhette education, residence e wealth 
let bottoniFiltri = [
  { testo: "Education", pagina: "education.html", y: 680 },
  { testo: "Residence", pagina: "residence.html", y: 750 },
  { testo: "Wealth", pagina: "wealth.html", y: 820 }
];
let bottoneW = 210;
let bottoneH = 42;

//ripiano
let yRipiano; //altezza del ripiano
let coloreMobile = "#4E3118"; //fronte mobile 
let colorePiano = "#9C7335"; //piano dove appoggia barattolo
let coloreBordoPiano = "#C9B79C"; //linea tra piano appogggio e fronte 
let spessoreRipiano = 24; //spessore del piano appoggio
let altezzaMobile = 160; //altezza del frontale sotto il ripiano

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

   //icone menu
  iconaContinente = ("assets/icone/freccia.svg");
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");

  // legge il parametro passato nell’URL --> tipo ?country=Afghanistan
  let params = getURLParams();
  if (params.country) { // va a prendere il valore che si trova dentro la chiave country dell'URL
    selectedCountry = decodeURIComponent(params.country); // ripulisce il nome del country da simboli strani, accenti ecc
  }
  if (params.continente) {
  continente = decodeURIComponent(params.continente);
}

  percentualePaese();

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaContinente, 'continente.html?continente=' + continente, "Torna al continente");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "Il progetto e i dati");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Il team");
}


function percentualePaese() {
  // ciclo for che scorre tutte le righe della tabella CSV
  for (let numRiga = 0; numRiga < myTable.getRowCount(); numRiga++) {
    let areaVal = myTable.getString(numRiga, "area");
    let sexVal = myTable.getString(numRiga, "sex");
    let indicatorVal = myTable.getString(numRiga, "indicator");
    let measureVal = myTable.getString(numRiga, "measure");
    let disaggregationVal = myTable.getString(numRiga, "disaggregation");

    if (areaVal && indicatorVal && measureVal) {  // controlla che tutti questi valori ci siano nel dataset
      let area = areaVal;

      // controlla che tutti i parametri ci siano contemporaneamente
      if (area === selectedCountry && 
          measureVal === "Percent" &&  // quando la misura è in percentuale e NON in numero assoluto
          disaggregationVal === "Total") { // quindi quando voglio considerare il totale, NON le sottocategorie tipo rural o richest
        
        let valStringa = myTable.getString(numRiga, "value"); // estrae il valore della colonna sotto forma di stringa di testo
        let valNumero = parseFloat(valStringa); // parseFloat converte una stringa in numero decimale
        
        if (Number.isFinite(valNumero)) { // controlla che il valore sia un numero finito, escludendo NaN, null e vuoti
          if (sexVal === "Women" && indicatorVal === "Married by 18") {
            valorePercentualeSotto18 = valNumero; // salva il numero relativo alle femmine sotto i 18 anni
          }
          if (sexVal === "Women" && indicatorVal === "Married by 15") {
            valorePercentualeSotto15 = valNumero; // salva il dato relativo alle femmine sotto i 15 anni
          }
          if (sexVal === "Men" && indicatorVal === "Married by 18") {
            valorePercentualeMaschi = valNumero; // salva il numero relativo ai maschi
          }
        }
      }
    }
  }
}


function draw() {
  background("#461E4C");

  let scala = min(width / 1920, height / 1080); //scalare gli elementi in base alla grandezza del monitor

   // sceglie i valori attivi in base allo slider maschi femmine
  let isBoys = (vista === "boys"); //vale true se sei su "boys", false se sei su "girls"

  //chiede "è attivo isBoys? cioè sei su Boys?" --> se si, usa valorePercentualeMaschi, se no (:) usa valorePercentualeSotto18 delle ragazze
  let pct18Attuale = isBoys ? valorePercentualeMaschi : valorePercentualeSotto18;

  //chiede "èattivo isBoys?" --> se sì (?) usa 0 perché per i maschi non ci sono dati sotto i 15 anni, se no usa valorePercentualeSotto15 delle femmine
  let pct15Attuale = isBoys ? 0 : valorePercentualeSotto15;


  spessoreRipiano = 24 * scala;
  altezzaMobile = 160 * scala;
  yRipiano = height - altezzaMobile - spessoreRipiano;
  disegnaRipiano();


  // titolo con il nome del paese 
  let nomePaese = "";
  
  if (selectedCountry) {
    nomePaese = selectedCountry; // se c'è il paese scrive il nome
    } else {
    nomePaese = "PAESE NON SPECIFICATO"; // se non c'è scrive questo
  }


  fill("#FFFCF2");
  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  textSize(100 * scala);
  textAlign(LEFT, BASELINE);
  text(nomePaese, 76 * scala, 239 * scala);
  textFont("Blinker");
  textStyle(NORMAL);

  //testo percentuale sotto i 18 (femmine o maschi in base alla vista)
  let testoValoreSotto18 = "";

  if (pct18Attuale) { // controlla se esiste una percentuale valida
    testoValoreSotto18 = pct18Attuale + "%"; // se c'è, aggiunge il simbolo percentuale
    } else {
    testoValoreSotto18 = "0%"; // altrimenti scrive che non ci sono dati
  }


  //sottotitolo che varia
  let descrizione = isBoys ? descrizioneBoys : descrizioneGirls;
  let numeroGrande = testoValoreSotto18;
  let coloreNumero = isBoys ? coloriBiglie.ragazzi : coloriBiglie.ragazze18;
  let frase = isBoys
    ? pct18Attuale + "% of boys married before 18. Data on marriage before 15 is not available for boys"
    : pct18Attuale + "% of girls married before 18, including " + pct15Attuale + "% who married before 15";

  textSize(19 * scala);
  textLeading(24 * scala);
  fill(coloreTesto);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  text(descrizione, margineSinistro * scala, 265 * scala, 480 * scala);

  let centroDestraX = width * 0.81; //centro della colonna di destra (numero, frase e legenda)

  textFont("Blinker");
  textStyle(BOLD);
  fill(coloreNumero);
  textSize(160 * scala);
  textAlign(CENTER, BASELINE);
  text(numeroGrande, centroDestraX, height * 0.49);

  textFont("Blinker");
  textStyle(NORMAL);
  fill(coloreTesto);
  textSize(19 * scala);
  textLeading(24 * scala);
  textAlign(CENTER, TOP);
  let larghezzaFrase = 320 * scala;
  text(frase, centroDestraX - larghezzaFrase / 2, height * 0.515, larghezzaFrase);

  //legenda
  if (!isBoys) {
    let diametroLegenda = 20 * scala;
    let spazioTesto = 12 * scala; //spazio tra  pallino e scritta
    let distanzaRighe = 30 * scala; 
    textSize(16 * scala);
    textAlign(LEFT, CENTER);

    //larghezza legenda per centrarla 
    let larghezzaVoce = diametroLegenda + spazioTesto + textWidth(legenda18);
    let legendaX = centroDestraX - larghezzaVoce / 2 + diametroLegenda / 2; //centro del pallino
    let xTesto = legendaX + diametroLegenda / 2 + spazioTesto; //inizio della scritta

    let yPrima = height * 0.623; //y della prima voce
    let ySeconda = yPrima + distanzaRighe; //la seconda sta subito sotto

    fill(coloriBiglie.ragazze18);
    circle(legendaX, yPrima, diametroLegenda);
    fill(coloreTesto);
    text(legenda18, xTesto, yPrima);

    fill(coloriBiglie.ragazze15);
    circle(legendaX, ySeconda, diametroLegenda);
    fill(coloreTesto);
    text(legenda15, xTesto, ySeconda);
  }

  //pallini
  let centerX = width / 2;
  let centerY = height * 0.57;

  //colore stroke che cambia in base alla percentuale, con il colore della pagina di insieme
  stroke(coloreSfondoDaPercentuale(valorePercentualeSotto18));

  strokeWeight(2 * scala);
  fill(80, 75, 120, 90); 
  circle(centerX, centerY, 670 * scala);
  noStroke();

  let diametroPallino = 50 * scala;
  let spacing = 54 * scala; //spazio tra le colonne di pallini

  let raggioCerchio = 292 * scala; //larghezza cerchio fatto dai pallini
  let tuttiICerchi = [];

  let colonne = 11; //colonne di pallini che formano il cerchio
  let startX = centerX - (colonne * spacing) / 2;
  let startY = centerY - (colonne * spacing) / 2;

  for (let riga = 0; riga < colonne; riga++) { //faccio un for dentro un for = cicli annidati -> serve perchè mi devo muovere contemporaneamente sulle due dimensioni riga-colonna
    //ogni volta che il ciclo della riga compie un passo (quindi scende di una riga), il ciclo della colonna scorre tutte le colonne di quella riga, da sinistra a destra, fino alla fine
    for (let col = 0; col < colonne; col++) {
      let x = startX + col * spacing + spacing / 2;
      let y = startY + riga * spacing + spacing / 2;
      //parto da startX, che è il bordo più a sinistra che c'è, da qui aggiungo il numero della colonna per la spaziatura (32) 
      // poi aggiungo anche la spaziatura/2 in modo che il pallino sia centrato nel suo quadratino della griglia invisibile

      let distanzaDalCentro = dist(centerX, centerY, x, y); //distanza dal centro del singolo pallino
      if (distanzaDalCentro < raggioCerchio) {
        tuttiICerchi.push({ x: x, y: y }); //.push mette dentro l'array (prima vuoto) ciò che c'è dentro alla parentesi. come x mette la x del pallino appena trovata, come y la y
      }
    }
  }


  //creazione del cerchio di pallini
  tuttiICerchi.sort(function(a, b) { //.sort ordina gli elementi della lista, prendendone due alla volta, cioè a e b
    return dist(centerX, centerY, a.x, a.y) - dist(centerX, centerY, b.x, b.y); //restituisce un NUMERO, che è la differenza tra la distanza delle coordinate del centro e le coordinate di a MENO la distanza tra le coordinate del centro e le coordinate di b
    //.sort guarda il segno di return e mette in ordine i pallini nell'array in base alla vicinanza al centro
  });

  let pallini100 = tuttiICerchi.slice(0, 100); //.slice(0, 100) prende la lista e taglia via tutto ciò che viene dopo il centesimo elemento
  // cosi la variabile pallini100 ha i 100 pallini più vicini al centro geometrico del cerchio, scartando i pallini in eccesso (perchè in tutto sarebbero 121, 11*11) --> così la figura è un cerchio e non un quadrato !

//curva 
  //variabile per decidere quanti pallini colorare su un totale di 100 pallini
  let palliniColoratiSotto18 = round(pct18Attuale); //round arrotornda il numero all'intero più vicino (per poi colorare quel nuemro di pallini su 100)
  let palliniColoratiSotto15 = round(pct15Attuale); //quanti di quei pallini sono anche sotto i 15 anni

  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i]; // scegliamo un solo pallino tra i 100 usando l'indice i

    // creiamo l'onda centrale basata sul seno della coordinata x
    let normalX = map(p.x, centerX - raggioCerchio, centerX + raggioCerchio, -PI, PI); //map converte la coordinata x del singolo pallino(p) in un valore compreso tra meno pigreco e pigreco
    // serve mettere anche centerX-raggioCerchio, ... perche voglio che i pallini colorati a curva stiano compresi tra i deu bordi più estremi a destra e sinistra del cerchio  
    let curvaY = centerY + sin(normalX) * 60 * scala; // 60*scala dà l'altezza della curva
 
    p.distCurva = abs(p.y - curvaY); //distCurva è una proprietà relativa a ogni palllino
    //con abs ricaviamo il valore assoluto della distanza tra la y del pallino e la y della curva (che ancora non è fatta di pallini colorati)
    //serve il valore assoluto perchè il risultato della sottrazione potrebbe anche essere negativo, in quel caso sort (che è dopo) oridnerebbe i pallini in modo sballato 
  }

  // ordiniamo i pallini in base alla vicinanza a questa curva fluida (che ancora è trastarente! stiamo decidendo i pallini che POI verranno colorati )
  pallini100.sort((a, b) => a.distCurva - b.distCurva); //stessa cosa dell'ordine dei pallini ma non si tratta di vicinanza al centro ma alla curva

  for (let i = 0; i < pallini100.length; i++) {
    pallini100[i].isSotto18 = (i < palliniColoratiSotto18); // la proprietà isFemmina potrà valere solo true o false
    //(i < palliniColorati) è una condizione di confronto booleana: i è l'indice di ciasscun pallino (da 0 a 99), palliniColorati è il numero totale di pallini che dobbiamo colorare (tipo se in Angola la percentuale delle ragazze è 23%, palliniColorati sarà 23).
    //se il valore è maggiore, allora la condizione è falsa  e i pallini non si coloreranno

    //visto che l'array è già ordinato dal più vicino alla curva al più lontano, i primi pallini sono automaticamente anche i più vicini per le sotto i 15 anni
    pallini100[i].isSotto15 = (i < palliniColoratiSotto15); 
  }
  
  //disegno pallini
  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i];

    // se siamo sui maschi i pallini colorati sono rosso scuro, se no rosa (sotto 18) e lilla (sotto 15)
    if (isBoys && p.isSotto18) {
      fill(coloriBiglie.ragazzi);
      noStroke();
    } else if (p.isSotto15) {
      fill(coloriBiglie.ragazze15);
      noStroke();
    } else if (p.isSotto18) {
      fill(coloriBiglie.ragazze18);
      noStroke();
    } else {
      fill(colorePallinoVuoto);
      noStroke();
    }

    //disegno del pallino in generale, il fill è scritto sopra
    strokeWeight(1.5);
    circle(p.x, p.y, diametroPallino);
  }

    interruttoreSwitch(scala);

  //le targhette si vedono solo sulle ragazze
  if (vista === "girls") {
    disegnoTarghetta(scala);
  } else {
    cursor(ARROW); //così la manina non resta attiva se passi a boys mentre sei sopra un bottone
  }

}

function interruttoreSwitch (scala){
  let cursoreX;
  push();
//disegno l'interruttore per cambiare da ragazze a ragazzi
  let x = switchX * scala;
  let y = switchY * scala;
  let w = switchW * scala;
  let h = switchH * scala;

  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  fill(coloreTesto);
  textSize(27 * scala);

  //testo di sinistra
  textAlign(LEFT, BASELINE);
  text("Girls", x, y - 18 * scala);

  //testo di destra
  textAlign(RIGHT, BASELINE);
  text("Boys", x + w, y - 18 * scala);

  //bottone switch disegno
  noStroke();
  fill(vista === "girls" ? coloriBiglie.ragazze18 : coloriBiglie.ragazzi);
  rect(x, y, w, h, h / 2);

  //pallino bianco
  let diametroCursore = h - 6 * scala; //ppallino poco più piccolo per lasciare un poccolo bordo visibile
  if(vista === "girls"){
    cursoreX = x + h / 2;
  }else {
    cursoreX = x + w - h / 2;
  }

  fill(coloreTesto);
  circle(cursoreX, y + h / 2, diametroCursore);
  pop();
  
}


function disegnoTarghetta(scala){
  push();
  let sopraBottone = false; //diventa vero se il mouse è sopra uno dei tre bottoni

  //targhette allineate all'interruttore
  for (let i = 0; i < bottoniFiltri.length; i++) {
    let b = bottoniFiltri[i];
    let x = switchX * scala;
    let y = b.y * scala;
    let w = bottoneW * scala;
    let h = bottoneH * scala;

    targhetta(x, y, scala);

    //hover che schiarisce il bottone su cui si è sopra
    if (mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h) {
      sopraBottone = true;
      noStroke();
      fill(255, 252, 242, 35);
      rect(x, y, w, h, h / 2);
    }

    //testi delle targhette
    noStroke();
    fill(coloreTesto);
    textFont("Blinker");
    textStyle(NORMAL);
    textSize(22 * scala);
    textAlign(CENTER, CENTER);
    text(b.testo, x + w / 2, y + h / 2);
  }

  pop();
}
function targhetta (x, y, scala){
  //disegno rettangoli sotto targhette
  let wTarghetta = bottoneW * scala;
  let hTarghetta = bottoneH * scala;

  fill(coloreBottoni);
  stroke(coloreTesto);
  strokeWeight(2 * scala);
  rect(x, y, wTarghetta, hTarghetta, hTarghetta / 2);

}

//disegno ripiano
function disegnaRipiano() {
  //frontale ripiano
  noStroke();
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile); //inizia sotto piano d'appoggio

  //piano appoggio
  fill(colorePiano);
  rect(0, yRipiano, width, spessoreRipiano);

  //linea tra piano e fronte 
  fill(coloreBordoPiano);
  rect(0, yRipiano + spessoreRipiano - 6, width, 6);
}

//gestisce il click
function mousePressed(){
  let scala = min(width/1920, height/1080);

  xPressione = mouseX;
  yPressione = mouseY;

  //bottoni che si vedono solo nelle ragazze (education, residence, wealth)
  if (vista === "girls") {
    for (let i = 0; i < bottoniFiltri.length; i++) {
      let b = bottoniFiltri[i];
      let x1 = switchX * scala; //bordo sinistro targhetta
      let x2 = x1 + bottoneW * scala; //bordo destro
      let y1 = b.y * scala; //bordo superiore
      let y2 = y1 + bottoneH * scala; //bordo inferiore

      //collegamenti targhette - pagine
      //?country per trovare la pagina scelta e &continent per tornare al continente su cui si era già
      if (mouseX >= x1 && mouseX <= x2 && mouseY >= y1 && mouseY <= y2) {
        window.location.href = b.pagina + "?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
      }
    }
  }
}

//click sul pallino bianco fa cambiare da girls a boys o viceversa 
function mouseReleased(){
 
  let scala = min(width/1920, height/1080);
  let h = switchH * scala;
  let diametroCursore = h - 6 * scala; //stesso diametro del pallino disegnato

  //centro del pallino bianco
  let cx;
  if (vista === "girls") {
    cx = switchX * scala + h / 2;
  } else {
    cx = (switchX + switchW) * scala - h / 2;
  }
  let cy = switchY * scala + h / 2;

  //se clicco  il pallino cambia vista
  if (dist(mouseX, mouseY, cx, cy) < diametroCursore / 2) {
    if (vista === "girls") {
      vista = "boys";
    } else {
      vista = "girls";
    }
  }
}
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}