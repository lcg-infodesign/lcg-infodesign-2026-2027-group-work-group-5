let iconaHome, iconaInfo, iconaTeam;
let myTable;
let imgBarattolo;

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
let paesi = []; //paesi del continente
let paesiConDati = {}; // variabile per ora vuota, per verificare quali paesi hanno dati nel CSV
let datiBiglie = {}; // variabile per salvare i dati della biglia illustrata di ogni paese

let hoveredCountry = null; //chiamo la variabile vuota del paese su cui va il mouse

let filtroAttivo = "tutte"; //faccio si che di base si apra con tutti i filtri selezionati al'inizio
let pillolaSotto = -1; //ricorda su quale pillola passa il mouse

let modalitaVista = "biglie"; //variabile che dice se siamo su biglie o overview (all'inizio è biglie)

// fasce di percentuali per le pillole del filtro
let fasce = [
  { id: "No Data", colore: coloriBiglie.noData },
  { id: "0-25%", colore: coloriBiglie.fascia0_25 },
  { id: "26-50%", colore: coloriBiglie.fascia26_50 },
  { id: "50+%", colore: coloriBiglie.fascia51_100 }
];

//contiene tutti i colori
let coloriUI = {
  sfondo: "#461E4C",
  testo: "#FFFCF2",
  mobile: "#55300E",
  ripiano: "#7A5428",
  targa: "#D6AE58",
  toggleBg: [62, 22, 68],
  ragazze18: coloriBiglie.ragazze18,
  ragazze15: coloriBiglie.ragazze15,
  ragazzi: coloriBiglie.ragazzi
};

// oggetto con tutte le misure responsive!
let ui = {
  mobile: false, //vale true quando lo schermo è stretto
  scala: 1, //per proporzionare gli elementi alla pagina
  xTesto: 76, //x dei testi a sinistra
  yTitolo: 165,
  sizeTitolo: 90,
  yDesc: 265, //y descrizione sotto al titolo
  sizeDesc: 15,
  filtroX: 55, //x delle pillole del filtro
  filtroY: 350, //y delle pillole del filtro
  pillolaW: 128, //larghezza pillole filtro
  pillolaH: 26, //altezza pillole filtro
  pillolaGap: 10, //spazio verticale tra le pillole filtro
  spessoreRipiano: 16,
  altezzaMobile: 80,
  yRipiano: 0,
  toggle: { x: 0, y: 0, w: 156, h: 44 }, //posizione e dimensioni del toggle
  infoPaese: { x: 0, y: 320 } //posizione nome paese a destra all'hover
};


async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  imgBarattolo = await loadImage("assets/barattolo.png"); //barattolo

  iconaInfo = "assets/icone/info.svg";
  iconaTeam = "assets/icone/team.svg";
  iconaHome = await loadImage("assets/icone/home.svg"); //mi serve come immagine per il toggle

  let params = getURLParams();
  continente = params.continente || "Africa";

  //per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente la pagina già col filtro attivo:
  if (params.filtro) {
    filtroAttivo = decodeURIComponent(params.filtro);
  }

  paesi = paesiContinente[continente]; //dalla lista con tutti i paesi prende quella scelta

  verificaDisponibilitaDati();

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaFreccia, 'homepage.html', "Go back");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "The project and our purpose");
  creaBottone(width - (diametroBottone * 2) - margine * 1.5, margine, iconaTeam, 'team.html', "Our team");

  //barra di ricerca
  let xRicerca = margine * 2 + diametroBottone;
  let larghezzaRicerca = width - xRicerca - (diametroBottone * 2 + margine * 1.5) - margine;
  ricercaPaesi(xRicerca, margine, larghezzaRicerca, paesiContinente);

  aggiornaLayout();
}

