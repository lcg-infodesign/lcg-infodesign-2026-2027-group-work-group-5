let iconaContinente, iconaInfo, iconaTeam; //icone menu
let continente = "Africa"; //continente letto dall'url da cui si è arrivati

let myTable;
let selectedCountry = "";

//percentuali urban e rural
let noEducation = 0;
let primary = 0;
let secondary = 0;

//ripiano
let yRipiano; //altezza del ripiano
let coloreMobile = "#7D6680"; //colore del frontale del mobile
let spessoreRipiano = 16; //spessore del piano d'appoggio
let altezzaMobile = 80; //altezza del frontale sotto il ripiano

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

   //icone menu
  iconaContinente = await loadImage("assets/icone/continentesingolo.svg");
  iconaInfo = await loadImage("assets/icone/info.svg");
  iconaTeam = await loadImage("assets/icone/team.svg");

  // legge il parametro passato nell’URL --> tipo ?country=Algeria
  let params = getURLParams();
  if (params.country) { // va a prendere il valore che si trova dentro la chiave country dell'URL
    selectedCountry = decodeURIComponent(params.country); //ripulisce il nome del country da simboli strani, accenti ecc
  }

  if (params.continente) {
    continente = decodeURIComponent(params.continente);
  }

  percentualiIstruzione();

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaContinente, 'continente.html?continente=' + continente, "Torna al continente");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "Il progetto e i dati");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Il team");
}

function percentualiIstruzione(){
  for (let numRiga = 0; numRiga < myTable.getRowCount(); numRiga++){
    let areaVal = myTable.getString(numRiga, "area");
    let sexVal = myTable.getString(numRiga, "sex");
    let indicatorVal = myTable.getString(numRiga, "indicator");
    let measureVal = myTable.getString(numRiga, "measure");
    let disaggregationVal = myTable.getString(numRiga, "disaggregation");

    if (areaVal === selectedCountry && sexVal === "Women" && indicatorVal === "Married by 18" && measureVal === "Percent") {
      let valNumero = parseFloat(myTable.getString(numRiga, "value"));

      if (Number.isFinite(valNumero)){
        if (disaggregationVal === "None"){
          noEducation = valNumero;
        }
        if (disaggregationVal === "Primary") {
          primary = valNumero;
        }
        if (disaggregationVal === "Secondary or higher"){
          secondary = valNumero;
        }
        console.log(areaVal, disaggregationVal)
      }
    }
  }
}

function draw(){
  background("#461E4C");

  let scala = min(width / 1920, height /1080);

  spessoreRipiano = 16 * scala;
  altezzaMobile = 110 * scala;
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
  textFont("Poppins");
  textStyle(BOLD);
  textSize(88 * scala);
  textAlign(LEFT, BASELINE);
  text(nomePaese, 76 * scala, 239 * scala);
  textFont("Stack Sans Headline");
  textStyle(NORMAL); 

  //sottotitolo che varia
  let titoloGrassetto = "girls under 18";

  textSize(22 * scala);
  fill("#FFFCF2");
  textStyle(NORMAL);
  text("Child Marriage for ", 81 * scala, 284 * scala);

  let larghezza = fontWidth("Child Marriage for "); //per personalizzare anche la dicitura del sottotitolo
  textStyle(BOLD);
  text(titoloGrassetto, 81 * scala + larghezza, 284 * scala);
  // textStyle(NORMAL);

  // textAlign(LEFT, TOP);

  //tre biglie
  let coloreNumero = "#EFB39D";
  let centroY = yRipiano - 215 * scala; //così il bordo inferiore della biglia tocca il ripiano
  disegnaBiglia(320 * scala, centroY, noEducation, coloreNumero, scala);
  disegnaBiglia(850 * scala, centroY, primary, coloreNumero, scala);
  disegnaBiglia(1350 * scala, centroY, secondary, coloreNumero, scala);

  //numeri laterali in grande
  let testoNoEducation = "";
  if(noEducation !== 0){
    testoNoEducation = noEducation + "%";
  }else{
    testoNoEducation = "Non\nSpecificato"
  }

  let testoPrimary = "";
  if(primary !== 0){
    testoPrimary = primary + "%";
  }else{
    testoPrimary = "Non\nSpecificato";
  }

  let testoSecondary = "";
  if(secondary !== 0){
    testoSecondary = secondary + "%";
  }else{
    testoSecondary = "Non\nSpecificato";
  }

  testoLaterale(585 * scala, 390 * scala, testoNoEducation, "No education", coloreNumero, scala);
  testoLaterale(1135 * scala, 390 * scala, testoPrimary, "Primary education", coloreNumero, scala);
  testoLaterale(1680 * scala, 390 * scala, testoSecondary, "Secondary education\nor higher", coloreNumero, scala);

  disegnoTarghette(scala);
}

