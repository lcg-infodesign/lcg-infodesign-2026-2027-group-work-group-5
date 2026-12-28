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

// fasce di percentuali per le pillole del filtro
let fasce = [
  { id: "No Data", colore: coloriBiglie.noData },
  { id: "0-25%", colore: coloriBiglie.fascia0_25 },
  { id: "26-50%", colore: coloriBiglie.fascia26_50 },
  { id: "50+%", colore: coloriBiglie.fascia51_100 }
];

let filtroX = 55;
let filtroYInizio = 350;
let larghezzaPillola = 128;
let altezzaPillola = 26;
let spazioPillole = 10;
let pillolaSotto = -1; //ricorda su quale pillola passa il mouse

// colori biglie
let coloreRagazze18 = coloriBiglie.ragazze18;
let coloreRagazze15 = coloriBiglie.ragazze15;
let coloreRagazzi = coloriBiglie.ragazzi;

// ripiano
let yRipiano; //altezza del ripiano
let coloreMobile = "#55300E";
let coloreripiano = "#7A5428"; 
let spessoreRipiano = 16; //spessore del piano d'appoggio
let altezzaMobile = 80; //altezza del frontale sotto il ripiano

// toggle 
let modalitaVista = "biglie"; //variabile che dice se siamo su biglie o overview (all'inizio è biglie)
let toggleHover = false; //variabile del mousehover, inizialmente falsa

//posizione nome paese a destra all'hover
let xInfoPaese;
let yInfoPaese = 440;

let imgBarattolo;

//per la responsivness
let scalaUI = 1;
let isMobileLayout = false;


async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

  //menu
  iconaHome = ("assets/icone/home.svg");
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");

  //barattolo
  imgBarattolo = await loadImage("assets/barattolo.png");
  

  let params = getURLParams();
  continente = params.continente ? decodeURIComponent(params.continente) : "Africa";
  if (continente === "America") continente = "Americas"; //rendo i nomi in inglese
  if (continente === "Europa") continente = "Europe";
  if (!paesiContinente[continente]) continente = "Africa";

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
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Our team");

  //barra di ricerca
  let xRicerca = margine * 2 + diametroBottone;
  let larghezzaRicerca = width - xRicerca - (diametroBottone * 2 + margine * 3/2) - margine;
  
  ricercaPaesi(xRicerca, margine, larghezzaRicerca, paesiContinente);

  //devo far diventare home.svg un'immagine (non una stringa)per disegnarla dentro il toggle
  iconaHome = await loadImage("assets/icone/home.svg");

  aggiornaPosizioneInfoPaese();
  aggiornaLayoutResponsive()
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

      //per la determinata riga r, leggo questa serie di valori, con trim che pulisce dagli spazi cosi che si asempre leggibile e non dia errori
      let sexVal = myTable.getString(r, "sex").trim(); //sesso 
      let indicatorVal = myTable.getString(r, "indicator").trim(); //età a cui si sono sposati
      let measureVal = myTable.getString(r, "measure").trim(); //unità di misura, quindi percento
      let disaggregationVal = myTable.getString(r, "disaggregation").trim(); //quale livello di dettaglio tiene conto (che sia total, urban o rural)
      let valNumero = parseFloat(myTable.getString(r, "value")); //converte il value in numeron decimale da testo

      if (measureVal === "Percent" && disaggregationVal === "Total" && Number.isFinite(valNumero)) {
        if (sexVal === "Women" && indicatorVal === "Married by 18") haDati = true;
        if (sexVal === "Women" && indicatorVal === "Married by 15") pct15 = valNumero;
        if (sexVal === "Men" && indicatorVal === "Married by 18") pctMaschi = valNumero;
      }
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