//ricalcola le posizioni e le misure degli oggetti quando si ridimensiona la finestra
function aggiornaLayout() {
  ui.mobile = width < 768; //true se la larghezza della finestra è minore di 768px
  ui.scala = constrain(width / 1440, 0.45, 1.15); //serve a far crescere o rimpicciolire testi e spazi in modo proporzionale allo schermo stando però tra i due estremi

  //nome continente e descrizione a sx
  ui.xTesto = ui.mobile ? 16 : max(32, 52 * ui.scala); //su mobile mette 16px da sx, altrimenti fa una scala in base alla larghezza dello schermo ma con un minimo di 32px
  ui.yTitolo = ui.mobile ? max(95, 100 * ui.scala) : 115 * ui.scala;
  ui.sizeTitolo =  ui.mobile ? max(36, 54 * ui.scala) : 78 * ui.scala;
  ui.yDesc = ui.yTitolo + ui.sizeTitolo + 8 * ui.scala;
  ui.sizeDesc = ui.mobile ? 13 : 14.5 * ui.scala;

  let fineDescrizione = ui.yDesc + ui.sizeDesc * 1.25 * 4; //stima dove finisce il blocco di descrizione così i filtri possono posizionarsi sotto

  //pillole filtro
  if (ui.mobile) { //schermi piccoli
    ui.filtroX = 16; //posizione
    ui.pillolaW = min(105, width * 0.26); //larghezza
    ui.pillolaH = 22; //altezza
    ui.pillolaGap = 7;
    ui.filtroY = max(250, fineDescrizione + 28);
  } else { //schermi larghi
    ui.filtroX = ui.xTesto;
    ui.pillolaW = 128 * ui.scala;
    ui.pillolaH = 26 * ui.scala;
    ui.pillolaGap = 10 * ui.scala;
    ui.filtroY = max(340, fineDescrizione + 95);
  }

  ui.yRipiano = height - ui.altezzaMobile - ui.spessoreRipiano; //calcola l'altezza del ripiano partendo dal fondo dello schermo

  //toggle in basso a destra
  let margineDestro = ui.mobile ? 16 : ui.filtroX;
  ui.toggle.w = ui.mobile ? min(118, width * 0.28) : min(156, width * 0.34); // riduce il toggle in base alla dimensione schermo
  ui.toggle.h = min(44, ui.altezzaMobile - 16);
  ui.toggle.x = width - margineDestro - ui.toggle.w; //toggle allineato a dx
  ui.toggle.y = ui.yRipiano + ui.spessoreRipiano + (ui.altezzaMobile - ui.toggle.h) / 2; //toggle centrato verticalmente nel ripiano

  // nome paese a destra
  if (ui.mobile) { //su mobile
    ui.infoPaese.x = max(16, width * 0.52); 
    ui.infoPaese.y = 135;
  } else { //su schermi larghi
    let larghezzaBoxRif = 343 * 1.17 * ui.scala; //calcola una larghezza di riferimento del barattolo
    let boxXRif = (width - larghezzaBoxRif) / 2; //calcola la x del bordo sinistro di quel barattolo centrato
    //min prende il valore più piccolo tra i due, serve come freno: se la finestra si stringe e il barattolo si avvicina al bordo destro, impedisce che la scritta vada troppo a destra e venga tagliata fuori
    ui.infoPaese.x = min(width - 280 * ui.scala, boxXRif + larghezzaBoxRif + 50 * ui.scala); // "boxXRif + ... ui.scala" è il punto a destra del barattolo
    ui.infoPaese.y = 320 * ui.scala; //posizione y della scritta
  }
}

//ciclo che scorre uno alla volta tutti i paesi dell'array paesi 
function verificaDisponibilitaDati() {
  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i];
    let haDati = false; //per ogni paese parte ipotizzando che non abbia dati

    let pct15 = null;
    let pctMaschi = null; //variabili per ogni paese che partono vuote

    for (let r = 0; r < myTable.getRowCount(); r++) {
      if (myTable.getString(r, "area") !== paese) continue; //così non legge anche gli altri paesi, con continue

      let measureVal = myTable.getString(r, "measure");
      let disaggregationVal = myTable.getString(r, "disaggregation");
      let valNumero = parseFloat(myTable.getString(r, "value"));

      if (measureVal === "Percent" && Number.isFinite(valNumero)) {
        if (disaggregationVal === "Total") haDati = true;
        if (disaggregationVal === "Before age 15") pct15 = valNumero;
        if (disaggregationVal === "Boys") pctMaschi = valNumero;
      } //controllo che la riga sia una percentuale, che i valori corrispondano con il totale, con le ragazze sopra i 15 e i maschi, e che il numero sia valido
    }

    paesiConDati[paese] = haDati; //salva il risultato true o false dentro alla variabile

    //se il paese ha dati, calcola e salva i punti della biglia illustrata a partire dalla biglia a 100 pallini
    if (haDati) {
      let infoBiglia = calcolaDatiBigliaPaese(myTable, paese);
      infoBiglia.pct15 = pct15;
      infoBiglia.pctMaschi = pctMaschi;
      datiBiglie[paese] = infoBiglia;
    }
  }
}