function disegnaBiglia(centerX, centerY, percentuale, colore, scala){
    stroke("#87D5F6");
  strokeWeight(3 * scala);
  fill("#461E4C");
  circle(centerX, centerY, 430 * scala);
  noStroke();

  let diametroPallino = 31 * scala;
  let spacing = 34 * scala; //spazio tra le colonne di pallini

  let raggioCerchio = 242 * scala; //larghezza cerchio fatto dai pallini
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

  let pallini100 = tuttiICerchi.slice(0, 100);

  //curva di quanti pallini colorare su 100
  let palliniColorati = round(percentuale);

  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i]; // scegliamo un solo pallino tra i 100 usando l'indice i

    // creiamo l'onda centrale basata sul seno della coordinata x
    let normalX = map(p.x, centerX - raggioCerchio, centerX + raggioCerchio, -PI, PI); //map converte la coordinata x del singolo pallino(p) in un valore compreso tra meno pigreco e pigreco
    // serve mettere anche centerX-raggioCerchio, ... perche voglio che i pallini colorati a curva stiano compresi tra i deu bordi più estremi a destra e sinistra del cerchio  
    let curvaY = centerY + sin(normalX) * 45 * scala; // 45*scala dà l'altezza della curva
 
    p.distCurva = abs(p.y - curvaY); //distCurva è una proprietà relativa a ogni palllino
    //con abs ricaviamo il valore assoluto della distanza tra la y del pallino e la y della curva (che ancora non è fatta di pallini colorati)
    //serve il valore assoluto perchè il risultato della sottrazione potrebbe anche essere negativo, in quel caso sort (che è dopo) oridnerebbe i pallini in modo sballato 
  }

  // ordiniamo i pallini in base alla vicinanza a questa curva fluida (che ancora è trastarente! stiamo decidendo i pallini che POI verranno colorati )
  pallini100.sort((a, b) => a.distCurva - b.distCurva); //stessa cosa dell'ordine dei pallini ma non si tratta di vicinanza al centro ma alla curva

  for (let i = 0; i < pallini100.length; i++) {
    pallini100[i].isColorato = (i < palliniColorati); // la proprietà isFemmina potrà valere solo true o false
    //(i < palliniColorati) è una condizione di confronto booleana: i è l'indice di ciasscun pallino (da 0 a 99), palliniColorati è il numero totale di pallini che dobbiamo colorare (tipo se in Angola la percentuale delle ragazze è 23%, palliniColorati sarà 23).
    //se il valore è maggiore, allora la condizione è falsa  e i pallini non si coloreranno
  }

  //disegno pallini
  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i];

    // Se il pallino fa parte delle sotto i 15, si sovrappone con il colore dedicato
    if (p.isColorato) {
      fill(colore);
      noStroke();
    } else {
      fill("#583A61");
      noStroke();
    }

    //disegno del pallino in generale, il fill è scritto sopra
    strokeWeight(1.5);
    circle(p.x, p.y, diametroPallino);
  }
}

function testoLaterale(x, y, numero, etichetta, colore, scala){
  textFont("Poppins");
  textStyle(BOLD);
  fill(colore);
  textSize(80 * scala);
  textAlign(CENTER, BASELINE);
  text(numero, x, y);

  textFont("Stack Sans Headline");
  textStyle(NORMAL);
  fill("#FFFCF2");
  textSize(20 * scala);
  textAlign(CENTER, TOP);
  text(etichetta, x, y + 28 * scala);
}
function disegnoTarghette(scala){
  push();
  //disegno delle targhette
  let yTarghette = height - 77 * scala;

  targhetta(80 * scala, yTarghette, scala);
  targhetta(410 * scala, yTarghette, scala);
  targhetta(740 * scala, yTarghette, scala);
  targhetta(width -660 * scala, yTarghette, scala);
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
  text("Back to single view", width - 535 * scala, yTesto);
  text("View the Overview", width - 205 * scala, yTesto);

  pop();
}

function targhetta (x, y, scala){
  //disegno dei rettangoli sotto delle targhette
  let wTarghetta = 250 * scala;
  let hTarghetta = 50 * scala;

  noStroke();
  fill("#C69B4C");
  rect(x, y, wTarghetta, hTarghetta, 50);

}

//disegno ripiano
function disegnaRipiano() {
  //frontale ripiano
  noStroke();
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile); //inizia sotto piano d'appoggio 

  //piano d'appoggio
  fill(200, 180, 205, 170);
  rect(0, yRipiano, width, spessoreRipiano);

  //ombra sotto il ripiano
  fill(70, 30, 76, 90);
  rect(0, yRipiano + spessoreRipiano, width, 4);
}

function mousePressed(){
  let scala = min(width/1920, height/1080);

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

  let backX1 = width - 660 * scala;
  let backX2 = width - 410 * scala;
  let dentroBack = mouseX >= backX1 && mouseX <= backX2;

  let ovX1 = width - 330 * scala;
  let ovX2 = width - 80 * scala;
  let dentroOvX = mouseX >= ovX1 && mouseX <= ovX2;

  //collegamenti targhette - pagine
  //?country per trovare la pagina scelta e &continent per tornare al continente su cui si era già
  if(dentroEduX && dentroTargY){
    window.location.href = "education.html?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
  }

  if(dentroResX && dentroTargY){
    window.location.href = "residence.html?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
  }

  if(dentroWeaX && dentroTargY){
    window.location.href = "wealth.html?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
  }

  if(dentroBack && dentroTargY){
    window.location.href = "paese.html?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
  }

  if(dentroOvX && dentroTargY){
    window.location.href = "overview.html?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
  }

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