function disegnaSinistra(){
  pillolaSotto = -1;

  let s = constrain(width / 1440, 0.45, 1.15);
  // let scala = min(width / 1920, height / 1080); //scala gli elementi in base alla grandezza del monitor

  //scritta
  noStroke();
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(max(13, 15 * s));
  text("Child marriages rate:", filtroX, filtroYInizio - 28*s);

  //diesgno bottoni filtro
  for (let i = 0; i < fasce.length; i++) { //scorre tutte le 4 fasce delle pillole
    let y = filtroYInizio + i * (altezzaPillola + spazioPillole); //ogni pillola scende di un'altezza più lo spazio tra una e l'altrs
    let r = altezzaPillola / 2; //per fare i lati arrotondati
    let isHover = mouseX > filtroX && mouseX < filtroX + larghezzaPillola && mouseY > y && mouseY < y + altezzaPillola; //controlla se mouseX e mouseY sono dentro il rettangolo della pillola

    stroke(255, 252, 242, 110);
    strokeWeight(1);
    fill(fasce[i].colore); //bordo
    rect(filtroX, y, larghezzaPillola, altezzaPillola, r);

    //se isHover è vero salva pillolaSotto = i, così mousePressed sa quale pillola è stata cliccata + la fa più chiara
    if (isHover) {
      pillolaSotto = i;
      noStroke();
      fill(255, 252, 242, 35);
      rect(filtroX, y, larghezzaPillola, altezzaPillola, r);
    }

    //disegna un secondo rettangolo più largo con solo il bordo chiaro per evidenziare il filtro attivo
    if (filtroAttivo === fasce[i].id) {
      noFill();
      stroke("#FFFCF2");
      strokeWeight(1.5);
      rect(filtroX - 4, y - 4, larghezzaPillola + 8, altezzaPillola + 8, r + 4);
    }

    noStroke();
    fill("#FFFCF2");
    textAlign(CENTER, CENTER);
    textSize(max(13, 15 * s));
    //fasce[i].id scrive al centro della pillola il nome della fascia 
    text(fasce[i].id, filtroX + larghezzaPillola / 2, y + altezzaPillola / 2);
  }

  if (modalitaVista === "biglie") {
   // legenda con onde colorate
   let yLegenda = filtroYInizio + fasce.length * (altezzaPillola + spazioPillole) + 24;
   noStroke();
   fill("#FFFCF2");
   textAlign(LEFT, TOP);
   textSize(max(13, 15 * s));
   text("Marble drawing:", filtroX, yLegenda);

   let voci = ["Girls under 18", "Girls under 15", "Boys under 18"];
   let colori = [coloreRagazze18, coloreRagazze15, coloreRagazzi];

   for (let i = 0; i < voci.length; i++) {
    let yVoce = yLegenda + 32 + i * 24;
    disegnaSimboloLegenda(filtroX + 11, yVoce, colori[i]);

    noStroke();
    fill("#FFFCF2");
    textAlign(LEFT, CENTER);
    textSize(max(13, 15 * s));
    text(voci[i], filtroX + 28, yVoce);
    }
  }
}


//disegna a destra il nome del paese quando passi sopra una biglia con dati
function disegnaPannelloDestra(xPos, yPos) {

  if (!hoveredCountry) return; //se il mouse non è su nessuna biglia la funzione si ferma con return e non esegue ciò che sta sotto


  fill("#FFFCF2");
  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  textSize(36);
  textAlign(LEFT, TOP);
  text(hoveredCountry, xPos, yPos);

  let d = datiBiglie[hoveredCountry]; //d sono i dati della biglia presi dall'oggetto datibigle
  if (!d) { //se d è vuoto, quindi il paese è senza dati 
    textStyle(NORMAL);
    textSize(15);
    text("There is no data on child marriage for this country", xPos, yPos + 50); //allora scrive no data
    return; //ferma la funzione, quindi esce e non esegue quelle che ce sotto 
  } //se non ci fosse return, andrebbe avanti a eseguire quello che c'è dopo, ma non essendoci dati verrebbe errore

  //scritte
  let statistiche = [
    {colore: coloreRagazze18, testo: "Child Marriage for girls under 18: " + round(d.pct18) + "%"}, //colore pallino, percentuale arrotondata dei dati associati a percentuale 18
    {colore: coloreRagazze15, testo: "Child Marriage for girls under 15: " + (d.pct15 !== null ? round(d.pct15) + "%" : "No data")}, //in questo caso serve controllare se i dati ci sono, quindi se controllo ed è null, allora scrive no data
    {colore: coloreRagazzi, testo: "Child Marriage for boys under 18: " + (d.pctMaschi !== null ? round(d.pctMaschi) + "%" : "No data")}
  ];

  textStyle(NORMAL);
  textSize(14);
  for (let i = 0; i < statistiche.length; i++) { //il ciclo gira per ogni voce
    let yRiga = yPos + 55 + i * 24; //parte lasciando spazio dalla scritta del paese e ogni giro scende un tot (24)

    if (i === 0) fill(coloreRagazze18); //se la statistica è la prima, aallora colora in un certo modo, e così via
    if (i === 1) fill(coloreRagazze15);
    if (i === 2) fill(coloreRagazzi);

    circle(xPos + 6, yRiga + 8, 12); //disegnoil pallino

    fill("#FFFCF2");
    text(statistiche[i].testo, xPos + 20, yRiga);
  }
}