//se il paese deve stare acceso (perche con hover)
function restaAccesa(paese) {
  if (filtroAttivo === "tutte") return true;

  let haDati = paesiConDati[paese] && datiBiglie[paese] && Number.isFinite(datiBiglie[paese].pct18);
  if (filtroAttivo === "No Data") return !haDati;
  if (!haDati) return false;
  //se il paese ha dati e un valore numerico valido in pet 18.. allora se il filtro è nodata, mi restituisce solo ciò che è true nei paesi senza dati, se invece non ha dati e il filtro è una fascia numerica, sta spento

  let p = datiBiglie[paese].pct18;
  if (filtroAttivo === "0-25%") return p <= 25;
  if (filtroAttivo === "26-50%") return p > 25 && p <= 50;
  if (filtroAttivo === "50+%") return p > 50;
  return true; //p viene salvato nella function datibigliepaesi, e si attiva solo se sta nella determinata fascia
}

function disegnaSimboloLegenda(x, y, colore) { //disegna la linea ondulata della legenda
  noFill();
  stroke(colore);
  strokeWeight(3);
  beginShape();
  for (let t = -11; t <= 11; t++) {
    vertex(x + t, y + sin(t * 0.3) * 2.5);
  }
  endShape();
}

function disegnaSinistra() {
  pillolaSotto = -1;
  let sizeTesto = max(13, 15 * ui.scala); //calcola la dimensione del testo partendo da 15px scalati, senza mai scendere sotto 13px

  noStroke();
  fill(coloriUI.testo);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(sizeTesto);
  text("Child marriages rate:", ui.filtroX, ui.filtroY - 30 * ui.scala);

  //diesgno bottoni filtro
  for (let i = 0; i < fasce.length; i++) {
    let y = ui.filtroY + i * (ui.pillolaH + ui.pillolaGap); //fa scendere ogni pillola di un'altezza più lo spazio
    let r = ui.pillolaH / 2; //arrotonda i bordi
    let isHover = mouseX > ui.filtroX && mouseX < ui.filtroX + ui.pillolaW && mouseY > y && mouseY < y + ui.pillolaH; //controlla se mouseX e mouseY cadono dentro il rettangolo della pillola

    stroke(255, 252, 242, 110);
    strokeWeight(1);
    fill(fasce[i].colore);
    rect(ui.filtroX, y, ui.pillolaW, ui.pillolaH, r);

    //se isHover è vero salva pillolaSotto = i, così mousePressed sa quale pillola è stata cliccata
    if (isHover) {
      pillolaSotto = i;
      noStroke();
      fill(255, 252, 242, 35); //35 fa una velatura sopra la pillola selezionata
      rect(ui.filtroX, y, ui.pillolaW, ui.pillolaH, r);
    }

    //disegna un secondo rettangolo più largo con solo il bordo chiaro per evidenziare il filtro attivo
    if (filtroAttivo === fasce[i].id) {
      noFill();
      stroke(coloriUI.testo);
      strokeWeight(1.5);
      rect(ui.filtroX - 4, y - 4, ui.pillolaW + 8, ui.pillolaH + 8, r + 4);
    }

    noStroke();
    fill(coloriUI.testo);
    textAlign(CENTER, CENTER);
    textSize(sizeTesto);
    text(fasce[i].id, ui.filtroX + ui.pillolaW / 2, y + ui.pillolaH / 2); //fasce[i].id scrive al centro della pillola il nome della fascia
  }

  //legenda biglie che compare solo in modalità vista biglie
  if (modalitaVista === "biglie") {
    let yLegenda = ui.filtroY + fasce.length * (ui.pillolaH + ui.pillolaGap) + 24; //scrive il titolo della legenda sotto l'ultima pillola
    noStroke();
    fill(coloriUI.testo);
    textAlign(LEFT, TOP);
    textSize(sizeTesto);
    text("Marble drawing:", ui.filtroX, yLegenda);

    let voci = ["Girls under 18", "Girls under 15", "Boys under 18"];
    let colori = [coloriUI.ragazze18, coloriUI.ragazze15, coloriUI.ragazzi];

    for (let i = 0; i < voci.length; i++) { //scorre le tre voci (under 18, under 15, maschi)
      let yVoce = yLegenda + 32 + i * 24;
      disegnaSimboloLegenda(ui.filtroX + 11, yVoce, colori[i]); //disegn l'onda

      //testo legenda
      noStroke();
      fill(coloriUI.testo);
      textAlign(LEFT, CENTER);
      textSize(sizeTesto);
      text(voci[i], ui.filtroX + 28, yVoce);
    }
  }
}

