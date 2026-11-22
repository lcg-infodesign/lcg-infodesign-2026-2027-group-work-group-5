let myTable;
let selectedCountry = "";
let valorePercentualeSotto18 = 0;
let valorePercentualeSotto15 = 0;

let vista = "girls"
let vistaUnder = "sotto18"; //per modificare la vista della biglia ed i testi


async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  // legge il parametro passato nell’URL --> tipo ?country=Algeria
  let params = getURLParams();
  if (params.country) { // va a prendere il valore che si trova dentro la chiave country dell'URL
    selectedCountry = decodeURIComponent(params.country); //ripulisce il nome del country da simboli strani, accenti ecc
  }

  percentualePaese();
}

function percentualePaese() {
  //ciclo for che scorre tutte le righe della tabella CSV
  for (let numRiga = 0; numRiga < myTable.getRowCount(); numRiga++) {
    let areaVal = myTable.getString(numRiga, "area");
    let sexVal = myTable.getString(numRiga, "sex");
    let indicatorVal = myTable.getString(numRiga, "indicator");
    let measureVal = myTable.getString(numRiga, "measure");
    let disaggregationVal = myTable.getString(numRiga, "disaggregation");

    if (areaVal && indicatorVal && measureVal) {  //controlla che tutti questi valori ci siano nel dataset
      let area = areaVal;

      //controlla che tutti i parametri ci siano contemporaneamente
      if (area === selectedCountry && 
          measureVal === "Percent" &&  //quando la misura è in percentuale e NON in numero assoluto (che c'è anche quello nel csv)
          disaggregationVal === "Total") { //quindi quando voglio considerare il totale, NON le sottocategorie tipo rural o richest
        
        //se non mettiamo queste due variabili alcuni paese non si vedono!!!!!!
        let valStringa = myTable.getString(numRiga, "value"); //estrae il valore della colonna sotto forma di stringa di testo
        let valNumero = parseFloat(valStringa); //parseFloat è una funzione che converte una stringa in numero decimale
        
        if (Number.isFinite(valNumero)) { //controlla che il valore sia un numero finito , escludendo NaN, null e vuoti
          if (sexVal === "Women" && indicatorVal === "Married by 18") {
            valorePercentualeSotto18 = valNumero; //se il numero è valido la funzione guarda la colonna sex --> se è women salva il numero in valorePercentualeFemmine
          }
          if (sexVal === "Women" && indicatorVal === "Married by 15") {
            valorePercentualeSotto15 = valNumero; //salva il dato relativo alle femmine sotto i 15 anni
          }
        }
      }
    }
  }
}


