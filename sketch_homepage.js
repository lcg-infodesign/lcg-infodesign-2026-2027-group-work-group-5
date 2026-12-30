let iconaInfo, iconaTeam; //icone menu

let coloreTesto = "#FFFCF2";

let imgBarattolo;
let larghezzaBarattolo = 260; //dimensioni barattolo 
let altezzaBarattolo = 350;
let diametro = 36; //diametro di ogni biglia

let xAfrica, xAmerica, xAsia, xEuropa, xOceania; //variabili per la posizione su x di ogni barattolo di ogni continente
let yBarattoli; //la variabile y è unica perchè i barattoli sono tutti alla stessa altezza

let filtroAttivo = "tutte"; //così di base parte in modo che siano tutti visibili

// fasce di percentuali per le pillole del filtra
let fasce = [
  { id: "No Data", colore: coloriBiglie.noData },
  { id: "0-25%", colore: coloriBiglie.fascia0_25 },
  { id: "26-50%", colore: coloriBiglie.fascia26_50 },
  { id: "50+%", colore: coloriBiglie.fascia51_100 }
];

let titoloPagina = "The truth is..."
let dimensioneTitolo = 60;
let yTitolo=85;

let larghezzaPillola = 128;
let altezzaPillola = 26;
let spazioPillole = 12; //spazio tra una pillola e l'altra
let yEtichettaFiltro = 165; //per la scritta child marriage rate
let yPillole = 200;

//legenda dei motivi sulle biglie
let yTitoloLegenda = 265; //titolo
let yVociLegenda = 300; //le tre voci della elgenda


// colori biglie in corrispondenza alla fascia di età + prende il colore dalla variabile di biglie overview
let coloreRagazze18 = coloriBiglie.ragazze18;
let coloreRagazze15 = coloriBiglie.ragazze15;
let coloreRagazzi = coloriBiglie.ragazzi;

let yRipiano; //altezza del ripiano
let coloreMobile = "#4E3118"; //colore del frontale del mobile
let coloreripiano = "#7A5428"; //colore ripiano di appoggio vasi
let coloreBordoPiano = "#C9B79C"; //linea chiara tra piano e frontale
let spessoreRipiano = 16; //spessore del piano d'appoggio
let altezzaMobile = 80; //altezza del frontale sotto il ripiano

//variabili per il counter di 3 secondi
let inizioSessioneMs = 0; //servirà a contenere il timestamp in millisecondi di quando l'utente ha aperto l'homepage per la prima volta nella scheda
let valoreBaseCounter = 0;  //numero di partenza
let intervalloCounterMs = 3000; // 1 numero ogni 3 sec = 3000 millisecondi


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

let paesiConDati = {}; //oggetto per i paesi che hanno dati
let datiBiglie = {}; //se l'oggetto ha dati, qui salvo i dati che interessano per disegnare la biglia