//disegna a destra il nome del paese quando passi sopra una biglia con dati
function disegnaPannelloDestra() {
  if (!hoveredCountry) return; //se il cursore non è sopra nessun paese non disegna nulla

  let { x, y } = ui.infoPaese; //prende le posizioni x e y calcolate in aggiornaLayout()
  let haDati = datiBiglie[hoveredCountry] && Number.isFinite(datiBiglie[hoveredCountry].pct18); //verifica se per quel paese esistono i dati della biglia e se pct18 è un numero valido
  let sizeNome = max(ui.mobile ? 18 : 26, (ui.mobile ? 22 : 42) * ui.scala); //dimensione testo nome paese
  let interlinea = sizeNome * 1.2; //interlinea moltiplicando la dimensione del testo per 1.2 --> serve per i paesi col nome troppo lungo per stare su una sola riga di testo
  
  //let posSotto = (ui.mobile ? 28 : 50) * ui.scala; //calcola di quanti pixel scendere sotto il titolo per scrivere il sottotitolo (no data o see more)
  let larghezzaMax = max(100, width - x - 20); //larghezza massima del nome del paese perchè alcuni sono troppo lunghi ed escono dalla finestra

  //nome paese
  noStroke();
  fill(coloriUI.testo);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(sizeNome);
  textLeading(interlinea);
  text(hoveredCountry, x, y, larghezzaMax);

  //calcola se il nome va su più righe, e di conseguenza la posizione del sottotitolo
  let righe = max(1, ceil(textWidth(hoveredCountry) / larghezzaMax)); //divide la larghezza totale del nome del paese in pixel per la larghezza massima consentita (se il nome è corto sta su una riga, se è lungo no)
  //se righe è 1, (1 - 1) * interlinea fa 0: il sottotitolo resta alla distanza base
  //se righe è 2, (2 - 1) * interlinea aggiunge una riga di interlinea in più, così il sottotitolo scende
  let posSotto = (righe - 1) * interlinea + (ui.mobile ? 28 : 50) * ui.scala;

  //sottotitolo
  textStyle(NORMAL);
  textSize(max(ui.mobile ? 12 : 14, (ui.mobile ? 12 : 15) * ui.scala));
  let sottotitolo = !haDati
    ? "No data" //se non ci sono dati scrive no data
    : "Click on the marble to see more"; //altrimenti scrive click to see more
  text(sottotitolo, x, y + posSotto);
}

function disegnaRipiano() {
  //frontale ripiano
  noStroke();
  fill(coloriUI.mobile);
  rect(0, ui.yRipiano + ui.spessoreRipiano, width, ui.altezzaMobile);

  // piano d'appoggio
  fill(coloriUI.ripiano);
  rect(0, ui.yRipiano, width, ui.spessoreRipiano);
}

