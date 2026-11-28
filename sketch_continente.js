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


async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  let params = getURLParams();
  if (params.continente) {
    continente = params.continente;
  } else {
    continente = "Africa";
  }

  paesi = paesiContinente[continente]; //dalla lista con tutti i paesi prende quella scelta

  verificaDisponibilitaDati();
}

//ciclo che scorre uno alla volta tutti i paesi dell'array paesi 
function verificaDisponibilitaDati() {
  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i];
    let haDati = false; //per ogni paese parte ipotizzando che non abbia dati

    for (let r = 0; r < myTable.getRowCount(); r++) {
      let areaVal = myTable.getString(r, "area");
      let measureVal = myTable.getString(r, "measure");
      let disaggregationVal = myTable.getString(r, "disaggregation");
      let valStringa = myTable.getString(r, "value");
      let valNumero = parseFloat(valStringa);

      //se la riga del CSV corrisponde al paese che stiamo analizzando, se la misura è in percentuale, se si riferisce al totale e se il numero è valido con number.isFinite allora HADATI è true
      if (areaVal === paese && measureVal === "Percent" && disaggregationVal === "Total" && Number.isFinite(valNumero)) {
        haDati = true;
      }
    }
    paesiConDati[paese] = haDati; //salva il risultato true o false dentro alla variabile

    //se il paese ha dati, calcola e salva i punti della biglia illustrata a partire dalla biglia a 100 pallini
    if (haDati) {
      datiBiglie[paese] = calcolaDatiBigliaPaese(myTable, paese); //c'è come parametro myTable perchè calcolaDatiBigliaPaese è una funzione di biglie_overview, quindi ora che è in continente gli serve sapere da dove prendere i dati, paese serve invece a dire che paese deve prendere
    }
  }
}


function draw() {
  background("#461E4C");

  fill("#FFFCF2");
  noStroke();
  textSize(42);
  text(continente.toUpperCase(), 140, 80); //to upper case rende le parole in maiuscolo

  textSize(14);
  text("Paesi considerati: " + paesi.length, 180, 115);

 
  //posizione biglie contenitore
  let larghezzaBox = 260; 
  let altezzaBox = 520;
  let boxX = (width - larghezzaBox) / 2; //centrail barattolo in orizzonatle rispetto alla window
  let boxY = 150;
  let passoX = diametro + 2; //dico quanto sono vicine le biglie in orizzontale (2pixel di spazio)
  let passoY = diametro * 0.86;//dico quanto sono vicine le biglie in verticale
  let cols = max(1, floor((larghezzaBox - diametro) / passoX) + 1); //con cols calcolo quante biglie stanno in una colonna: max 1 dice che almeno una colonna, invece floor arrotonda 
  //prima biglia appoggiata a sinistra, il centro non può stare sul bordo sinistro del box ma almeno a distanza raggio, quindi sotraendolo trovo lo spazio utile per spostarsi da un centro all'altro
  //poi divido questo spazio per il passo(capisco quanti passi in orizzontale posso fare) + 1 perchè devo conare anche lo spazion tra una biglia e la successiva
  //quindi il max dice: se la larghezzabox è piccolissima, almeno garantisce sempre una colonna
  let startX = boxX + (larghezzaBox - (cols - 1) * passoX) / 2; //trovo la x di partenza a sinistra, così tutta la griglia di colonne è centrtata in larghezzabox
  let bottomY = boxY + altezzaBox - diametro / 2 - 6; //trovo la y della fila più in basos, partendo dal fondo del barattolo

  noFill(); //tolgo il riempimento al box
  stroke("#FFFCF2");
  rect(boxX, boxY, larghezzaBox, altezzaBox);

  hoveredCountry = null; //azzero l'hover all'inizio
  let hoveredLabel = null; //preparo la variabile, per ora vuota, per l'etichetta del hover
 
  for (let i = 0; i < paesi.length; i++) { //la i corrisponde a ogni nazione, quindi il ciclo va avanti per ogni nazione
    let paese = paesi[i];
    let haDati = paesiConDati[paese]; //capisce se quel paese ha dati validi del datset

    let rigaDalBasso = floor(i / cols); //capisco a quale piano sitrova la biglia, partendo dal basso (perchè prima ho messo bottom)
    let colIdx = i % cols; //calcolo il nome della colonna con il resto della divisione
    let sfalsamento = (rigaDalBasso % 2 === 1) ? passoX * 0.5 : 0; //permette di fare la mezza scacchierA: dico che nelle righe pari nonn c'è spostamento, quindi parte da 0 a sinistra se invecesono dispari, alloraparte da un po dopo
    let x = startX + colIdx * passoX + sfalsamento; //quindi ora trovo la x finale del centro della biglie e lo faccio sommando partenza, colonna e sfalsamento
    if (x > boxX + larghezzaBox - diametro / 2) x -= passoX; //contrllo se la biglia non esce dal contenitore, in tal caso la x è uguale a passo x (con il -= essendo che son sfalsate, le biglie non escono dal barattolo, perchè se la riga era già piena, aggiungendo il pezzino l'ultima biglia fiirebbe oltre )
    let y = bottomY - rigaDalBasso * passoY; //calcolo la y finale partenzo dal basso e salendo col meno verso l'alto, sempre di passoy (salgo verso l'alto ogni volta che rigadalbasso aumenta )

    let d = dist(mouseX, mouseY, x, y); //d è la distanza tra le coordinate del mouse e le coordinate di ogni pallino
    let isHovered = (d < diametro / 2); //partendo dal centro, se d. è minore del raggio vuol dire che sono dentro al pallino

    if (haDati && isHovered) { //se il mouse è dentro al pallino e il paese ha i dati
      hoveredCountry = paese; //allora la variabile che prima era vuota, diventa uguale al paese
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

    if (isHovered) {
      hoveredLabel = { paese: paese, x: x, y: y, haDati: haDati }; //se non ci fosse il -8, la scritta sarebbe attaccata al bordo superiore del pallino, cioè y-raggio
    }
  }


//hover che mi dice il paese (sta dopo perchè almeno va in primo piano)
  if (hoveredLabel) {
    noStroke();
    if (hoveredLabel.haDati) {
      fill("#FFFCF2");
    } else {
      fill("#8C7393");
    }
    textSize(12);
    textAlign(CENTER, BOTTOM);
    text(hoveredLabel.paese, hoveredLabel.x, hoveredLabel.y - diametro / 2 - 8);
  }
}


function mousePressed() {
  if (hoveredCountry) { //se ho cliccato sopra uno dei pallini corrispondenti al paese
    let encodedCountry = encodeURIComponent(hoveredCountry); //fa si che il programma capisca anche se le scritte hanno apostrofi o accenti
    
    window.location.href = "paese.html?country=" + encodedCountry + "&continente=" + continente;
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}//rende la pagina responsive