//disegno ripiano
function disegnaRipiano() {
  //frontale ripiano
  noStroke();
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile); //inizia sotto piano d'appoggio 

  // piano d'appoggio
  fill(coloreripiano);
  rect(0, yRipiano, width, spessoreRipiano);
}


function disegnaToggleVista() {
  let wToggle = min(156, width * 0.34); //larghezza
  let hToggle = min(44, altezzaMobile - 16); //altezza
  let xToggle = width/2 - wToggle/2; //allinea il lato destro del toggle alla stessa distanza dal bordo destro che filtroX ha dal bordo sinistro
  let yToggle = yRipiano + spessoreRipiano + (altezzaMobile - hToggle) / 2; //centra verticalmente il toggle dentro la fascia del mobile

  toggleHover = mouseX > xToggle && mouseX < xToggle + wToggle && mouseY > yToggle && mouseY < yToggle + hToggle; //diventa true se il cursore è dentro quel rettangolo

  // disegna pillola esterna con bordo chiaro
  fill(62, 22, 68);
  stroke("#FFFCF2");
  strokeWeight(1.2);
  rect(xToggle, yToggle, wToggle, hToggle, hToggle / 2);

  let diametroCerchio = hToggle - 4;
  let cyToggle = yToggle + hToggle / 2; //altezza dei cerchi dentro la pillola
  let cxSinistro = xToggle + hToggle / 2; //centro orizzontale del cerchio a sx
  let cxDestro = xToggle + wToggle - hToggle / 2; // e del cerchio a dx

  let isBiglie = (modalitaVista === "biglie"); //isBiglie vale true quando modalitaVista è "biglie", e false quando è "barre"

  // cerchio sinistro
  if (isBiglie) {
    fill("#FFFCF2"); //se il cerchio è attivo è chiaro...
    stroke("#FFFCF2");
    strokeWeight(1.5);
  } else {
    fill(62, 22, 68); //...altrimenti è scuro
    stroke("#FFFCF2");
    strokeWeight(1.2);
  }
  circle(cxSinistro, cyToggle, diametroCerchio);

  //cerchio destro 
  if (!isBiglie) {
    fill("#FFFCF2");
    stroke("#FFFCF2");
    strokeWeight(1.5);
  } else {
    fill(62, 22, 68);
    stroke("#FFFCF2");
    strokeWeight(1.2);
  }
  circle(cxDestro, cyToggle, diametroCerchio);

  // icona sinistra barattolo
  let latoIcona = diametroCerchio - 12;
  if (iconaHome && iconaHome.width > 0) {
    push();
    imageMode(CENTER);
    if (!isBiglie) {
      tint("#FFFCF2");
    } else {
      noTint();
    }
    image(iconaHome, cxSinistro, cyToggle, latoIcona, latoIcona);
    pop();
  }

  // icona destra barre
  stroke(isBiglie ? "#FFFCF2" : "#461E4C"); //il colore cambia in base a isBiglie
  strokeWeight(2.5);
  line(cxDestro - 7, cyToggle + 6, cxDestro - 7, cyToggle - 1);
  line(cxDestro, cyToggle + 6, cxDestro, cyToggle - 6);
  line(cxDestro + 7, cyToggle + 6, cxDestro + 7, cyToggle + 2);
}

//funzione per far si che se condivido l'url con qualcuno con un filtro attivo (ad esempio biglie 50%+), quella persona apra direttamente la pagina già col filtro attivo
function impostaFiltro(nuovoFiltro) {
  filtroAttivo = nuovoFiltro;
  let nuovoUrl = (nuovoFiltro === "tutte")
    ? "continente.html?continente=" + encodeURIComponent(continente)
    : "continente.html?continente=" + encodeURIComponent(continente) + "&filtro=" + encodeURIComponent(nuovoFiltro);
  window.history.replaceState({}, "", nuovoUrl);
}