function disegnaToggleVista() {
  let { x, y, w, h } = ui.toggle; //prende posizione e dimensioni del toggle calcolate in aggiornaLayout()
  let diametroCerchio = h - 4;
  let cy = y + h / 2; //altezza centrale, comune a tutta la pillola e ai due cerchi
  let cxSinistro = x + h / 2; //centro orizzontali del cerchio a sx
  let cxDestro = x + w - h / 2; //centro orizzontali del cerchio a dx
  let isBiglie = (modalitaVista === "biglie"); //isBiglie vale true quando modalitaVista è "biglie", e false quando è "barre"

  // disegna pillola esterna con bordo chiaro
  fill(coloriUI.toggleBg);
  stroke(coloriUI.testo);
  strokeWeight(1.2);
  rect(x, y, w, h, h / 2);

  // cerchio sinistro (barattolo)
  fill(isBiglie ? coloriUI.testo : coloriUI.toggleBg);
  stroke(coloriUI.testo);
  strokeWeight(isBiglie ? 1.5 : 1.2);
  circle(cxSinistro, cy, diametroCerchio);

  // cerchio destro (barre)
  fill(!isBiglie ? coloriUI.testo : coloriUI.toggleBg);
  stroke(coloriUI.testo);
  strokeWeight(!isBiglie ? 1.5 : 1.2);
  circle(cxDestro, cy, diametroCerchio);

  // icona sinistra barattolo
  let latoIcona = diametroCerchio - 12;
  if (iconaHome && iconaHome.width > 0) {
    push();
    imageMode(CENTER);
    if (!isBiglie) tint(coloriUI.testo); //per renderla visibile sul fondo scuro (quando non è attiva)
    else noTint();
    image(iconaHome, cxSinistro, cy, latoIcona, latoIcona);
    pop();
  }

  // icona destra barre
  stroke(isBiglie ? coloriUI.testo : coloriUI.sfondo); //cambiano colore in base a se è attiva o meno la vista barre
  strokeWeight(2.5);
  line(cxDestro - 7, cy + 6, cxDestro - 7, cy - 1);
  line(cxDestro, cy + 6, cxDestro, cy - 6);
  line(cxDestro + 7, cy + 6, cxDestro + 7, cy + 2);
}

//disegno la targhetta dorata con il nome del continente, centrata sotto il barattolo
function disegnaTarghetta(nome, xCentro) {
  let w = ui.mobile ? min(96, width * 0.22) : min(120, width * 0.24);
  let h = 46;

  // evita la sovrapposizione col toggle su schermi stretti
  let limiteDestro = ui.toggle.x - 12;
  let xCentroSicuro = min(xCentro, limiteDestro - w / 2);

  let xT = xCentroSicuro - w / 2; //angolo in alto a sinistra della targhetta
  let yT = ui.yRipiano + ui.spessoreRipiano + (ui.altezzaMobile - h) / 2; //centrata verticalmente

  noStroke();
  //linguette sopra e sotto 
  fill(coloriUI.targa);
  ellipse(xCentroSicuro, yT, 36, 16);
  ellipse(xCentroSicuro, yT + h, 36, 16);
  ellipse(xCentroSicuro, yT + 1, 28, 10);
  ellipse(xCentroSicuro, yT + h - 1, 28, 10);

  //targhetta
  formaTarghetta(xT, yT, w, h, 9);
  formaTarghetta(xT + 3, yT + 3, w - 6, h - 6, 9);

  //viti ai lati
  disegnaVite(xT + 10, yT + h / 2);
  disegnaVite(xT + w - 10, yT + h / 2);

  //nome del continente
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(ui.mobile ? 13 : 16);
  fill(coloriUI.testo);
  text(nome, xCentroSicuro, yT + h / 2);
}

