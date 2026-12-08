let iconaInfo, iconaTeam, iconaDomanda; //icone menu

let imgBarattolo;
let larghezzaBarattolo = 260; //dimensioni barattolo 
let altezzaBarattolo = 350;
let diametro = 36; //diametro di ogni biglia

let xAfrica, xAmerica, xAsia, xEuropa, xOceania; //variabili per la posizione su x di ogni barattolo di ogni continente
let yBarattoli; //la variabile y è unica perchè i barattoli sono tutti alla stessa altezza

let filtroAttivo = "tutte"; //così di base parte in modo che siano tutti visibili
// colori biglie in corrispondenza alla fascia di età
let coloreRagazze18 = "#EF8D77";
let coloreRagazze15 = "#EEB9A0";
let coloreRagazzi = "#FFDF6B";

let yRipiano; //altezza del ripiano
let coloreMobile = "#7D6680"; //colore del frontale del mobile
let spessoreRipiano = 16; //spessore del piano d'appoggio
let altezzaMobile = 80; //altezza del frontale sotto il ripiano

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

let paesiConDati = {}; //oggetto per i paesi che hanno dati
let datiBiglie = {}; //se l'oggetto ha dati, qui salvo i dati che interessano per disegnare la biglia

function posizioniBarattoli() { //la funzione calcola dove mettere i barattoli nella finestra
  let spaziaturaOrizzontale = larghezzaBarattolo + 30;

  //rendo che posX sarà il centro, ed è dato dallo spazio occupato dai barattoli, fatto dai barattoli stessi e dalla spaziatura, tutto questo sottratto alla schermata
  //e poi diviso per due per trovare il centro
  let posX = (windowWidth - (5 * spaziaturaOrizzontale)) / 2;

  //posizione ripiano che parte sempre dal fondo della finestra
  yRipiano = windowHeight - altezzaMobile - spessoreRipiano;

  //posizione barattoli dipendente dal ripiano
  yBarattoli = yRipiano + 10 - altezzaBarattolo; 

  //scrivo la posizione di ogni continente -- ogni volta che vado avanti col continente, passo nel barattolo (nello spazio) successivo
  xAfrica = posX + 0 * spaziaturaOrizzontale;
  xAmerica = posX + 1 * spaziaturaOrizzontale;
  xAsia = posX + 2 * spaziaturaOrizzontale;
  xEuropa = posX + 3 * spaziaturaOrizzontale;
  xOceania = posX + 4 * spaziaturaOrizzontale;
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");
  textSize(18);

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");


  //icone menu
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");
  iconaDomanda = ("assets/icone/domanda.svg");

  preparaDatiContinenti();
  posizioniBarattoli();


  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "Il progetto e i dati");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Il team");
  creaBottone(width - (diametroBottone * 3) - margine*2, margine, iconaDomanda, 'introduzione.html', "Rivedi l'introduzione");

  imgBarattolo = await loadImage("assets/barattolo.png"); //carica il png del barattolo


  //per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente l'homepage già col filtro attivo:
  let params = getURLParams(); //variabile che legge i parametri presenti nell'indirizzo del browser
  if (params.filtro) { //se esiste un filtro nell'url che sto aprendo, allora lo salva in filtro attivo
   filtroAttivo = params.filtro;
  }
}

function preparaDatiContinenti() {
  let nomi = Object.keys(paesiContinente); //con object.keys prendo l'elenco dei nomi dei continenti
  for (let c = 0; c < nomi.length; c++) { //scorre un continente alla volta
    let lista = paesiContinente[nomi[c]]; //prendo l'array dei paesi all'interno del continente
    for (let i = 0; i < lista.length; i++) { //scorro ogni paese all'interno del continente
      let paese = lista[i];
      let haDati = false;

      for (let r = 0; r < myTable.getRowCount(); r++) {
        let areaVal = myTable.getString(r, "area");
        let measureVal = myTable.getString(r, "measure");
        let disaggregationVal = myTable.getString(r, "disaggregation");
        let valNumero = parseFloat(myTable.getString(r, "value"));

        if (areaVal === paese && measureVal === "Percent" && disaggregationVal === "Total" && Number.isFinite(valNumero)) {
          haDati = true;
        }
      }

      paesiConDati[paese] = haDati; //capisco se il paese ha dati
      if (haDati) {
        datiBiglie[paese] = calcolaDatiBigliaPaese(myTable, paese); //se ha dati, calcolo i parametri della biglia e li salva
      }
    }
  }
}

