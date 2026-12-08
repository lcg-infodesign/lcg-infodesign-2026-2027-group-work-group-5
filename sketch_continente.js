let iconaHome, iconaInfo, iconaTeam; //icone menu

let myTable;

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

  America: ['Antigua and Barbuda', 'Argentina', 'Bahamas', 'Barbados', 'Belize', 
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

  Europa: ['Albania', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 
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

let continente; //continente scelto
let paesi; //paesi del relativo continente

let paesiConDati = {}; // variabile per ora vuota, per verificare quali paesi hanno dati nel CSV
let datiBiglie = {}; // variabile per salvare i dati della biglia illustrata di ogni paese

//dati biglie
let diametro = 44;
let spazioX = 145; //distanze orizzontali e verticali tra ogni biglia
let spazioY = 115; 

let hoveredCountry; //chiamo la variabile vuota del paese su cui va il mouse
let filtroAttivo="tutte" //faccio si che di base si apra con tutti i filtri selezionati al'inizio

//ripiano
let yRipiano; //altezza del ripiano
let coloreMobile = "#7D6680"; //colore del frontale del mobile
let spessoreRipiano = 16; //spessore del piano d'appoggio
let altezzaMobile = 80; //altezza del frontale sotto il ripiano

//coordinate bottoni filtro a sinistra
let filtroX = 140;
let filtroYInizio = 195;
let bottoneW = 78;
let bottoneH = 26;
let bottoneSpazio = 32;

let imgBarattolo;



async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  //menu
  iconaHome = ("assets/icone/home.svg");
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");

  //barattolo
  imgBarattolo = await loadImage("assets/barattolo.png");
  

  let params = getURLParams();
  if (params.continente) {
    continente = params.continente;
  } else {
    continente = "Africa";
  }

  //per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente la pagina già col filtro attivo:
  if (params.filtro) {
  filtroAttivo = decodeURIComponent(params.filtro);
  }


  paesi = paesiContinente[continente]; //dalla lista con tutti i paesi prende quella scelta

  verificaDisponibilitaDati();

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaHome, 'homepage.html', "Torna alla home");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "Il progetto e i dati");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Il team");

  //barra di ricerca
  let xRicerca = margine * 2 + diametroBottone;
  let larghezzaRicerca = width - xRicerca - (diametroBottone * 2 + margine * 3/2) - margine;
  
  ricercaPaesi(xRicerca, margine, larghezzaRicerca, paesiContinente);
}

//ciclo che scorre uno alla volta tutti i paesi dell'array paesi 
function verificaDisponibilitaDati() {
  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i];
    let haDati = false; //per ogni paese parte ipotizzando che non abbia dati

    let pct15=null;
    let pctMaschi=null; //variabili per ogni paese che partono vuote

    for (let r = 0; r < myTable.getRowCount(); r++) {
      let areaVal = myTable.getString(r, "area");
      if (areaVal !== paese) continue; //così non legge anche gli altri paesi, con continue

      let measureVal = myTable.getString(r, "measure");
      let disaggregationVal = myTable.getString(r, "disaggregation");
      let valNumero = parseFloat(myTable.getString(r, "value"));

      if (measureVal ==="Percent"&&Number.isFinite(valNumero)){
        if(disaggregationVal==="Total") haDati = true;
        if (disaggregationVal==="Before age 15") pct15 =valNumero;
        if(disaggregationVal==="Boys") pctMaschi =valNumero;
      } //controllo che la riga sia una percentuale, che i valori corrispondano con il totale, con le ragazze sopra i 15 e i maschi, e che il numero sia valido
    }
      
    paesiConDati[paese] = haDati; //salva il risultato true o false dentro alla variabile

    //se il paese ha dati, calcola e salva i punti della biglia illustrata a partire dalla biglia a 100 pallini
    if (haDati) {
    let infoBiglia= calcolaDatiBigliaPaese(myTable, paese);
      infoBiglia.pct15 = pct15;
      infoBiglia.pctMaschi=pctMaschi;
      datiBiglie[paese]= infoBiglia;
  }
 }
}