//forma della targhetta precisa
function formaTarghetta(x, y, w, h, r) {
  let angoli = [ //disegno cerchi per fare angoli scavati
    [x, y, 90], //in alto a sinistra
    [x + w, y, 180], //in alto a destra
    [x + w, y + h, 270], //in basso a destra
    [x, y + h, 360] //in basso a sinistra
  ];

  beginShape();
  for (let i = 0; i < angoli.length; i++) { //scorro i quattro angoli
    let [cx, cy, partenza] = angoli[i]; //centro arco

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


function disegnaVistaBiglie() {
  let margineSinistro = ui.mobile ? (ui.filtroX + ui.pillolaW + 12) : 220 * ui.scala;
  let margineDestro = ui.mobile ? 16 : 220 * ui.scala;
  let larghezzaDisponibile = max(140, width - margineSinistro - margineDestro); //prende la larghezza totale meno i due margini, con un minimo di 140px

  //calcoliamo quanto può crescere il barattolo in relaione alla misura della finestra
  let scalaBox = min(1.17 * ui.scala, larghezzaDisponibile / 343); //calcoli il fattore di scala del barattolo scegliendo il valore più piccolo tra due limiti
  let larghezzaBox = 343 * scalaBox; //moltiplica la larghezza decisa da me del barattolo per il fattore di scala
  let altezzaBox = 462 * scalaBox; //stessa cosa per l'altezza

  //posizioni x y del barattolo
  let boxX = ui.mobile
    ? margineSinistro + (larghezzaDisponibile - larghezzaBox) / 2
    : (width - larghezzaBox) / 2;
  let boxY = ui.yRipiano - altezzaBox;

  let diametro = constrain(44 * scalaBox, 18, 48); //calcola il diametro delle biglie col valore di base scelto da me 44 moltiplicato per la scala, bloccato con costrain tra due estremi 
  let passoX = diametro + 2 * scalaBox; //distanza orizzontale tra i centri di due biglie vicine sulla stessa riga
  let passoY = diametro * 0.86; //distanza verticale tra una riga e quella sopra
  let colonne = 6; //numero massimo di biglie in una riga pari
  let centroX = boxX + larghezzaBox / 2; //centro x del barattolo
  let bottomY = boxY + altezzaBox - diametro / 2 - 54 * scalaBox; //y del centro della prima riga in basso

  let posizioni = [];
  let riga = 0;
  let colIdx = 0;

  //ciclo che riempie l'array posizioni
  for (let i = 0; i < paesi.length; i++) {
    let inQuestaRiga = (riga % 2 === 0) ? colonne : colonne - 1; //se riga è pari ci stanno 6 biglie, se è dispari ci stanno 5 biglie, così le righe risultano sfalsate
    let x = centroX + (colIdx - (inQuestaRiga - 1) / 2) * passoX; //centra la riga attorno a centroX
    let y = bottomY - riga * passoY; //all'aumentare di riga, sottrae riga * passoY, quindi sale verso l'alto
    posizioni.push({ x, y }); //salva la coppia di coordinate per il paese i nell'array

    //passa alla posizione successiva, cioè quando la riga è piena torna a 0 e passa alla riga sopra
    colIdx++;
    if (colIdx >= inQuestaRiga) {
      colIdx = 0;
      riga++;
    }
  }

  // disegna biglie e rileva hover
  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i]; //per ogni paese i
    let { x, y } = posizioni[i]; //legge la sua posizione

    //misura la distanza tra il cursore e il centro della biglia
    if (dist(mouseX, mouseY, x, y) < diametro / 2) { //se è minore del raggio il mouse è sopra quella biglia e salva il nome del paese in hoveredCountry
      hoveredCountry = paese;
    }

    if (paesiConDati[paese] && datiBiglie[paese]) { //se il paese ha dati disegna la biglia illustrata
      disegnaBigliaIllustrata(datiBiglie[paese], x, y, diametro, {
        coloreSfondo: coloreSfondoDaPercentuale(datiBiglie[paese].pct18),
        coloreFascia: "#EF8D77",
        coloreEsterno: coloriUI.sfondo
      });
    } else { //altrimenti fa una biglia grigia
      noStroke();
      fill(120);
      circle(x, y, diametro);
    }
  }

  // oscura biglie escluse dal filtro o dall'hover
  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i];
    if (!restaAccesa(paese) || (hoveredCountry && paese !== hoveredCountry)) { //una biglia viene oscurata, cioè NON resta accesa se non rientra nel filtro attivo oppure (||) se non rientra nell'hover
      noStroke();
      fill(0, 100);
      circle(posizioni[i].x, posizioni[i].y, diametro + 1); //si oscura con un cerchio nero con trasparenza
    }
  }

  tint(255, 210); //disegna sopra le biglie l'immagine del barattolo con trasparenza
  image(imgBarattolo, boxX, boxY, larghezzaBox, altezzaBox);
  noTint();

  disegnaPannelloDestra();
  disegnaRipiano();
  disegnaTarghetta(continente, boxX + larghezzaBox / 2);
}