function aggiornaPosizioneInfoPaese() {
  let scala = constrain(min(width / 1440, height / 900), 0.5, 1.25);
  if (width < 768) {
    // su mobile posizioniamo l'info del paese in alto a destra o sopra il ripiano senza uscire
    xInfoPaese = max(16, width * 0.52);
    yInfoPaese = 135;
  } else {
    let larghezzaBoxRif = 343 * 1.17 * scala;
    let boxXRif = (width - larghezzaBoxRif) / 2;
    xInfoPaese = min(width - 280 * scala, boxXRif + larghezzaBoxRif + 50 * scala);
    yInfoPaese = 320 * scala;
  }
}


function disegnaBarreContinente() {
  let listaBarre = [];
  //controlla se per il paese esistono dati per pct18 salvando il valore, altrimenti salva null
  for (let i = 0; i < paesi.length; i++) {
    let nomePaese = paesi[i];
    let haDati = paesiConDati[nomePaese] && datiBiglie[nomePaese] && Number.isFinite(datiBiglie[nomePaese].pct18);
    listaBarre.push({  //riempie l'array
      paese: nomePaese,
      valore: haDati ? datiBiglie[nomePaese].pct18 : null
    });
  }

  listaBarre.sort(function(a, b) { //ordina i paesi dal valore più alto a quello più basso
    let va = (a.valore === null) ? -1 : a.valore; //assegna -1 ai paesi null così rimangono ultimi
    let vb = (b.valore === null) ? -1 : b.valore;
    return vb - va;
  });

  let yBase = yRipiano - 10;
  let xSinistra = filtroX + larghezzaPillola + 80 * scalaUI;
  let xDestraGrafico = max(xSinistra + 120, width - 60 * scalaUI);
  let larghezzaGrafico = max(120, xDestraGrafico - xSinistra);
  let altezzaMaxBarra = max(140, yBase - 300 * scalaUI);

  let passo = larghezzaGrafico / max(1, listaBarre.length);
  let larghezzaBarra = max(3, min(18, passo * 0.55));

  // linee guida orizzontali
  for (let g of [25, 50, 75]) {
    let yLinea = yBase - (g / 80) * altezzaMaxBarra;
    stroke(255, 252, 242, 40);
    strokeWeight(1);
    line(xSinistra, yLinea, xDestraGrafico, yLinea);

    noStroke();
    fill(255, 252, 242, 150);
    textAlign(RIGHT, CENTER);
    textSize(12);
    text(g + "%", xSinistra - 10, yLinea);
  }

  // riga della media
  let somma = 0;
  let conteggioPaesiValidi = 0;
  for (let item of listaBarre) {
    if (item.valore !== null) {
      somma += item.valore;
      conteggioPaesiValidi++;
    }
  }

  if (conteggioPaesiValidi > 0) {
    let media = somma / conteggioPaesiValidi;
    let yMedia = yBase - (media / 80) * altezzaMaxBarra;

    stroke("#D6AE58");
    strokeWeight(2);
    line(xSinistra, yMedia, xDestraGrafico, yMedia);

    noStroke();
    fill("#D6AE58");
    textAlign(LEFT, BOTTOM);
    textSize(12);
    text("Avg: " + round(media) + "%", xSinistra - 52, yMedia + 7.5);
  }

  hoveredCountry = null;
  
  //calcola dove mettere orizzontalmente ciascuna barra, paese per paese:
  for (let i = 0; i < listaBarre.length; i++) {
    let item = listaBarre[i];
    let xCentro = xSinistra + i * passo + passo / 2; //centro della barra di ciascun paese
    let xBarra = xCentro - larghezzaBarra / 2; //trova l'angolo in alto a sx della barra (per avere il punto di partenza di rect)

    let haValore = (item.valore !== null);
    let hBarra = 0;
    if (haValore) {
      //calcola quanto pesa il valore della percentuale del paese rispetto a 80% (con un tetto massimo di 1, cioè il 100% dell'altezza disponibile)
      let proporzione = min(1, item.valore / 80);
      //se il valore è maggiore di 0 rimangono un minimo di 6px così non sparisce, se è 0 lascia 2px
      hBarra = (item.valore > 0) ? max(6, proporzione * altezzaMaxBarra) : 2;
    }

    let yBarra = yBase - hBarra; //trova la y del bordo superiore della barra partendo dalla base e salendo di hBarra

    let sopraElemento = haValore
      //se haValore è vero, controlla se il cursore è vicino alla barra
      ? (mouseX >= xBarra - 4 && mouseX <= xBarra + larghezzaBarra + 4 && mouseY >= yBarra - 16 && mouseY <= yBase)
      // se haValore è falso controlla la distanza del cursore dal centro del puntino
      : (dist(mouseX, mouseY, xCentro, yBase - 3) <= max(8, passo * 0.45));

    if (sopraElemento) {
      hoveredCountry = item.paese;
    }

    let attivaFiltro = restaAccesa(item.paese); //verifica se il paese rispetta il filtro attivo a sinistra

    let isHovered = (item.paese === hoveredCountry); //è true solo per il paese su cui sta il mouse

    
    let coloreBarre = color(haValore ? coloreSfondoDaPercentuale(item.valore) : coloriBiglie.noData);
    if (!attivaFiltro) coloreBarre.setAlpha(45);
    fill(coloreBarre);

    noStroke();
    if (isHovered) {
      stroke("#FFFCF2");
      strokeWeight(1.5);
    }

    if (!haValore) {
      circle(xCentro, yBase - 3, min(6, max(3, larghezzaBarra)));
    } else {
      rect(xBarra, yBarra, larghezzaBarra, hBarra, larghezzaBarra / 2);
    }
  }

  //nome del paese a dx all'hover
  if (hoveredCountry) {
  //controlla se per il paese esistono i dati e se pct18 è un numero valido
  let haValoreHovered = datiBiglie[hoveredCountry] && Number.isFinite(datiBiglie[hoveredCountry].pct18);

  noStroke();
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(28);
  text(hoveredCountry, xInfoPaese, yInfoPaese);

  textStyle(NORMAL);
  textSize(14);
  fill("#FFFCF2");
  if (haValoreHovered) {
    text("Click on the country to see more", xInfoPaese, yInfoPaese + 45);
  } else {
    text("No data", xInfoPaese, yInfoPaese + 45);
  }
  }
}