function posizioniBarattoli() { //la funzione calcola dove mettere i barattoli nella finestra
  let scalaHome = constrain(windowWidth / 1440, 0.4, 1.15); //per rendere la pagina responsive, divido la larghezza dello schermo attuale per 1440, che è la dimensione desktop standard e dico di bloccare il risultato tra schermi molto stretti 0.4 e molto grandi

  larghezzaBarattolo = 260 * scalaHome; //ridimenisoni larghezza base del barattolo facendola in base alla scala
  altezzaBarattolo = larghezzaBarattolo * (350 / 260); //così non schiaccio e deformo l'immagine
  diametro = 36 * scalaHome;

  
  yRipiano = windowHeight - altezzaMobile - spessoreRipiano;

  
  let spazioDisponibileSopraRipiano = yRipiano - (yVociLegenda + 25); //capisco quanto spazio libero cè in verticale dalla fine della legenda e il ripiano
  if (altezzaBarattolo > spazioDisponibileSopraRipiano) {
    altezzaBarattolo = max(90, spazioDisponibileSopraRipiano); //con max 90 in ogni caso non faccio sparire il barattolo
    larghezzaBarattolo = altezzaBarattolo * (260 / 350);
    diametro = larghezzaBarattolo * (36 / 260); //se il barattolo è più alto dello spazio libero che cè, quindi quando a finestra è bassa, allora accorcio la altezza del barattolo
  }

  yBarattoli = yRipiano + 10 - altezzaBarattolo;

  let spaziaturaOrizzontale = larghezzaBarattolo + (30 * scalaHome); //distanza tra un barattolo e l'altro
  let posX = (windowWidth - (5 * spaziaturaOrizzontale - (30 * scalaHome))) / 2; //calcolo il punto di partenza a sinistra e centro tutti i 5 baratoli

  //scrivo la posizione di ogni continente -- ogni volta che vado avanti col continente, passo nel barattolo (nello spazio) successivo
  xAfrica = posX + 0 * spaziaturaOrizzontale;
  xAmerica = posX + 1 * spaziaturaOrizzontale;
  xAsia = posX + 2 * spaziaturaOrizzontale;
  xEuropa = posX + 3 * spaziaturaOrizzontale;
  xOceania = posX + 4 * spaziaturaOrizzontale;

  let scala = constrain(windowWidth / 1440, 0.4, 1.15);
  dimensioneTitolo = 60 * scalaHome;
  larghezzaPillola = 128 * scalaHome;
  altezzaPillola = 26 * scalaHome;
  spazioPillole = 12 * scalaHome;
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");
  textSize(18);

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  //counter --> bisogna calcolare l'orario di inzio della sessione
  let salvato = sessionStorage.getItem("inizioCounter"); //legge dalla memoria temporanea della scheda del browser se esiste già una chiave chiamata inizioCounter 
  if (salvato) { //se c'è lo converte in numero e lo assegna a inizioSessione così da partire da quello
  inizioSessioneMs = Number(salvato);
  } else { //se non c'è (=è la prima volta che apri la pagina) prende i millisecondi trascorsi dal 1° gennaio 1970 fino ad adesso, e li salva -> la data del 1970 è una convenzione informatica storica da cui inziiare i conti per il tempo
  inizioSessioneMs = Date.now(); //date.now serve per avere l'ora attuale --> è il numero di millisecondi che sono passati dal 1° gennaio 1970 fino a questo esatto istante
  sessionStorage.setItem("inizioCounter", String(inizioSessioneMs));
  }

  //icone menu
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");
  iconaDomanda = ("assets/icone/domanda.svg");

  preparaDatiContinenti();
  posizioniBarattoli();

  let frecciaSu = creaBottone(margine, margine, iconaFreccia, 'index.html', "Read again the introduction");
  select('img', frecciaSu).style('transform', 'rotate(90deg)'); //gira la freccia di 90gradi per far sì che punti in alto

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "The project and our purpose");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Our team");

  //barra di ricerca coerente con tutte le pagine
  let xRicerca = margine * 2 + diametroBottone;
  let larghezzaRicerca = width - xRicerca - (diametroBottone * 2 + margine * 3/2) - margine;

  ricercaPaesi(xRicerca, margine, larghezzaRicerca, paesiContinente);

  imgBarattolo = await loadImage("assets/barattolo.png"); //carica il png del barattolo


  //per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente l'homepage già col filtro attivo:
  let params = getURLParams(); //variabile che legge i parametri presenti nell'indirizzo del browser
  if (params.filtro) { //se esiste un filtro nell'url che sto aprendo, allora lo salva in filtro attivo
   filtroAttivo = decodeURIComponent(params.filtro);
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


//funzione che disegna il counter
function disegnaCounter() {
  let trascorsiMs = Date.now() - inizioSessioneMs; //calcola quanti millisecondi sono passati da quando si apre la pagina !!incluso il tempo passato su altre pagine
  let valoreCounter = valoreBaseCounter + floor(trascorsiMs / intervalloCounterMs); //aggiunge al valore base (0 o numero a cui era arrivato) la parte intera (floor) della divisione dei millisecondi trascorsi per 3000 (così fa uno scatto ogni 3 secondi)

  let scalaHome = constrain(windowWidth / 1440, 0.4, 1.15); //per scalare il counter
  let bordoDestro = xOceania + larghezzaBarattolo; //allinea il blocco a dx con il bordo dell'ultimo barattolo
  let wBox = 230 * scalaHome;
  let hBox = 152 * scalaHome;
  let xBox = max(margine, bordoDestro - wBox);
  let yBox = 115 * scalaHome;

  //quadrato dietro
  let sfondoBox = color(255, 252, 242, 22);
  let bordoBox = color(255, 252, 242, 65);
  fill(sfondoBox);
  stroke(bordoBox);
  strokeWeight(1.2);
  rect(xBox, yBox, wBox, hBox, 24 * scalaHome);

  //disegno del testo
  push();
  noStroke();
  fill(coloreTesto);
  textFont("Blinker");
  textAlign(RIGHT, TOP);

  let sizeNumero = 72 * scalaHome;
  textStyle(BOLD);
  textSize(sizeNumero);
  text(valoreCounter, xBox + wBox - 24 * scalaHome, yBox + 18 * scalaHome);

  textStyle(NORMAL);
  textSize(16 * scalaHome);
  textLeading(22 * scalaHome); //interlinea
  text(
    "Children have been married\nsince you opened this page",
    xBox + wBox - 24 * scalaHome,
    yBox + 18 * scalaHome + sizeNumero + 4 * scalaHome
  );
  pop();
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
        coloreRagazze18,
        coloreRagazze15,
        coloreRagazzi
      );
    } else {
      noStroke();
      fill(coloriBiglie.noData); // pallino grigio non cliccabile
      circle(bx, by, diametro); //sennò cerchio grigio
    }

    //se c'è un filtro attivo e questa biglia NON fa parte della fascia scelta,si spegne
    if (!bigliaCorrispondeAlFiltro(paese)) {
      noStroke();
      fill(70, 30, 76, 170); 
      circle(bx, by, diametro + 1); //disegno un cerchio sopra la biglia con le stesse coordinate in modo che la renda spenta
    }
  }
}