function disegnaBarreContinente() {
  let listaBarre = paesi.map(nomePaese => { //prende l'array paesi, con map esegue ciò che c'è nelle parentesi graffe e poi mette il risultato nel nuovo array listaBarre
    //controlla se il paese ha dati e non sono valori nulli
    let haDati = paesiConDati[nomePaese] && datiBiglie[nomePaese] && Number.isFinite(datiBiglie[nomePaese].pct18);
    return { paese: nomePaese, valore: haDati ? datiBiglie[nomePaese].pct18 : null };
  });

  listaBarre.sort((a, b) => { //sort ordina le barre dal valore più alto a quello più basso. ai paesi senza dati da -1 così restano in fondo
    let va = (a.valore === null) ? -1 : a.valore;
    let vb = (b.valore === null) ? -1 : b.valore;
    return vb - va;
  });

  let yBase = ui.yRipiano - 10; //linea orizzontale da cui partono le barre

  //tutte queste variabili calcolano lo spazio disponibile per le barre a destra delle pillole filtro
  let margineSinistro = ui.mobile ? 20 : 80 * ui.scala;
  let margineDestro = ui.mobile ? 20 : 60 * ui.scala;
  let xSinistra = ui.filtroX + ui.pillolaW + margineSinistro;
  let xDestraGrafico = max(xSinistra + 120, width - margineDestro);
  let larghezzaGrafico = max(120, xDestraGrafico - xSinistra);

  let altezzaMaxBarra = max(140, yBase - 300 * ui.scala); //altezza massima delle barre

  let passo = larghezzaGrafico / max(1, listaBarre.length); //divide la larghezza del grafico per il numero di paesi
  let larghezzaBarra = max(3, min(18, passo * 0.55)); //calcola lo spessore di ogni barra come 42 % del passo ,a mettendo dei limiti

  //linee guida orizzontali per grafico a barre
  for (let g of [25, 50, 75]) { //si ripete tre volte con il 25, 50, 75
    let yLinea = yBase - (g / 80) * altezzaMaxBarra //segue le proporzioni delle barre
    stroke(255, 252, 242, 40); 
    strokeWeight(1);
    line(xSinistra, yLinea, xDestraGrafico, yLinea);

    noStroke();
    fill(255, 252, 242, 150);
    textAlign(RIGHT, CENTER);
    textSize(12);
    if (!ui.mobile) text(g + "%", xSinistra - 10, yLinea); //su mobile si toglie l'etichetta che interferisce con le pillole
  }

  //riga per la media
  let somma = 0; //per sommare tutte le percentuali dei paesi
  let conteggioPaesiValidi = 0; //per contare QUANTI ( e non quali con le variabili che già ho) paesi hanno dati validi

  for(let item of listaBarre){ //scorro gli elementi di listabarre, e ognuno lo chiamo item, ogni item è un oggetti con nome del paese e valore (della percentuale)
    if(item.valore!== null){ //controllo che il paese non sia nullo, quindi vuoto
      somma= somma + item.valore; //ogni volta, sommo il valore di ogni paese, ma devo farlo uno per uno, quindi ogni volta alla somma precedente aggiungo di nuovo il velore del paese seguente, finche i paesi (quindiil ciclo) non sono finiti
      conteggioPaesiValidi++; //se il paese ha dati, il conteggio aumenta (il numero di paesi con dati aumenta di uno)
    } //conteggio mi serve cosi so per quale numero dividere la somma finale
  }

  if (conteggioPaesiValidi>0){
    let media = somma/conteggioPaesiValidi;
    let yMedia= yBase-(media/80)*altezzaMaxBarra; //uso le coordinate delle altre righe del grafico 

    stroke(coloriUI.targa);
    strokeWeight(2);
    line(xSinistra, yMedia, xDestraGrafico, yMedia);

    noStroke();
    fill(coloriUI.targa);
    textAlign(LEFT,BOTTOM);
    textSize(12);
    text("Avg: " + round(media)+"%", xSinistra -52, yMedia+7.5);
  }



  for (let i = 0; i < listaBarre.length; i++) { //scorre tutti i paesi 
    let item = listaBarre[i];
    let xCentro = xSinistra + i * passo + passo / 2; //centro della barra di ogni singolo paese
    let xBarra = xCentro - larghezzaBarra / 2; //bordo sinistro della barra del paese
  
    let haValore = (item.valore !== null); //se il paese ha un valore è true
    let hBarra = 0; //inizialmente è zero
    if (haValore) { //Se il paese ha un valore
      let proporzione = min(1, item.valore / 80);
      hBarra = max(larghezzaBarra, proporzione * altezzaMaxBarra); //la barra non è mai più bassa del suo spessore
    }

    let yBarra = yBase - hBarra; //coordinata della punta superiore della barr

    //rileva l'hover
    let sopraElemento = haValore //si chiede ha valore è true, quindi se il paese su cui sono ha dati 
      ? (mouseX >= xBarra - 4 && mouseX <= xBarra + larghezzaBarra + 4 && mouseY >= yBarra - 16 && mouseY <= yBase) //se si significa che c'è la barra, quindi controlla se il cursore rientra nel rettangolo della barra
      : (dist(mouseX, mouseY, xCentro, yBase - 3) <= max(8, passo * 0.45));  //se no c'è un puntino, quindi controlla se il cursore è nel pallino

    if (sopraElemento) hoveredCountry = item.paese; //se sopraElemento è true allora salva il nome del paese in hoveredCountry

    let attivaFiltro = restaAccesa(item.paese); //vale true se questo paese rientra nel filtro attualmente selezionato
    let isHovered = (item.paese === hoveredCountry); //vale true solo per il paese su cui c'è il mouse in questo momento

    let coloreBarre = color(haValore ? coloreSfondoDaPercentuale(item.valore) : coloriBiglie.noData); //colore della fascia per le barre
    if (!attivaFiltro) coloreBarre.setAlpha(45); //più trasparente se non è attivo dal filtro
    fill(coloreBarre);

    noStroke();
    if (isHovered) { //bordo chiaro sulla barra in hover
      stroke(coloriUI.testo);
      strokeWeight(1.5);
    }

    if(!haValore) { //se non ha dati
      circle(xCentro, yBase - 3, min(6, max(3, larghezzaBarra))); //se non ha dati disegna un cerchio
    } else {
      rect(xBarra, yBarra, larghezzaBarra, hBarra, larghezzaBarra / 2); //se ha dati c'è la barra
    }
  }

  disegnaPannelloDestra();
  disegnaRipiano();
  disegnaTarghetta(continente, width / 2);
}