function draw() {
  background("#461E4C");

  let scala = min(width / 1920, height / 1080); //scalare gli elementi in base alla grandezza del monitor

  noStroke();
  fill("#7a4c20");
  rect(0, height * 0.75, width, height * 0.15);
  fill("#56310f");
  rect(0, height * 0.90, width, height * 0.10);


  // titolo con il nome del paese 
  let nomePaese = "";
  
  if (selectedCountry) {
    nomePaese = selectedCountry; // se c'è il paese scrive il nome
    } else {
    nomePaese = "PAESE NON SPECIFICATO"; // se non c'è scrive questo
  }


  fill("#FFFCF2");
  noStroke();
  textFont("Poppins");
  textStyle(BOLD);
  textSize(88 * scala);
  textAlign(LEFT, BASELINE);
  text(nomePaese, 75 * scala, 240 * scala);
  textFont("Stack Sans Headline");
  textStyle(NORMAL);

  //testo femmine sotto i 18
  let testoValoreSotto18 = "";

  if (valorePercentualeSotto18) { // controlla se esiste una percentuale valida
    testoValoreSotto18 = valorePercentualeSotto18 + "%"; // se c'è, aggiunge il simbolo percentuale
    } else {
    testoValoreSotto18 = "0%"; // altrimenti scrive che non ci sono dati
  }


  //sottotitolo che varia
  let titoloGrassetto = "girls under 18";
  let numeroGrande = testoValoreSotto18;
  let coloreNumero = "#EF8D77";
  let frase = "Every dot represents 1% of girls married under 18 in the country.";

  if (vistaUnder === "sotto15") { //se si clicca sul minori di 15 cambia il testo e i colori
    titoloGrassetto = "girls under 15";
    numeroGrande = valorePercentualeSotto15 + "%";
    coloreNumero = "#F3B89C"; // pesca
    frase = "Within the " + valorePercentualeSotto18 + "% of girls married under 18,  " + valorePercentualeSotto15 + "% of them were under 15.";
  }

  textSize(22 * scala);
  fill("#FFFCF2");
  textStyle(NORMAL);
  text("Child Marriage for ", 80 * scala, 285 * scala);

  let larghezza = fontWidth("Child Marriage for "); //per personalizzare anche la dicitura del sottotitolo
  textStyle(BOLD);
  text(titoloGrassetto, 80 * scala + larghezza, 285 * scala);
  textStyle(NORMAL);

  textFont("Poppins");
  textStyle(BOLD);
  fill(coloreNumero);
  textSize(175 * scala);
  textAlign(CENTER, BASELINE);
  text(numeroGrande, width * 0.85, height * 0.50);

  textFont("Stack Sans Headline");
  textStyle(NORMAL);
  fill("#FFFCF2");
  textSize(22 * scala);
  textAlign(CENTER, TOP);
  let larghezzaFrase = width * 0.22;
  text(frase, width * 0.85 - larghezzaFrase / 2, height * 0.54, larghezzaFrase);

  textAlign(LEFT, TOP);

  //testo femmine sotto i 15
  let testoValoreSotto15 = "";

  if (valorePercentualeSotto15) { 
    testoValoreSotto15 = valorePercentualeSotto15 + "%"; 
  } else {
    testoValoreSotto15 = "0%"; 
  }


  //pallini
  let centerX = width / 2;
  let centerY = height * 0.57;

  stroke("#87D5F6");
  strokeWeight(3 * scala);
  fill("#461E4C");
  circle(centerX, centerY, 670 * scala);
  noStroke();

  let diametroPallino = 53 * scala;
  let spacing = 55 * scala; //spazio tra le colonne di pallini

  let raggioCerchio = 292 * scala; //larghezza cerchio fatto dai pallini
  let tuttiICerchi = [];

  let colonne = 11; //colonne di pallini che formano il cerchio
  let startX = centerX - (colonne * spacing) / 2;
  let startY = centerY - (colonne * spacing) / 2;

  for (let riga = 0; riga < colonne; riga++) { //faccio un for dentro un for = cicli annidati --> serve perchè mi devo muovere contemporaneamente sulle due dimensioni riga-colonna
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
  let palliniColoratiSotto18 = round(valorePercentualeSotto18); //round arrotornda il numero all'intero più vicino (per poi colorare quel nuemro di pallini su 100)
  let palliniColoratiSotto15 = round(valorePercentualeSotto15); //quanti di quei pallini sono anche sotto i 15 anni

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

    // Se il pallino fa parte delle sotto i 15, si sovrappone ed è più scuro
    if (p.isSotto15 && vistaUnder === "sotto15") {
      fill("#F3B89C");
      noStroke();
    } else if (p.isSotto18) {
      fill("#EF8D77");
      noStroke();
    } else {
      fill("#583A61");
      noStroke();
    }

    //disegno del pallino in generale, il fill è scritto sopra
    strokeWeight(1.5);
    circle(p.x, p.y, diametroPallino);
  }
  
  interruttoreSwitch(scala);
  interruttoreVista(scala);
  disegnoTarghetta(scala);

}

function interruttoreSwitch (scala){
  let cursoreX;
  push();
//disegno l'interruttore per cambiare da ragazze a ragazzi
  noStroke();
  textFont("Stack Sans Headline");
  fill("#FFFCF2");
  textSize(18 * scala);

  //testo di sinistra
  textAlign(LEFT, BASELINE);
  text("Girls", 80 * scala, 480 * scala);

  //testo di destra
  textAlign(RIGHT, BASELINE);
  text("Boys", 540 * scala, 480 * scala);

  //bottone switch disegno
  noFill();
  stroke("#FFFCF2");
  strokeWeight(2 * scala);
  rect(80 * scala, 500 * scala, 460 * scala, 20 * scala, 10 * scala);

  noStroke();
  fill("#FFFCF2");
  if(vista === "girls"){
    cursoreX = 80;
  }else {
    cursoreX = 515;
  }

  rect(cursoreX * scala, 501 * scala, 24 * scala, 18 * scala, 7 * scala);
  pop();
  
}

function interruttoreVista (scala){
  let cursoreX;
  push();
//disegno l'interruttore per cambiare da ragazze under 18 a ragazze under 15
  noStroke();
  textFont("Stack Sans Headline");
  fill("#FFFCF2");
  textSize(18 * scala);

  //testo di sinistra
  textAlign(LEFT, BASELINE);
  text("Under 18", 80 * scala, 600 * scala);

  //testo di destra
  textAlign(RIGHT, BASELINE);
  text("Under 15", 540 * scala, 600 * scala);

  //disegno bottone
  noFill();
  stroke("#FFFCF2");
  strokeWeight(2 * scala);
  rect(180 * scala, 584 * scala, 250 * scala, 20 * scala, 10 * scala);

  noStroke();
  fill("#FFFCF2");
  if(vistaUnder === "sotto18"){
    cursoreX = 180;
  }else {
    cursoreX = 405;
  }

  rect(cursoreX * scala, 585 * scala, 24 * scala, 18 * scala, 7 * scala);
  pop();
  
}