//disegno ripiano
function disegnaRipiano() {

  noStroke();

  //frontale ripiano
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile); //inizia sotto piano d'appoggio 

  //piano d'appoggio
  fill(coloreripiano);
  rect(0, yRipiano, width, spessoreRipiano);

  //linea tra piano e frontale
  fill(coloreBordoPiano);
  rect(0, yRipiano + spessoreRipiano - 6, width, 6);
  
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

//legenda marble drawing
function disegnaLegenda() {
  let x = max(margine, xAfrica); //allineata alle pillole sopra

  noStroke();
  fill(coloreTesto);
  textAlign(LEFT, TOP);
  textSize(13);
  text("Marble drawing:", x, yTitoloLegenda);

  let voci = ["Girls under 18", "Girls under 15", "Boys under 18"];
  let colori = [coloreRagazze18, coloreRagazze15, coloreRagazzi]; //sempre i colori presi dall'inizio

  for (let i = 0; i < voci.length; i++) {
    disegnaSimboloLegenda(x + 12, yVociLegenda, colori[i]); //onda colorata

    noStroke();
    fill(coloreTesto);
    textAlign(LEFT, CENTER);
    textSize(13);
    text(voci[i], x + 32, yVociLegenda); //testo dell'onda colorata

    //la voce accanto parte dove finisce quella prima con lo spazio
    x = x + 32 + textWidth(voci[i]) + 26;
  }
}

//piccolo cerchio con dentro la linea ondulata del colore corrispondente
function disegnaSimboloLegenda(x, y, colore) {
  noFill();
  stroke(colore);
  strokeWeight(3);
  beginShape();
  
  for (let t = -11; t <= 11; t++) {
    vertex(x + t, y + sin(t * 0.3) * 2.5);
  }
  endShape();
}


//funzione per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente l'homepage già col filtro attivo
function impostaFiltro(nuovoFiltro) {
  filtroAttivo = nuovoFiltro;
  //se nuovoFiltro è "tutte", l'indirizzo torna homepage.html, altrimenti se hai scelto un filtro attacca il parametro in fondo al url:
  let nuovoUrl = (nuovoFiltro === "tutte") ? "homepage.html" : "homepage.html?filtro=" + encodeURIComponent(nuovoFiltro);
  window.history.replaceState({}, "", nuovoUrl); //comando che sostituisce l'indirizzo nella barra
}

//scritta child marriage rate e le pillole del filtra
function disegnaFiltro() {

  let xInizio = max(margine, xAfrica); //è allineata al primo barattolo
  pillolaSotto = -1; //ad ogni frame riparte da "nessuna"

  noStroke();
  fill(coloreTesto);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(17);
  text("Child marriage rate:", xInizio, yEtichettaFiltro);

  for (let i = 0; i < fasce.length; i++) {
    let x = xInizio + i * (larghezzaPillola + spazioPillole); //x della pillola
    let r = altezzaPillola / 2; //rounded corners del 50% così è tonda

  stroke(255, 252, 242, 110);
  strokeWeight(1);
  fill(fasce[i].colore); //colori presi dalle variabili in alto
  rect(x, yPillole, larghezzaPillola, altezzaPillola, r);
  

  //hover che schiarisce la pillola su cui si è sopra
  if (mouseX > x && mouseX < x + larghezzaPillola && mouseY > yPillole && mouseY < yPillole + altezzaPillola) {
    pillolaSotto = i;
    noStroke();
    fill(255, 252, 242, 35);
    rect(x, yPillole, larghezzaPillola, altezzaPillola, r);
  }

  //pillola selezionata prende un anello esterno più chiaro
  if (filtroAttivo === fasce[i].id) {
    noFill();
    stroke("#FFFCF2");
    strokeWeight(1.5);
    rect(x-4, yPillole - 4, larghezzaPillola + 8, altezzaPillola + 8, r + 4);
  }

  //testo dentro la pillola
  noStroke();
  fill(coloreTesto);
  textAlign(CENTER, CENTER);
  textSize(14);
  text(fasce[i].id, x + larghezzaPillola / 2, yPillole + altezzaPillola / 2);

  }
}