function draw() {
  background(coloriUI.sfondo);
  hoveredCountry = null;

  fill(coloriUI.testo);
  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  textSize(ui.sizeTitolo);
  textAlign(LEFT, TOP);
  text(continente, ui.xTesto, ui.yTitolo);

  //sottotiolo diverso per biglie e overview
  let testoDescrizione = (modalitaVista === "barre")
  ? "Each bar represents a Country in the Continent, \n sorted by the percentage of girls married before age 18."
  : "The jar represents the Continent, each marble is a Country. \n The curve in each marble shows the percentage \n of girls and boys who were married before the age of 18, \n and of girls who were married before the age of 15.";

  textStyle(NORMAL);
  textSize(ui.sizeDesc);
  textLeading(ui.sizeDesc * 1.25);
  text(testoDescrizione, ui.xTesto, ui.yDesc);

  disegnaSinistra();

  if (modalitaVista === "biglie") { //se il toggle è su biglie fa il barattolo
    disegnaVistaBiglie();
  } else { //altrimenti fa le barre
    disegnaBarreContinente();
  }

  disegnaToggleVista();
}

function mousePressed() {
  if (mouseSuRicerca) return; //se si clicca sulla ricerca, il click non attiva filtri o biglie sotto

  // click sulle pillole filtro verticali
  if (pillolaSotto !== -1) {
    let scelto = fasce[pillolaSotto].id;
    impostaFiltro(filtroAttivo === scelto ? "tutte" : scelto);
    return;
  }

  // click sul toggle in basso a destra
  let { x, y, w, h } = ui.toggle;
  if (mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
    modalitaVista = (mouseX < x + w / 2) ? "biglie" : "barre";
    return;
  }

  if (hoveredCountry) { //se ho cliccato sopra uno dei pallini corrispondenti al paese
    let encodedCountry = encodeURIComponent(hoveredCountry); //fa si che il programma capisca anche se le scritte hanno apostrofi o accenti
    window.location.href = "paese.html?country=" + encodedCountry + "&continente=" + encodeURIComponent(continente); //&continente serve per non perdere quello selezionato
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  aggiornaLayout();
}