function draw() {
  background("#461E4C");

  let s = constrain(width / 1440, 0.45, 1.15);
  // let scala = constrain(min(width / 1440, height / 900), 0.45, 1.25); //scala gli elementi in base alla grandezza del monitor

  let xTesto = max(20, 52 * s);
  let yTitolo = max(72, 112 * s);
  let sizeTitolo = 64 * s;

  fill("#FFFCF2");
  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  textSize(sizeTitolo);
  textAlign(LEFT, TOP);
  text(continente, xTesto, yTitolo);

  let yDescrizione = yTitolo + sizeTitolo + 8 * s;
  let sizeDesc = max(10, 12 * s);
  let interlineaDesc = sizeDesc * 1.25;

  textStyle(NORMAL);
  textSize(sizeDesc);
  textLeading(interlineaDesc);
  let testoDescrizione = (modalitaVista === "barre")
    ? "Each bar represents a Country in the Continent, \n sorted by the percentage of girls married before age 18."
    : "The jar represents the Continent, each marble is a Country. \n The curve in each marble shows the percentage \n of girls and boys who were married before the age of 18, \n and of girls who were married before the age of 15.";
  text(testoDescrizione, xTesto, yDescrizione);


  disegnaSinistra();

  if (modalitaVista === "biglie") {
  //posizione biglie contenitore

  // calcola spazio disponibile per il barattolo evitando sovrapposizioni
  let margineSinistroBox = isMobileLayout ? (filtroX + larghezzaPillola + 12) : 220 * scalaUI;
  let margineDestroBox = isMobileLayout ? 16 : 220 * scalaUI;
  let larghezzaDisponibileBox = max(140, width - margineSinistroBox - margineDestroBox);

  let scalaBox = min(1.17 * scalaUI, larghezzaDisponibileBox / 343);
  let larghezzaBox = 343 * scalaBox;
  let altezzaBox = 462 * scalaBox * 1.06;

  let boxX = isMobileLayout
    ? margineSinistroBox + (larghezzaDisponibileBox - larghezzaBox) / 2
    : (width - larghezzaBox) / 2;
  let boxY = yRipiano - altezzaBox;

  let diametroLocale = constrain(44 * scalaBox, 18, 48);
  let passoX = diametroLocale + 2 * scalaBox;
  let passoY = diametroLocale * 0.86;
  let colonne = 6;
  let centroX = boxX + larghezzaBox / 2;
  let bottomY = boxY + altezzaBox - diametroLocale / 2 - 54 * scalaBox;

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

    if (dist(mouseX, mouseY, x, y)<diametroLocale/2){
      hoveredCountry=paese;
    }

    if (haDati && datiBiglie[paese]) {
    disegnaBigliaIllustrata(datiBiglie[paese], x, y, diametroLocale, {
    coloreSfondo: coloreSfondoDaPercentuale(datiBiglie[paese].pct18), //.pct18 è una proprietà di datiBiglie creata in biglie_overview, cioè la percentuale relativa ai 18 anni per quel paese
    coloreFascia: "#EF8D77",
    coloreEsterno: "#461E4C"
    });
    } else {
    noStroke();
    fill(120); // pallino grigio non cliccabile
    circle(x, y, diametroLocale);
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
      fill(0, 100);
      circle(x, y, diametroLocale + 1);
    } //se tale paese non è nella fascia scelta, oppure se esiste una biglia su cui si sta facendo hover ma quel determinato paese non è toccato dal mouse, si oscurano 
  }

  //barattolo
  tint(255, 210) //per rendere il barattolo trasparente, più fedele al mockup
  image(imgBarattolo, boxX, boxY, larghezzaBox, altezzaBox);
  noTint();
  
  disegnaPannelloDestra(xInfoPaese, yInfoPaese);
  disegnaRipiano();
  } else {
    disegnaBarreContinente();
    disegnaRipiano();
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
  let wToggle = 156;
  let hToggle = 44;
  let xToggle = width/2 - wToggle/2;
  let yToggle = yRipiano + spessoreRipiano + (altezzaMobile - hToggle) / 2;

  if (mouseX > xToggle && mouseX < xToggle + wToggle && mouseY > yToggle && mouseY < yToggle + hToggle) {
    modalitaVista = (mouseX < xToggle + wToggle / 2) ? "biglie" : "barre";
    return;
  }

  if (hoveredCountry) { //se ho cliccato sopra uno dei pallini corrispondenti al paese
    let haDati = datiBiglie[hoveredCountry] && Number.isFinite(datiBiglie[hoveredCountry].pct18);
    if (!haDati) return;
    
    let encodedCountry = encodeURIComponent(hoveredCountry); //fa si che il programma capisca anche se le scritte hanno apostrofi o accenti
    
    window.location.href = "paese.html?country=" + encodedCountry + "&continente=" + continente; //&continente serve per non perdere quello selezionato
  }
}