//se il paese deve stare acceso (perche con hover)
    function restaAccesa(paese){
      if (filtroAttivo ==="tutte") return true;

      let haDati = paesiConDati[paese]&& datiBiglie[paese]&&Number.isFinite(datiBiglie[paese].pct18);
      if(filtroAttivo==="No Data") return !haDati;
      if (!haDati) return false;
     //se il paese ha dati e un valore numerico valido in pet 18.. allora se il filtro è nodata, mi restituisce solo ciò che è true nei paesi senza dati, se invece non ha dati e il filtro è una fascia numerica, sta spento

    let p = datiBiglie[paese].pct18;
    if (filtroAttivo==="0-25%") return p <=25;
    if (filtroAttivo=== "26-50%") return p>25 &&p <=50;
    if (filtroAttivo==="50+%") return p>50;
    return true; //p viene salvato nella function datibigliepaesi, e si attiva solo se sta nella determinata fascia
  }

    //bottoni 
    function disegnaSinistra(){
      noStroke();
      fill("#FFFCF2");
      textAlign(LEFT, TOP);
      textSize(14);
      text("Child marriages rate:", filtroX, filtroYInizio-26);

      let opzioni =["0-25%", "26-50%", "50+%", "No Data", "All"]
      let valori = ["0-25%", "26-50%", "50+%", "No Data", "All"] //opzioni è la scritta sul bottone, valori è ciò a cui associamo nel codice
        for (let i = 0; i < opzioni.length; i++) {
          let y = filtroYInizio + i * bottoneSpazio; //mette ogni bottone uno sotto l’altro (spostandosi tenendo conto dello spazio tra essi)
          let scelto = (filtroAttivo === valori[i]); //è true solo per il bottone che corrisponde al filtro attivo in quel momento, quindi si colora
            if (scelto) { //se il bottone è scelto, cambia il colore

      fill("#F6D48B");
      noStroke();
      } else {
      fill("#461E4C");
      stroke("#FFFCF2");
      strokeWeight(1);
      }
      rect(filtroX, y, bottoneW, bottoneH, 6);

      noStroke();
      fill(scelto ? "#461E4C" : "#FFFCF2");
      textAlign(CENTER, CENTER);
      textSize(12);
      text(opzioni[i], filtroX + bottoneW / 2, y + bottoneH / 2);
     }
    
//legenda
  let yLegenda = filtroYInizio + opzioni.length * bottoneSpazio + 16;
  noStroke();
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textSize(14);
  text("Marble drawing:", filtroX, yLegenda);

  textAlign(LEFT, CENTER);
  textSize(12);

  //primo pallino
  fill("#EF8D77");
  circle(filtroX + 7, yLegenda + 32, 11);
  fill("#FFFCF2");
  text("Girls under 18", filtroX + 20, yLegenda + 32);

  //secondo pallino
  fill("#EEB9A0");
  circle(filtroX + 7, yLegenda + 54, 11);
  fill("#FFFCF2");
  text("Girls under 15", filtroX + 20, yLegenda + 54);

  //terzo pallino
  fill("#FFDF6B");
  circle(filtroX + 7, yLegenda + 76, 11);
  fill("#FFFCF2");
  text("Boys under 18", filtroX + 20, yLegenda + 76);

}
    