function disegnoTarghetta(scala){
  push();
  //disegno delle targhette
  let yTarghette = height - 77 * scala;

  targhetta(80 * scala, yTarghette, scala);
  targhetta(410 * scala, yTarghette, scala);
  targhetta(740 * scala, yTarghette, scala);
  targhetta(width -330 * scala, yTarghette, scala);
  //testi delle targhette
  fill("#FFFCF2");
  textFont("Stack Sans Headline");
  textSize(18 * scala);
  textAlign(CENTER, BASELINE);
  let yTesto = yTarghette + 30 * scala;
  text("Level of Education", 205 * scala, yTesto);
  text("Residence", 535 * scala, yTesto);
  text("Level of Wealth", 865 * scala, yTesto);
  text("View the Overview", width - 205 * scala, yTesto);

  pop();
}

function targhetta (x, y, scala){
  //disegno dei rettangoli sotto delle targhette
  let wTarghetta = 250 * scala;
  let hTarghetta = 50 * scala;
  let d = 30 * scala;

  noStroke();
  fill("#C69B4C");
  rect(x, y, wTarghetta, hTarghetta);

  fill("#56310f");
  circle(x, y, d);
  circle(x, y + hTarghetta, d);
  circle(x + wTarghetta, y, d);
  circle(x + wTarghetta, y + hTarghetta, d);

}

function mousePressed(){
  let scala = min(width/1920, height/1080);

  //mousePressed per bottone ragazze - ragazzi
  let sx1 = 80 * scala;
  let sx2 = 540 * scala;
  let sy1 = 470 * scala;
  let sy2 = 539 * scala;
  let centroSwitch = 310 * scala;

  let dentroSwitchX = mouseX >= sx1 && mouseX <= sx2;
  let dentroSwitchY = mouseY >= sy1 && mouseY <= sy2;

  if (dentroSwitchX && dentroSwitchY){
    if(mouseX < centroSwitch){
      vista = "girls";
    }else {
      vista = "boys"; //per i maschi c'è ancora da fare la biglia con i valori quindi se la cambiamo non succede niente
    }
  }
 
 //mousePressed per bottone under 18 - under 15
  //zona cliccabile dell'interruttore under 18 - under 15
  let x1 = 80 * scala;
  let x2 = 540 * scala;
  let y1 = 575 * scala;
  let y2 = 610 * scala;

  let centro = 305 * scala; // centro dell'interruttore

  //spazio in cui poter cliccare per cambiare valore
  let dentroOrizzontale = mouseX >= x1 && mouseX <= x2;
  let dentroVerticale = mouseY >= y1 && mouseY <= y2;

  if (dentroOrizzontale && dentroVerticale){
    if(mouseX <centro){
      vistaUnder = "sotto18";
    } else {
    vistaUnder = "sotto15";
  }
  }

  //click sulle targhette in basso
  let yTarghetteSopra = height - 77 * scala;
  let yTarghetteSotto = yTarghetteSopra + 50 * scala;
  let dentroTargY = mouseY >= yTarghetteSopra && mouseY <= yTarghetteSotto;
  
  let eduX1 = 80 * scala;
  let eduX2 = 330 * scala;
  let dentroEduX = mouseX >= eduX1 && mouseX <= eduX2;

  let resX1 = 410 * scala;
  let resX2 = 660 * scala;
  let dentroResX = mouseX >= resX1 && mouseX <= resX2;

  let weaX1 = 740 * scala;
  let weaX2 = 990 * scala;
  let dentroWeaX = mouseX >= weaX1 && mouseX <= weaX2;

  let ovX1 = width - 330 * scala;
  let ovX2 = width - 80 * scala;
  let dentroOvX = mouseX >= ovX1 && mouseX <= ovX2;

  //collegamenti targhette - pagine
  if(dentroEduX && dentroTargY){
    window.location.href = "education.html?country=" + encodeURIComponent(selectedCountry);
  }

  if(dentroResX && dentroTargY){
    window.location.href = "residence.html?country=" + encodeURIComponent(selectedCountry);
  }

  if(dentroWeaX && dentroTargY){
    window.location.href = "wealth.html?country=" + encodeURIComponent(selectedCountry);
  }

  if(dentroOvX && dentroTargY){
    window.location.href = "overview.html?country=" + encodeURIComponent(selectedCountry);
  }

}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
