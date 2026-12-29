let iconaInfo, iconaTeam; //icone menu
let continente = "Africa"; //continente letto dall'url da cui si è arrivati

let totalePaese = null; //legge la fascia del paese per lo sfondo

let myTable;
let selectedCountry = "";

//percentuali urban e rural
let noEducation = null;
let primary = null;
let secondary = null;


//colori pagina
let coloreTesto = "#FFFCF2";
let colorePallinoVuoto = [255, 252, 242, 25]; //pallini non colorati
let coloreBottoni = "#7A4E2D"; //marrone targhette 

let descrizione = "Here each marble represents a sample of girls with a different level of education. The highlighted part shows the percentage of girls in that sample who were married before the age of 18.";

//posizioni 
let margineSinistro = 80;

//targhette education, residence e wealth 
let bottoniFiltri = [
  { testo: "Education", pagina: "education.html", y: 680 },
  { testo: "Residence", pagina: "residence.html", y: 750 },
  { testo: "Wealth", pagina: "wealth.html", y: 820 }
];

let bottoneW = 210;
let bottoneH = 42;

//ripiano
let yRipiano; //altezz ripiano
let coloreMobile = "#4E3118"; //fronte mobile 
let colorePiano = "#9C7335"; //piano 
let coloreBordoPiano = "#C9B79C"; //linea ta piano fronte 
let spessoreRipiano = 24; //spessore piano appoggio
let altezzaMobile = 160; //altezza frontale sotto ripiano

//paesi per barra di ricerca
let paesiContinente = {

  Africa: ['Algeria', 'Angola', 'Benin', 'Burkina Faso', 'Burundi', 'Cabo Verde', 
  'Cameroon', 'Central African Republic', 'Chad', 'Comoros', 'Congo', 
  "Côte d'Ivoire", 'Democratic Republic of the Congo', 'Djibouti', 'Egypt', 
  'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia', 
  'Ghana', 'Guinea', 'Guinea-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 
  'Madagascar', 'Malawi', 'Mali', 'Mauritania', 'Morocco', 'Mozambique', 
  'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'Sao Tome and Principe', 'Senegal', 
  'Sierra Leone', 'Somalia', 'South Africa', 'South Sudan', 'Sudan', 
  'United Republic of Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe'],

  Americas: ['Antigua and Barbuda', 'Argentina', 'Bahamas', 'Barbados', 'Belize', 
  'Bolivia (Plurinational State of)', 'Brazil', 'Canada', 'Chile', 'Colombia', 
  'Costa Rica', 'Cuba', 'Dominica', 'Dominican Republic', 'Ecuador', 
  'El Salvador', 'Grenada', 'Guatemala', 'Guyana', 'Haiti', 'Honduras', 
  'Jamaica', 'Mexico', 'Nicaragua', 'Panama', 'Paraguay', 'Peru', 
  'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 
  'Suriname', 'Trinidad and Tobago', 'Turks and Caicos Islands', 
  'United States', 'Uruguay', 'Venezuela (Bolivarian Republic of)'],

  Asia: ['Afghanistan', 'Armenia', 'Azerbaijan', 'Bangladesh', 'Bhutan', 'Cambodia', 
  'China', "Democratic People's Republic of Korea", 'Georgia', 'India', 
  'Indonesia', 'Iran (Islamic Republic of)', 'Iraq', 'Israel', 'Jordan', 
  'Kazakhstan', 'Kyrgyzstan', "Lao People's Democratic Republic", 'Lebanon', 
  'Malaysia', 'Maldives', 'Mongolia', 'Myanmar', 'Nepal', 'Oman', 
  'Pakistan', 'Philippines', 'Qatar', 'Saudi Arabia', 'Singapore', 
  'Sri Lanka', 'State of Palestine', 'Syrian Arab Republic', 'Tajikistan', 
  'Thailand', 'Timor-Leste', 'Turkmenistan', 'Türkiye', 'Uzbekistan', 
  'Viet Nam', 'Yemen'],

  Europe: ['Albania', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 
  'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 
  'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 
  'Ireland', 'Italy', 'Kosovo (UNSCR 1244)', 'Latvia', 'Lithuania', 
  'Luxembourg', 'Malta', 'Montenegro', 'Netherlands', 'North Macedonia', 
  'Norway', 'Poland', 'Portugal', 'Republic of Moldova', 'Romania', 
  'Russian Federation', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 
  'Sweden', 'Switzerland', 'Ukraine', 'United Kingdom'],

  Oceania: ['Australia', 'Fiji', 'Kiribati', 'Marshall Islands', 'Micronesia (Federated States of)', 
  'Nauru', 'New Zealand', 'Palau', 'Papua New Guinea', 'Samoa', 
  'Solomon Islands', 'Tonga', 'Tuvalu', 'Vanuatu']

};

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

   //icone menu
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");

  // legge il parametro passato nell’URL --> tipo ?country=Algeria
  let params = getURLParams();
  if (params.country) { // va a prendere il valore che si trova dentro la chiave country dell'URL
    selectedCountry = decodeURIComponent(params.country); //ripulisce il nome del country da simboli strani, accenti ecc
  }

  if (params.continente) {
    continente = decodeURIComponent(params.continente);
  }

  percentualiIstruzione();

  //bottoni menu: a destra sempre pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono da bordo finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaFreccia, 'paese.html?country=' + encodeURIComponent(selectedCountry) + '&continente=' + encodeURIComponent(continente), "Go back");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "The project and our purpose");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Our team");

  //barra di ricerca
  let xRicerca = margine * 2 + diametroBottone;
  let larghezzaRicerca = width - xRicerca - (diametroBottone * 2 + margine * 3/2) - margine;
  ricercaPaesi(xRicerca, margine, larghezzaRicerca, paesiContinente);ss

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
        if (disaggregationVal === "Total") {
          totalePaese = valNumero; //dato del paese per lo sfondo
        }
        console.log(areaVal, disaggregationVal)
      }
    }
  }
}