function disegnaTitolo(){
  let xInizio = max(margine, xAfrica);

  push();
  noStroke();
  fill(coloreTesto);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(dimensioneTitolo);
  text(titoloPagina, xInizio, yTitolo);
  pop();
}

function draw() {
  background("#461E4C");

  //titolo
  disegnaTitolo();

  //pillole filtro
  disegnaFiltro();

  //legenda a destra
  disegnaLegenda();

  //counter
  disegnaCounter();

  //ripiano
  disegnaRipiano();

  //capire su quale barattolo è il mouse per scurire gli altri quando si fa hover con il mouse
  let barattoloHover = ""; //per ora nessuno
  if (mouseX > xAfrica && mouseX < xAfrica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) barattoloHover = "Africa";
  if (mouseX > xAmerica && mouseX < xAmerica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) barattoloHover = "Americas";
  if (mouseX > xAsia && mouseX < xAsia + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) barattoloHover = "Asia";
  if (mouseX > xEuropa && mouseX < xEuropa + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) barattoloHover = "Europe";
  if (mouseX > xOceania && mouseX < xOceania + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) barattoloHover = "Oceania";
  
  tint(255, 210) //per rendere i barattoli trasparenti più fedeli possibile al mockup
  
  //barattolo Africa
  disegnaBiglieNelBarattolo("Africa",xAfrica, yBarattoli);
  image(imgBarattolo, xAfrica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo America
  disegnaBiglieNelBarattolo("Americas", xAmerica, yBarattoli);
  image(imgBarattolo, xAmerica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo Asia
  disegnaBiglieNelBarattolo("Asia", xAsia, yBarattoli);
  image(imgBarattolo, xAsia, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo Europa
  disegnaBiglieNelBarattolo("Europe", xEuropa, yBarattoli);
  image(imgBarattolo, xEuropa, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  //barattolo Oceania
  disegnaBiglieNelBarattolo("Oceania", xOceania, yBarattoli);
  image(imgBarattolo, xOceania, yBarattoli, larghezzaBarattolo, altezzaBarattolo);

  noTint(); //toglie la trasparenza

  //scurire i barattoli su cui non si sta facendo hover
  if (barattoloHover !== "") {
    tint(0, 0, 0, 150);
    if (barattoloHover !== "Africa") image(imgBarattolo, xAfrica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
    if (barattoloHover !== "Americas") image(imgBarattolo, xAmerica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
    if (barattoloHover !== "Asia") image(imgBarattolo, xAsia, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
    if (barattoloHover !== "Europe") image(imgBarattolo, xEuropa, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
    if (barattoloHover !== "Oceania") image(imgBarattolo, xOceania, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
  noTint();
  }

  //targhette con i nomi dei continenti, centrate sotto ogni barattolo
  disegnaTarghetta("Africa", xAfrica + larghezzaBarattolo / 2);
  disegnaTarghetta("Americas", xAmerica + larghezzaBarattolo / 2);
  disegnaTarghetta("Asia", xAsia + larghezzaBarattolo / 2);
  disegnaTarghetta("Europe", xEuropa + larghezzaBarattolo / 2);
  disegnaTarghetta("Oceania", xOceania + larghezzaBarattolo / 2);

  if (pillolaSotto !== -1 || barattoloHover !=="") cursor(HAND); //per mostrare la manina in entrambi i casi ho messo ||
  else cursor(ARROW) //mette la manina se si sta passando con il mouse sul bottone cliccabile del filtro o sul barattolo

}

function mousePressed() {

  if (mouseSuRicerca) return; //se si clicca sulla barra o su un suggerimento non prende ciò che sta sotto

  //il clic sulla pillola attiva quella fascia, ma se era già attiva, torna la visione di insieme
  if (pillolaSotto !== -1) {
    if (filtroAttivo === fasce[pillolaSotto].id) {
      impostaFiltro("tutte");
    } else {
      impostaFiltro(fasce[pillolaSotto].id);
    }
    return;
  }

  //clic sui barattoli per aprire la pagina del continente
  if (mouseX > xAfrica && mouseX < xAfrica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Africa";
  }
  if (mouseX > xAmerica && mouseX < xAmerica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Americas";
  }
  if (mouseX > xAsia && mouseX < xAsia + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Asia";
  }
  if (mouseX > xEuropa && mouseX < xEuropa + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Europe";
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
