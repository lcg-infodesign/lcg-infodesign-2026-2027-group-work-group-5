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

let paesiConDati = {}; // dizionario per ora vuoto, per verificare quali paesi hanno dati nel CSV

//griglia di pallini
let diametro = 28;
let spazioX = 140; //distanze orizzontali e verticali tra ogni pallino
let spazioY = 100; 

let hoveredCountry; //chiamo la variabile vuota del paese su cui va il mouse


async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  let params = getURLParams();
  if (params.continente) {
    continente = params.continente;
  } else {
    continente = "Africa"
  }

  paesi = paesiContinente[continente] //dalla lista con tutti i paesi prende quella scelta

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
    paesiConDati[paese] = haDati; //salva il risultato true o false dentro al dizionario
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

 
  //coordinate pallino
  let startX = 80; 
  let startY = 200;
  let x = startX;
  let y = startY;
  let xMax = width - 120;

  hoveredCountry = null; //permette di azzerare l'hovered

  for (let i = 0; i < paesi.length; i++) { //la i corrisponde a ogni nazione
    let paese = paesi[i]; //il paese è ogni elemento dell'array
    let haDati = paesiConDati[paese]; // legge dal dizionario se quel paese ha i dati nel CSV (true o false)

    let d = dist(mouseX, mouseY, x, y); //d è la distanza tra le coordinate del mouse e le coordinate di ogni pallino
    let isHovered = (d < diametro / 2); //partendo dal centro, se d. è minore del raggio vuol dire che sono dentro al pallino

    if (haDati && isHovered) { //se il mouse è dentro al pallino E il paese ha i dati
      hoveredCountry = paese; //allora la variabile che prima era vuota, diventa uguale al paese
    } 

    if (haDati) {
      stroke("#FFFCF2");
      strokeWeight(2);
      fill("#FFFCF2"); 
    } else {
      noStroke();
      fill(120); // pallino grigio non cliccabile
    }

    circle(x, y, diametro);

    noStroke();
    if (haDati) {
      fill("#FFFCF2"); // testo panna paese
    } else {
      fill("#8C7393"); // testo viola chiaro paese senza dati
    }

    textSize(12);
    textAlign(CENTER, BOTTOM);
    text(paese, x, y - diametro / 2-8); //se non ci fosse il -8, la scritta sarebbe attaccata al bordo superiore del pallino, cioè y-raggio

    x += spazioX; //ogni volta la x aumenta di spazio x
    if (x > xMax) { //se x diventa maggiore di x max, 
      x = startX; //x torna allo start
      y += spazioY; //e scende di spazio Y
    }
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