function draw(){
  background("#461E4C");

  let scala = min(width / 1920, height /1080);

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

   //descrizione sotto il titolo
  textSize(19 * scala);
  textLeading(24 * scala);
  fill(coloreTesto);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  text(descrizione, margineSinistro * scala, 265 * scala, 480 * scala);

    //tre biglie
  let coloreNumero = coloriBiglie.ragazze18;
  let centroY = yRipiano - 215 * scala; //bordo inferiore biglia tocca ripiano
  let distanzaBiglie = 460 * scala; //distanza tra centri biglie
 let inizioSpazio = margine + bottoneW * scala + margine; //a destra bottoni lascia  margine
  let fineSpazio = width - margine; //bordo destro - margine
  let xBiglia2 = (inizioSpazio + fineSpazio) / 2; //biglia primary centro spazio libero
  let xBiglia1 = xBiglia2 - distanzaBiglie; //biglia no education sinistra
  let xBiglia3 = xBiglia2 + distanzaBiglie; //biglia secondary destra
  disegnaBiglia(xBiglia1, centroY, noEducation, coloreNumero, scala);
  disegnaBiglia(xBiglia2, centroY, primary, coloreNumero, scala);
  disegnaBiglia(xBiglia3, centroY, secondary, coloreNumero, scala);

  //numeri laterali in grande
  let testoNoEducation = "";
  if(noEducation !== null){
    testoNoEducation = noEducation + "%";
  }else{
    testoNoEducation = "No data"
  }

  let testoPrimary = "";
  if(primary !== null){
    testoPrimary = primary + "%";
  }else{
    testoPrimary = "No data"
  }

  let testoSecondary = "";
  if(secondary !== null){
    testoSecondary = secondary + "%";
  }else{
    testoSecondary = "No data"
  }

    let yNumeri = centroY - 255 * scala; //altezza numeri sopra biglie
  testoLaterale(xBiglia1, yNumeri, testoNoEducation, coloreNumero, scala);
  testoLaterale(xBiglia2, yNumeri, testoPrimary, coloreNumero, scala);
  testoLaterale(xBiglia3, yNumeri, testoSecondary, coloreNumero, scala);

   disegnaTarghetta("No Education", xBiglia1);
  disegnaTarghetta("Primary Education", xBiglia2);
  disegnaTarghetta("Secondary+ Education", xBiglia3);
  disegnoTarghetta(scala);
}

function disegnaBiglia(centerX, centerY, percentuale, colore, scala){
    
  stroke(coloreSfondoDaPercentuale(totalePaese));
  strokeWeight(5 * scala);

  let sfondoTrasparente = color(coloreSfondoDaPercentuale(totalePaese));
  sfondoTrasparente.setAlpha(140);
  fill(sfondoTrasparente);
  circle(centerX, centerY, 450 * scala);

  noStroke();

   let diametroPallino = 34 * scala;
    let spacing = 36 * scala; //spazio tra colonne di pallini

   let raggioCerchio = 212 * scala; //larghezza cerchio fatto da pallini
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
      fill(colorePallinoVuoto);
      noStroke();
    }

    //disegno del pallino in generale, il fill è scritto sopra
    strokeWeight(1.5);
    circle(p.x, p.y, diametroPallino);
  }
}

function testoLaterale(x, y, numero, colore, scala){
  textFont("Blinker");
  textStyle(BOLD);
  fill(colore);
  textSize(80 * scala);
  textAlign(CENTER, BASELINE);
  text(numero, x, y);

}

