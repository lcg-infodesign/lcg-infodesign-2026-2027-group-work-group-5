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

// fasce di percentuali per le pillole del filtro
let fasce = [
  { id: "No Data", colore: coloriBiglie.noData },
  { id: "0-25%", colore: coloriBiglie.fascia0_25 },
  { id: "26-50%", colore: coloriBiglie.fascia26_50 },
  { id: "50+%", colore: coloriBiglie.fascia51_100 }
];

let filtroX = 140;
let filtroYInizio = 225;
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
let yInfoPaese = 220;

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

  //devo far diventare home.svg un'immagine (non una stringa)per disegnarla dentro il toggle
  iconaHome = await loadImage("assets/icone/home.svg");

  aggiornaPosizioneInfoPaese();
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

  //scritta
  noStroke();
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(16);
  text("Child marriages rate:", filtroX, filtroYInizio - 30);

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
    textSize(13);
    //fasce[i].id scrive al centro della pillola il nome della fascia 
    text(fasce[i].id, filtroX + larghezzaPillola / 2, y + altezzaPillola / 2);
  }

  if (modalitaVista === "biglie") {
   // legenda con onde colorate
   let yLegenda = filtroYInizio + fasce.length * (altezzaPillola + spazioPillole) + 24;
   noStroke();
   fill("#FFFCF2");
   textAlign(LEFT, TOP);
   textSize(14);
   text("Marble drawing:", filtroX, yLegenda);

   let voci = ["Girls under 18", "Girls under 15", "Boys under 18"];
   let colori = [coloreRagazze18, coloreRagazze15, coloreRagazzi];

   for (let i = 0; i < voci.length; i++) {
    let yVoce = yLegenda + 32 + i * 24;
    disegnaSimboloLegenda(filtroX + 11, yVoce, colori[i]);

    noStroke();
    fill("#FFFCF2");
    textAlign(LEFT, CENTER);
    textSize(13);
    text(voci[i], filtroX + 28, yVoce);
    }
  }
}


//disegna a destra il nome del paese e le percentuali quando passi sopra una biglia con dati
function disegnaPannelloDestra(xInfoPaese, yInfoPaese) {
  if (!hoveredCountry) return; //funziona solo se il mouse ci passa sopra

  noStroke(); //nome del paese
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textSize(28);
  text(hoveredCountry, xInfoPaese, yInfoPaese);

  let d = datiBiglie[hoveredCountry]; //la funzione datibiglije riceve il paese su cui si passa sopra
  if (!d) {
    textSize(14);
    fill("#FFFCF2");
    text("No data", xInfoPaese, yInfoPaese + 45);
    return;
  }

  textSize(14);
  fill("#FFFCF2");
  text("Click on the marble to see more", xInfoPaese, yInfoPaese + 45);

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
  let wToggle = 156; //larghezza
  let hToggle = 44; //altezza
  let xToggle = width - filtroX - wToggle; //allinea il lato destro del toggle alla stessa distanza dal bordo destro che filtroX ha dal bordo sinistro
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

function aggiornaPosizioneInfoPaese() {
  let larghezzaBoxRif = 343 * 1.17;
  let boxXRif = (width - larghezzaBoxRif) / 2;
  xInfoPaese = min(width - 350, boxXRif + larghezzaBoxRif + 60);
  yInfoPaese = 220;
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


  let staccoTavolo = 10; //quanto le barre sono distanti dal tavolo
  let yBase = yRipiano - staccoTavolo;

  let xSinistra = filtroX + larghezzaPillola + 65;
  let xDestraGrafico = width - 195;
  let larghezzaGrafico = max(260, xDestraGrafico - xSinistra);
  let limiteAlto = 120;
  let altezzaMaxBarra = max(200, yBase - limiteAlto);

  let passo = larghezzaGrafico / max(1, listaBarre.length); //divide lo spazio orizzontale per il numero di paesi del continente
  let larghezzaBarra = max(4.5, min(12, passo * 0.42));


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

    noStroke(); 
    if (!haValore) { //se il paede NON ha dati fa un cerchio
      fill(255, 252, 242);
      circle(xCentro, yBase - 3, min(6, max(3, larghezzaBarra)));
    } else { //se invece ha dati sceglie il colore in base alla percentuale
      if (isHovered) {
        fill(coloreSfondoDaPercentuale(item.valore));
      } else if (attivaFiltro) {
        fill(255, 252, 242, 165);
      } else {
        fill(255, 252, 242, 45); //colore molto tenue se la barra è spenta dal filtro
      }
      rect(xBarra, yBarra, larghezzaBarra, hBarra, larghezzaBarra / 2, larghezzaBarra / 2);
    }

    // scritta verticale sopra la barra in hover
    if (isHovered && haValore) {
      push();
      translate(xCentro, yBarra - 8); //si posiziona sopra la punta della barra
      rotate(-HALF_PI); //ruota di 90 gradi
      noStroke();
      fill("#FFFCF2");
      textAlign(LEFT, CENTER);
      textStyle(NORMAL);
      textSize(11);
      text(item.paese + ": " + item.valore + "%", 0, 0);
      pop();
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

  fill("#FFFCF2");
  noStroke();
  textSize(42);
  textAlign(LEFT, BASELINE);
  textStyle(BOLD);
  text(continente.toUpperCase(), margine, 150); //to upper case rende le parole in maiuscolo

  disegnaSinistra();

  if (modalitaVista === "biglie") {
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
      fill(0, 100);
      circle(x, y, diametro + 1);
    } //se tale paese non è nella fascia scelta, oppure se esiste una biglia su cui si sta facendo hover ma quel determinato paese non è toccato dal mouse, si oscurano 
  }

  //barattolo
  tint(255, 210) //per rendere il barattolo trasparente, più fedele al mockup
  image(imgBarattolo, boxX, boxY, larghezzaBox, altezzaBox);
  
  disegnaPannelloDestra(xInfoPaese, yInfoPaese);
  disegnaRipiano();
  disegnaTarghetta(continente, boxX + larghezzaBox / 2);
  } else {
    disegnaBarreContinente();
    disegnaRipiano();
    disegnaTarghetta(continente, width / 2);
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
  let xToggle = width - filtroX - wToggle;
  let yToggle = yRipiano + spessoreRipiano + (altezzaMobile - hToggle) / 2;

  if (mouseX > xToggle && mouseX < xToggle + wToggle && mouseY > yToggle && mouseY < yToggle + hToggle) {
    modalitaVista = (mouseX < xToggle + wToggle / 2) ? "biglie" : "barre";
    return;
  }

  if (hoveredCountry) { //se ho cliccato sopra uno dei pallini corrispondenti al paese
    let encodedCountry = encodeURIComponent(hoveredCountry); //fa si che il programma capisca anche se le scritte hanno apostrofi o accenti
    
    window.location.href = "paese.html?country=" + encodedCountry + "&continente=" + continente; //&continente serve per non perdere quello selezionato
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  aggiornaPosizioneInfoPaese();
}//rende la pagina responsive