//responsive
function aggiornaLayoutResponsive() {
  isMobileLayout = width < 768;
  scalaUI = constrain(min(width / 1440, height / 900), 0.48, 1.25);

  yRipiano = height - altezzaMobile - spessoreRipiano;

  let s = constrain(width / 1440, 0.45, 1.15);
  let yTitolo = max(72, 112 * s);
  let sizeTitolo = 64 * s;
  let yDescrizione = yTitolo + sizeTitolo + 12 * s;
  let sizeDesc = max(13, 18 * s);
  let fineDescrizione = yDescrizione + sizeDesc * 1.25 * 4;

  if (isMobileLayout) {
    filtroX = 16;
    larghezzaPillola = min(105, width * 0.26);
    altezzaPillola = 22;
    spazioPillole = 7;
    filtroYInizio = max(250, fineDescrizione + 28);
  } else {
    filtroX = max(32, 55 * scalaUI);
    larghezzaPillola = 128 * scalaUI;
    altezzaPillola = 26 * scalaUI;
    spazioPillole = 10 * scalaUI;
    filtroYInizio = max(340, fineDescrizione + 36);
  }

  aggiornaPosizioneInfoPaese();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  aggiornaPosizioneInfoPaese();
  aggiornaLayoutResponsive()
}//rende la pagina responsive