function disegnoTarghetta(scala){
  push();
  let sopraBottone = false; // vero se mouse è sopra bottoni

  //targhette education residence e wealth
  for (let i = 0; i < bottoniFiltri.length; i++) {
    let b = bottoniFiltri[i];
       let x = margine; //allineati a freccia in alto
    let y = b.y * scala;
    let w = bottoneW * scala;
    let h = bottoneH * scala;

    targhetta(x, y, scala);

    //hover schiarisce bottone
    if (mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h) {
      sopraBottone = true;
      noStroke();
      fill(255, 252, 242, 35);
      rect(x, y, w, h, h / 2);
    }


    // bottone della pagina in cui sono ha un anello esterno più chiaro (come filtro home)
    if (b.pagina === "education.html") {
      noFill();
      stroke("#FFFCF2");
      strokeWeight(1.5);
      rect(x - 4, y - 4, w + 8, h + 8, h / 2 + 4);
    }

    //testi targhette
    noStroke();
    fill(coloreTesto);
    textFont("Blinker");
    textStyle(NORMAL);
    textSize(22 * scala);
    textAlign(CENTER, CENTER);
    text(b.testo, x + w / 2, y + h / 2);
  }

  pop();

  //manina mouse è sopra 
  if (sopraBottone) cursor(HAND);
  else cursor(ARROW);
}

function targhetta (x, y, scala){
  // rettangoli sotto targhette
  let wTarghetta = bottoneW * scala;
  let hTarghetta = bottoneH * scala;

  fill(coloreBottoni);
  stroke(coloreTesto);
  strokeWeight(2 * scala);
  rect(x, y, wTarghetta, hTarghetta, hTarghetta / 2);

}

///targhetta 
function disegnaTarghetta(nome, xCentro) {
  let w = 230; //larghezza (+ larga home)
  let h = 46; //altezza 
  let xT = xCentro - w / 2; //angolo alto sinistra 
  let yT = yRipiano + spessoreRipiano + (altezzaMobile - h) / 2; //centrata verticalmente 
  let raggioAngolo = 9; // scavati angoli

  let oroTarga = "#D6AE58";

  noStroke();

  //linguette  
  fill(oroTarga);
  ellipse(xCentro, yT, 36, 16);
  ellipse(xCentro, yT + h, 36, 16);
  fill(oroTarga);
  ellipse(xCentro, yT + 1, 28, 10);
  ellipse(xCentro, yT + h - 1, 28, 10);

  //targhetta
  fill(oroTarga);
  formaTarghetta(xT, yT, w, h, raggioAngolo);
  fill(oroTarga);
  formaTarghetta(xT + 3, yT + 3, w - 6, h - 6, raggioAngolo);

  //viti 
  disegnaVite(xT + 10, yT + h / 2);
  disegnaVite(xT + w - 10, yT + h / 2);

  //nome livello istruzione
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(16);
  fill("#FFFCF2");
  text(nome, xCentro, yT + h / 2);
}

//forma targhetta  
function formaTarghetta(x, y, w, h, r) {
  
  let angoli = [ // cerchi angoli  
    [x, y, 90],         // alto sinistra
    [x + w, y, 180],    // alto destra
    [x + w, y + h, 270],// basso destra
    [x, y + h, 360]     // basso sinistra
  ];

  beginShape();
  for (let i = 0; i < angoli.length; i++) { // angoli
    let cx = angoli[i][0]; //centro arco
    let cy = angoli[i][1];
    let partenza = angoli[i][2];

    for (let t = 0; t <= 90; t += 10) { //arco 
      let a = radians(partenza - t);
      vertex(cx + cos(a) * r, cy + sin(a) * r); //arco con cos e sin
    }
  }
  endShape(CLOSE);
}

//vite targhetta
function disegnaVite(x, y) {
  
  //testa vite
  fill("#DCD6C8");
  strokeWeight(1);
  circle(x, y, 7);

  //linea vite
  line(x - 2, y + 2, x + 2, y - 2);
  noStroke();
}


function disegnaRipiano() {
  //frontale ripiano
  noStroke();
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile); //inizia sotto piano appoggio

  //piano appoggio
  fill(colorePiano);
  rect(0, yRipiano, width, spessoreRipiano);

  //linea tra piano e fronte 
  fill(coloreBordoPiano);
  rect(0, yRipiano + spessoreRipiano - 6, width, 6);
}

function mousePressed(){

  if (mouseSuRicerca) return;

  let scala = min(width/1920, height/1080);

  //bottoni education, residence e wealth
  for (let i = 0; i < bottoniFiltri.length; i++) {
    let b = bottoniFiltri[i];
    let x1 = margine; //bordo sinistro allineato a freccia
    let x2 = x1 + bottoneW * scala; //bordo destro
    let y1 = b.y * scala; //bordo superiore
    let y2 = y1 + bottoneH * scala; //bordo inferiore

    //collegamenti targhette - pagine
    //?country x trovare la pagina scelta e &continent x tornare al continente 
    if (mouseX >= x1 && mouseX <= x2 && mouseY >= y1 && mouseY <= y2) {
      window.location.href = b.pagina + "?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