//funzione che riceve il nome di un paese
function bigliaCorrispondeAlFiltro(paese) {
  if (filtroAttivo === "tutte") return true; //se il filtro èche viene scelto è di vedere tutte le percentuali, allora nessuna viene spenta

  let haDati = paesiConDati[paese] && datiBiglie[paese] && Number.isFinite(datiBiglie[paese].pct18); //se per quel certo paese ci sono dati, c'è una biglia, e se la percentuale è un numero valido

  if (filtroAttivo === "No Data") { //se invece il filtro scelto è delle biglie senza dati, 
    return !haDati; //allora questa cosa è true solo se il paese NON HA dati
  }
  if (!haDati) return false; //se invece il filtro attivato è diverso da "no data", e il paese non ha dati, allora verrà spenta, perchè è falso

  let pct = datiBiglie[paese].pct18; //dico che la percentuale è la percentuale relativa a maggiore di 18 di quel paese
  if (filtroAttivo === "0-25%") return pct >= 0 && pct <= 25;
  if (filtroAttivo === "26-50%") return pct > 25 && pct <= 50;
  if (filtroAttivo === "50+%") return pct > 50;

  return true; //se tutte queste condizione sono giuste, quindi che quel paese ha una percentuale in quell'intervallo, allora è true
}

function disegnaBiglieNelBarattolo(nomeContinente, xBox, yBox) {
  let listaPaesi = paesiContinente[nomeContinente]; //prendo la lista dei paesi di quel continente
  let passoX = diametro + 2; //dico quanto sono vicine le biglie in orizzontale
  let passoY = diametro * 0.86; //dico quanto sono vicine le biglie in verticale
  let cols = max(1, floor((larghezzaBarattolo - 44 - diametro) / passoX) + 1); //con cols calcolo quante biglie stanno in una riga (-44 per far stare le biglie nel barattolo png)
  let startX = xBox + (larghezzaBarattolo - (cols - 1) * passoX) / 2; //così centro la griglia di biglie nel barattolo
  let bottomY = yBox + altezzaBarattolo - diametro / 2 - 40; //parto dal basso

  for (let i = 0; i < listaPaesi.length; i++) { //scorro ogni paese del barattolo
    let paese = listaPaesi[i]; //dico a che piano sta la biglia
    let rigaDalBasso = floor(i / cols); //dico quale colonna
    let colIdx = i % cols;
    let sfalsamento = (rigaDalBasso % 2 === 1) ? passoX * 0.5 : 0;
    let bx = startX + colIdx * passoX + sfalsamento;
    if (bx > xBox + larghezzaBarattolo - 22 - diametro / 2) bx -= passoX; //-22 per centrare le biglie nel barattolo png
    let by = bottomY - rigaDalBasso * passoY;

    if (by - diametro / 2 < yBox + 28) break; //così la biglia non rischia di sovrapporsi al nome del paese

    if (paesiConDati[paese] && datiBiglie[paese]) { //se il paese ha dati, allora disegna la biglia illustrata come c'è su biglieoverview
      disegnaBigliaIllustrata(
        datiBiglie[paese],
        bx,
        by,
        diametro,
        coloreSfondoDaPercentuale(datiBiglie[paese].pct18),
        "#EF8D77",
        "#EEB9A0",
        "#C49E4B"
      );
    } else {
      noStroke();
      fill(120); // pallino grigio non cliccabile
      circle(bx, by, diametro); //sennò cerchio grigio
    }

    //se c'è un filtro attivo e questa biglia NON fa parte della fascia scelta,si spegne
    if (!bigliaCorrispondeAlFiltro(paese)) {
      noStroke();
      fill(255, 252, 242, 165); 
      circle(bx, by, diametro + 1); //disegno un cerchio sopra la biglia con le stesse coordinate in modo che la renda spenta
    }
  }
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

//legenda
function disegnaLegenda() {
  let larghezzaLegenda = 130;
  let altezzaLegenda = 115;
  let margine = max(40, xAfrica); 
  let xL = width - margine - larghezzaLegenda; 
  let yL = 80;

  //riquadro di sfondo trasparente
  noStroke();
  fill(255, 252, 242, 35);
  rect(xL, yL, larghezzaLegenda, altezzaLegenda, 14);

  //titolo
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(12);
  text("Marble drawing:", xL + 14, yL + 12);

  let voci = ["Girls under 18", "Girls under 15", "Boys under 18"]; // colori corrispondenti alle fasce di età
  let colori = [coloreRagazze18, coloreRagazze15, coloreRagazzi];

  for (let i = 0; i < voci.length; i++) { //scorro le tre voci della legenda
    let yVoce = yL + 44 + i * 24; // ogni voce 24px in basso alla precedente
    
    //disegno cerchio con linea ondulata del colore corrispondente
    disegnaSimboloLegenda(xL + 24, yVoce, colori[i]);

    noStroke();
    fill("#FFFCF2");
    textAlign(LEFT, CENTER);
    textSize(11);
    text(voci[i], xL + 40, yVoce);
  }
}

//piccolo cerchio con dentro la linea ondulata del colore corrispondente
function disegnaSimboloLegenda(x, y, colore) {
  stroke(255, 252, 242, 120);
  strokeWeight(1);
  fill(255, 252, 242, 40);
  circle(x, y, 20);

  noFill();
  stroke(colore);
  strokeWeight(2);
  beginShape();
  for (let t = -7; t <= 7; t++) { //la linea ondulata la faccio con il seno
    vertex(x + t, y + sin(t * 0.6) * 3);
  }
  endShape();
}

//funzione per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente l'homepage già col filtro attivo
function impostaFiltro(nuovoFiltro) {
  filtroAttivo = nuovoFiltro;
  //se nuovoFiltro è "tutte", l'indirizzo torna homepage.html, altrimenti se hai scelto un filtro attacca il parametro in fondo al url:
  let nuovoUrl = (nuovoFiltro === "tutte") ? "homepage.html" : "homepage.html?filtro=" + nuovoFiltro;
  window.history.replaceState({}, "", nuovoUrl); //comando che sostituisce l'indirizzo nella barra
}


function draw() {
  background("#461E4C");


  let titoloX = xAfrica; //coordinata x del titolo (allineata al baratotlo)

  noStroke();
  fill("#F6D48B");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(44);
  text("The truth is...", titoloX, 22);

  fill("#FFFCF2");
  textSize(18);
  text("Child marriages rate:", titoloX, 80);

  let yFasce = 110;
  let yBarra = 138;

  //etichette
  textSize(16);
  fill(filtroAttivo === "0-25%" ? "#F6D48B" : "#FFFCF2"); //se il filtro attivo è tra 0 e 25, allora il color panna diventa giallino
  text("0-25%", titoloX + 105, yFasce);

  fill(filtroAttivo === "26-50%" ? "#F6D48B" : "#FFFCF2");
  text("26-50%", titoloX + 265, yFasce);

  fill(filtroAttivo === "50+%" ? "#F6D48B" : "#FFFCF2");
  text("50+%", titoloX + 435, yFasce);

  fill(filtroAttivo === "No Data" ? "#F6D48B" : "#FFFCF2");
  text("No Data", titoloX + 585, yFasce);

  //bottone per vedere tutti i filtri attivi
  if (filtroAttivo === "tutte") {
    fill("#FFFCF2");
    noStroke();
  } else {
    noFill();
    stroke("#FFFCF2");
    strokeWeight(1.5); //se il bottone è attivato, allora non ha sfondo, se invece è attivato ha sfondo
  }
  rect(titoloX, yBarra, 86, 30, 15);

  noStroke();
  fill(filtroAttivo === "tutte" ? "#461E4C" : "#FFFCF2");
  textAlign(CENTER, CENTER);
  textSize(14);
  text("View All", titoloX + 43, yBarra + 15);

  //barra percentuali
  noStroke();
  fill("#7FA38B");
  rect(titoloX + 102, yBarra + 3, 540, 24, 12);

  //pallino bianco
  let xPallino = titoloX + 114; //se è tutte le opzioni oppure tra 0 e 25
  if (filtroAttivo === "26-50%") xPallino = titoloX + 285; //se è nella seconda fascia
  if (filtroAttivo === "50+%") xPallino = titoloX + 450; //se è nella terza fascia
  if (filtroAttivo === "No Data") xPallino = titoloX + 605; //se è a no data

  fill("#FFFCF2");
  circle(xPallino, yBarra + 15, 20);

  //legenda a destra
  disegnaLegenda();

  //ripiano
  disegnaRipiano();
  
  //barattolo Africa
  disegnaBiglieNelBarattolo("Africa",xAfrica, yBarattoli);
  image(imgBarattolo, xAfrica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo America
  disegnaBiglieNelBarattolo("America", xAmerica, yBarattoli);
  image(imgBarattolo, xAmerica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo Asia
  disegnaBiglieNelBarattolo("Asia", xAsia, yBarattoli);
  image(imgBarattolo, xAsia, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo Europa
  disegnaBiglieNelBarattolo("Europa", xEuropa, yBarattoli);
  image(imgBarattolo, xEuropa, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo Oceania
  disegnaBiglieNelBarattolo("Oceania", xOceania, yBarattoli);
  image(imgBarattolo, xOceania, yBarattoli, larghezzaBarattolo, altezzaBarattolo);


  //targhette con i nomi dei continenti, centrate sotto ogni barattolo
  disegnaTarghetta("Africa", xAfrica + larghezzaBarattolo / 2);
  disegnaTarghetta("Americas", xAmerica + larghezzaBarattolo / 2);
  disegnaTarghetta("Asia", xAsia + larghezzaBarattolo / 2);
  disegnaTarghetta("Europe", xEuropa + larghezzaBarattolo / 2);
  disegnaTarghetta("Oceania", xOceania + larghezzaBarattolo / 2);

}

function mousePressed() {
  let titoloX = xAfrica;
  let yFasce = 110;
  let yBarra = 138;

 //se si clicca su vedi tutte
  if (mouseX > titoloX && mouseX < titoloX + 86 && mouseY > yBarra && mouseY < yBarra + 30) {
    impostaFiltro("tutte");
    return;
  }

//se si clicca sulle fasce percentuali, sia scirtta 0-25% sia sul tratto della fascia corrispondente
  if (mouseY > yFasce - 5 && mouseY < yBarra + 32) {
    if (mouseX > titoloX + 100 && mouseX < titoloX + 250) {
      impostaFiltro(filtroAttivo === "0-25%" ? "tutte" : "0-25%");
      return;
    }
    if (mouseX > titoloX + 250 && mouseX < titoloX + 420) {
      impostaFiltro(filtroAttivo === "26-50%" ? "tutte" : "26-50%");
      return;
    }
    if (mouseX > titoloX + 420 && mouseX < titoloX + 575) {
      impostaFiltro(filtroAttivo === "50+%" ? "tutte" : "50+%");
      return;
    }
    if (mouseX > titoloX + 575 && mouseX < titoloX + 660) {
      impostaFiltro(filtroAttivo === "No Data" ? "tutte" : "No Data");
      return;
    }
  }

  //clic sui barattoli per aprire la pagina del continente
  if (mouseX > xAfrica && mouseX < xAfrica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Africa";
  }
  if (mouseX > xAmerica && mouseX < xAmerica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=America";
  }
  if (mouseX > xAsia && mouseX < xAsia + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Asia";
  }
  if (mouseX > xEuropa && mouseX < xEuropa + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Europa";
  }
  if (mouseX > xOceania && mouseX < xOceania + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Oceania";
  }
}

//se il mouse x è maggiore di xAfrica, che sarebbe il bordo sinistro della box, e quindi il mouse è dentro alla box, 
//e contemporaneamente si trova minore del bordo destro (dato dal bordo sinistro + la larghezza del barattolo) 
//e anche se il mouse y è maggiore del bordo in alto dei barattoli (quindi è dentro al barattolo) 
//e contemporaneamente è minore del bordo basso (dato dal bordo alto + l'altezza del barattolo), 
// allora quando clicco mi manda alla finestra Africa.html

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  posizioniBarattoli();
} //rende la pagina responsive