//disegna a destra il nome del paese e le percentuali quando passi sopra una biglia con dati
function disegnaPannelloDestra(xDestra, yDestra) {
  if (!hoveredCountry || !datiBiglie[hoveredCountry]) return; //funziona solo se il mouse ci passa sopra

  let d = datiBiglie[hoveredCountry]; //la funzione datibiglije riceve il paese su cui si passa sopra

  noStroke(); //nome del paese
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textSize(28);
  text(hoveredCountry, xDestra, yDestra);


  textSize(14);

  fill("#EF8D77");
  circle(xDestra + 7, yDestra + 52, 11);
  fill("#FFFCF2");
  text("Child marriage for girls under 18: " + d.pct18 + "%", xDestra + 20, yDestra + 45);

  fill("#EEB9A0");
  circle(xDestra + 7, yDestra + 78, 11);
  fill("#FFFCF2");
  let t15 = Number.isFinite(d.pct15) ? d.pct15 + "%" : "No data";
  text("Child marriage for girls under 15: " + t15, xDestra + 20, yDestra + 71);

  fill("#E2B159");
  circle(xDestra + 7, yDestra + 104, 11);
  fill("#FFFCF2");
  let tBoys = Number.isFinite(d.pctMaschi) ? d.pctMaschi + "%" : "No data";
  text("Child marriage for boys under 18: " + tBoys, xDestra + 20, yDestra + 97);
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


///disegno la targhetta dorata con il nome del continente, centrata sotto il barattolo
function disegnaTarghetta(nome, xCentro) {
  let w = 120; //larghezza targhetta
  let h = 46; //altezza targhetta
  let xT = xCentro - w / 2; //angolo in alto a sinistra della targhetta
  let yT = yRipiano + spessoreRipiano + (altezzaMobile - h) / 2; //centrata verticalmente 
  let raggioAngolo = 9; //quanto sono scavati gli angoli

  let oroTarga = "#D6AE58";

  noStroke();

  //linguette sopra e sotto 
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

  //viti ai lati
  disegnaVite(xT + 10, yT + h / 2);
  disegnaVite(xT + w - 10, yT + h / 2);

  //nome del continente
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(16);
  fill("#FFFCF2");
  text(nome, xCentro, yT + h / 2);
}

//forma della targhetta precisa 
function formaTarghetta(x, y, w, h, r) {
  
  let angoli = [ //disegno cerchi per fare angoli scavati 
    [x, y, 90],         //in alto a sinistra
    [x + w, y, 180],    //in alto a destra
    [x + w, y + h, 270],//in basso a destra
    [x, y + h, 360]     //in basso a sinistra
  ];

  beginShape();
  for (let i = 0; i < angoli.length; i++) { //scorro i quattro angoli
    let cx = angoli[i][0]; //centro arco
    let cy = angoli[i][1];
    let partenza = angoli[i][2];

    for (let t = 0; t <= 90; t += 10) { //disegno l'arco 
      let a = radians(partenza - t);
      vertex(cx + cos(a) * r, cy + sin(a) * r); //disegno l'arco con il coseno e il seno
    }
  }
  endShape(CLOSE);
}

//vite della targhetta
function disegnaVite(x, y) {
  
  //testa vite
  fill("#DCD6C8");
  strokeWeight(1);
  circle(x, y, 7);

  //linea vite
  line(x - 2, y + 2, x + 2, y - 2);
  noStroke();
}

//funzione per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente la pagina già col filtro attivo
function impostaFiltro(nuovoFiltro) {
  filtroAttivo = nuovoFiltro;
  let nuovoUrl = (nuovoFiltro === "tutte")
    ? "continente.html?continente=" + encodeURIComponent(continente)
    : "continente.html?continente=" + encodeURIComponent(continente) + "&filtro=" + encodeURIComponent(nuovoFiltro);
  window.history.replaceState({}, "", nuovoUrl);
}

function draw() {
  background("#461E4C");

  fill("#FFFCF2");
  noStroke();
  textSize(42);
  textAlign(LEFT, BASELINE);
  textStyle(BOLD);
  text(continente.toUpperCase(), margine, 150); //to upper case rende le parole in maiuscolo

  disegnaSinistra();

  //posizione biglie contenitore
  let scalaX = 1.17; //per modificare le dimenisoni del contenitore, in modo da adattarle alla griglia di biglie
  let scalaY = 1.25;
  let larghezzaBox = 343*scalaX; 
  let altezzaBox = 462*scalaY;
  let boxX = (width - larghezzaBox) / 2; //centrail barattolo in orizzonatle rispetto alla window
  yRipiano = height - altezzaMobile - spessoreRipiano; //il ripiano parte dal fondo della finestra
  let boxY = yRipiano - altezzaBox; // il barattolo poggia sul ripiano
  let passoX = diametro + 2; //dico quanto sono vicine le biglie in orizzontale (2pixel di spazio)
  let passoY = diametro * 0.86;//dico quanto sono vicine le biglie in verticale
  let colonne = 6;
  let centroX = boxX + larghezzaBox /2; //trovo la x esatta del barattolo
  let bottomY = boxY + altezzaBox - diametro / 2 - 54*scalaY; //trovo la y della fila più in basos, partendo dal fondo del barattolo (-54 per adattarle al barattolo png)


  hoveredCountry = null; //azzero l'hover all'inizio

  let posizioni=[]; //array con, alla posizione "i", l'oggetto con x e y del paese "i"
  let riga= 0; //la riga da qui partire
  let colIdx=0; //che posizione della riga (se è 0, è la prima a sinistra)
 
  for (let i = 0; i < paesi.length; i++) { //la i corrisponde a ogni nazione, quindi il ciclo va avanti per ogni nazione
    let inQuestaRiga;
if (riga % 2 === 0) {
  inQuestaRiga = colonne;     
} else {
  inQuestaRiga = colonne - 1; 
} //scrivo la variabile, se la riga è pari (in base al resto della divisione), allora quella riga vale "colonne" quindi 6 biglie, se è dispari vale colonne-1 

    let x = centroX+(colIdx-(inQuestaRiga-1)/2)*passoX;
    let y= bottomY-riga*passoY; //ogni riga ogni volta sale di passo, verso l'alto

    posizioni.push({x:x, y:y}); //salvo quelle coordinate di posizione nella lista

    colIdx++; //a questo punto passo al posto successivo
    if(colIdx>= inQuestaRiga){ //se la riga è piena, ricomincio da sinistra nella riga sopra
      colIdx=0;
      riga++;
    }
  }

  //primo ciclo disegna le biglie e capisce in quali c'è sopra il mouse
   for (let i=0; i<paesi.length; i++){
    let paese = paesi[i];
    let haDati = paesiConDati[paese];
    let x = posizioni[i].x; //leggo la posizione esatta nella lista per non ricalcolarla
    let y= posizioni[i].y;

    if (dist(mouseX, mouseY, x, y)<diametro/2){
      hoveredCountry=paese;
    }

    if (haDati && datiBiglie[paese]) {
    disegnaBigliaIllustrata(datiBiglie[paese], x, y, diametro, {
    coloreSfondo: coloreSfondoDaPercentuale(datiBiglie[paese].pct18), //.pct18 è una proprietà di datiBiglie creata in biglie_overview, cioè la percentuale relativa ai 18 anni per quel paese
    coloreFascia: "#EF8D77",
    coloreEsterno: "#461E4C"
    });
    } else {
    noStroke();
    fill(120); // pallino grigio non cliccabile
    circle(x, y, diametro);
    }
  }

  //nel secondo ciclo iinvece spegne le biglie che non devono stare accese
    for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i];
    let x = posizioni[i].x;
    let y = posizioni[i].y;

    //spegne le biglie non selezionate 
   if (!restaAccesa(paese) || (hoveredCountry &&paese !== hoveredCountry)) { //mette l’altro cerchio per spegnere la biglia se non viene passata sopra col mouse e se non è scelta dal filtro 
      noStroke();
      fill(255, 252, 242, 165);
      circle(x, y, diametro + 1);
    } //se tale paese non è nella fascia scelta, oppure se esiste una biglia su cui si sta facendo hover ma quel determinato paese non è toccato dal mouse, si oscurano 
  }

  //barattolo
  image(imgBarattolo, boxX, boxY, larghezzaBox, altezzaBox);

  //scritte a destra
  let xDestra = min(width - 350, boxX + larghezzaBox + 60); //con min non esce dallo schermo
  
   disegnaPannelloDestra(xDestra, 220);
  disegnaRipiano();
  disegnaTarghetta(continente, boxX + larghezzaBox / 2);
}


function mousePressed() {

  if (mouseSuRicerca) return; //se si clicca sulla ricerca, il click non attiva filtri o biglie sotto

  let valori = ["0-25%", "26-50%", "50+%", "No Data", "tutte"];

  for (let i = 0; i < valori.length; i++) {
    let y = filtroYInizio + i * bottoneSpazio;
    if (mouseX > filtroX && mouseX < filtroX + bottoneW && mouseY > y && mouseY < y + bottoneH) { //controlla se si clicca su uno dei bottoni
      let scelto = valori[i];
      let filtroURL = (scelto === "tutte" || filtroAttivo === scelto) ? "tutte" : scelto; //se scegli all, torna a tutte
      impostaFiltro(filtroURL); //sempre per far si che l'URL si condivida col filtro già attivo
      return; 
    }
  }

  if (hoveredCountry) { //se ho cliccato sopra uno dei pallini corrispondenti al paese
    let encodedCountry = encodeURIComponent(hoveredCountry); //fa si che il programma capisca anche se le scritte hanno apostrofi o accenti
    
    window.location.href = "paese.html?country=" + encodedCountry + "&continente=" + continente; //&continente serve per non perdere quello selezionato
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}//rende la pagina responsive
