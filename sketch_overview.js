let iconaContinente, iconaInfo, iconaTeam; //icone menu

let myTable;
let selectedCountry = "";
let continente = "Africa"; //variabile per salvare il continente "attivo", parte da africa ma cambia in base alla pagina
let paesi = [];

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

//array con tre categorie, quindi i tre filtri collegati ai dati
let opzioni = [
  { label: "Girls under 18", sex: "Women", indicator: "Married by 18", colore: "#EF8D77" },
  { label: "Girls under 15", sex: "Women", indicator: "Married by 15", colore: "#EEB9A0" },
  { label: "Boys under 18", sex: "Men", indicator: "Married by 18", colore: "#E2B159" }
];
let filtroScelto = 0; //così la prima che si vede è ragazze under 18

let hoveredCountry = null;
let datiPaesi = [];

// posizione e dimensioni dei bottoni filtro
let bottFiltroW = 148;
let bottFiltroH = 32;
let bottFiltroSpazio = 12;

function getPosizioniFiltri() {
  //calcolo la larghezza totale sommando i tre bottoni e lo spazio tra di loro
  let totaleW = opzioni.length * bottFiltroW + (opzioni.length - 1) * bottFiltroSpazio;
  //totaleW - 50 pixel di margine dalla finestra, così i bottoni restano sempre allineati a dx
  let startX = width - totaleW - 50;
  let y = 65;
  return { startX: startX, y: y };
}


async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

   //icone menu
  iconaContinente = await loadImage("assets/icone/continentesingolo.svg");
  iconaInfo = await loadImage("assets/icone/info.svg");
  iconaTeam = await loadImage("assets/icone/team.svg");

  let params = getURLParams();
  if (params.country) {
    selectedCountry = decodeURIComponent(params.country);
  }
  if (params.continente && paesiContinente[params.continente]) {
    continente = decodeURIComponent(params.continente);
  }

  paesi = paesiContinente[continente];
  preparaDatiPaesi();

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaContinente, 'continente.html?continente=' + continente, "Torna al continente");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "Il progetto e i dati");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Il team");
}



// legge i dati dal CSV per la categoria scelta e li ordina dal più alto al più basso
function preparaDatiPaesi() {
  let scelta = opzioni[filtroScelto]; //filtroScelto è un indice con 0, 1 o 2: 0 corrisponde a Girls under 18, 1 a Girls under 15, 2 a Boys under 18
  datiPaesi = [];

  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i]; //paesi contiene solo i paesi del continente selezionato
    let valore = null;

    for (let r = 0; r < myTable.getRowCount(); r++) {
      let areaVal = myTable.getString(r, "area"); //legge la colonna "area" del csv
      if (areaVal !== paese) continue; //se non è un paese che stiamo controllando in questo momento passa avnti

      let sexVal = myTable.getString(r, "sex");
      let indicatorVal = myTable.getString(r, "indicator");
      let measureVal = myTable.getString(r, "measure");
      let disaggregationVal = myTable.getString(r, "disaggregation");
      let valNumero = parseFloat(myTable.getString(r, "value"));

      if (
        sexVal === scelta.sex && //se il genere corrisponde al bottone scelto
        indicatorVal === scelta.indicator && //se l'indicatore corrisponde (under 18 o under 15)
        measureVal === "Percent" && //se il valore è in percentuale
        disaggregationVal === "Total" && //prendiamo il dato totale del paese
        Number.isFinite(valNumero) //il valore convertito deve essere un numero vero e valido
      ) {
        valore = valNumero; //allora salva il numero in valore
        break;
      }
    }

    datiPaesi.push({ //inserisce in datiPaesi u ogetto con due proprietà: nome del paese e percentuale trovata
      paese: paese,
      valore: valore
    });
  }

  // ordina dal più alto al più basso (i paesi senza dati vanno in fondo)
  datiPaesi.sort(function(a, b) { //.sort confronta due paesi alla volta
    let va = (a.valore === null) ? -1 : a.valore; //se un paese non ha dati gli viene assegnato -1, così nel confronto risulta minore
    let vb = (b.valore === null) ? -1 : b.valore;
    return vb - va; //li ordiniamo dal più grande al più piccolo
  });
}


function draw() {
  background("#461E4C");

  // titolo continente in alto a sinistra
  noStroke();
  fill("#FFFCF2");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(56);
  text(continente.toUpperCase(), 45, 55);

  disegnaBottoniFiltro();
  disegnaColonne();
  disegnaBottoneBasso();
}

function disegnaBottoniFiltro() {
  let pos = getPosizioniFiltri();

  for (let i = 0; i < opzioni.length; i++) {
    let x = pos.startX + i * (bottFiltroW + bottFiltroSpazio); //i è l'indice di quel determinato giro del ciclo: nel primo giro sarà 0, quindi x è pos.startX
    //nel secondo giro sarà 1 (e corrisponde al secondo bottone), nel terzo 2 (e corrisponde al terzo bottone)
    let y = pos.y;
    let attivo = (filtroScelto === i); //attivo vale true solo per il bottone il cui indice i coincide con filtroScelto

    if (attivo) { //fill del bottone se attivo
      fill("#FFFCF2");
      noStroke();
    } else { //se non attivo
      fill("#461E4C");
      stroke("#FFFCF2");
      strokeWeight(1.2);
    }
    rect(x, y, bottFiltroW, bottFiltroH, 7);

    noStroke();
    fill(attivo ? "#461E4C" : "#FFFCF2");
    textAlign(CENTER, CENTER);
    textStyle(attivo ? BOLD : NORMAL);
    textSize(12.5);
    text(opzioni[i].label, x + bottFiltroW / 2, y + bottFiltroH / 2);
  }
}

//disegna colonna verticale di pallini
function disegnaColonne() {
  let margineX = 50; //margine a dx e sx
  let bottomY = height - 320; //linea di base dei pallini
  let limiteAltoY = 145; //tetto massimo dei pallini
  let altezzaDisponibile = max(60, bottomY - limiteAltoY); //calcola la massima altezza disponibile per farci stare tutti i pallini quando sono tanti (caso dell'africa)

  let larghezzaUtile = width - margineX * 2; //spazio orizzontale disponibile per disegnare
  let passoX = larghezzaUtile / max(1, datiPaesi.length); //divide larghezzaUtile per il numero di paesi del continente, così tutte le colonne hanno la stessa larghezza 

  let diametro = min(10, passoX * 0.5); //diametro dei pallini: sceglie il valore più piccolo tra 10px e la metà di passoX, così i pallini non si toccano mai in orizzontale
  let passoYBase = diametro * 1.45; //distanza verticale standard tra il centro di un pallino e quello successivo
  let scelta = opzioni[filtroScelto];

  let maxNumPallini = 1;
  let calcoli = [];

  for (let i = 0; i < datiPaesi.length; i++) {
    let item = datiPaesi[i];
    let numPallini = 0;
    if (item.valore !== null && item.valore > 0) { //se item.valore esiste ed è > 0...
      numPallini = max(1, round(item.valore / 2));//...divide il valore per 2, arrotonda e prende almeno 1 pallino -> così anche percentuali basse non spariscono
    }
    calcoli.push(numPallini);
    if (numPallini > maxNumPallini) {
      maxNumPallini = numPallini; //maxNumPallini tiene traccia della colonna più alta del continente
    }
  }

  //calcola quanto sarebbe alta la colonna più lunga
  let altezzaNecessaria = max(0, maxNumPallini - 1) * passoYBase;
  let passoY = (altezzaNecessaria > altezzaDisponibile && maxNumPallini > 1) //l'altezza necessaria supera quella disponibile?
    ? altezzaDisponibile / (maxNumPallini - 1) //se si, comprime passoY
    : passoYBase; //altrimenti, usa passo base

  hoveredCountry = null; //azzera la variabile ad ogni frame

  //calcola le posizioni e controlla su quale paese passa il mouse
  for (let i = 0; i < datiPaesi.length; i++) {
    let item = datiPaesi[i];
    let x = margineX + i * passoX + passoX / 2; //calcola la x centrale della colonna
    let numPallini = calcoli[i];

    let topY = bottomY - max(0, numPallini - 1) * passoY; //topY è la coordinata y del pallino più in alto della colonna
    item.x = x; //salvo tutti i dati sull'oggetto del paese con item.ecc
    item.topY = topY;
    item.bottomY = bottomY;
    item.passoX = passoX;
    item.numPallini = numPallini;

    let sopraColonna = (
      mouseX >= x - passoX / 2 &&
      mouseX <= x + passoX / 2 &&
      mouseY >= topY - diametro &&
      mouseY <= bottomY + 195
    );

    //se il mouse è lì dentro, hoveredCountry diventa item.paese
    if (sopraColonna) {
      hoveredCountry = item.paese;
    }
  }

  // disegna pallini, stanghetta e nomi
  for (let i = 0; i < datiPaesi.length; i++) {
    let item = datiPaesi[i];
    let isHovered = (item.paese === hoveredCountry); //isHovered vale true solo per la colonna su cui si trova il cursore

    for (let p = 0; p < item.numPallini; p++) {
      //Quando p = 0, y = bottomY (il pallino in basso); quando p = 1, y è un passo più su; così via fino all'ultimo pallino
      let y = bottomY - p * passoY;
      noStroke();
      fill(isHovered ? scelta.colore : "#6E5873"); //se isHovered è vero cambia il colore, altrimenti è viola spento
      circle(item.x, y, diametro);
    }

    push();
    translate(item.x, bottomY + 32);
    rotate(-HALF_PI); //ruota gli assi di -90°  --> attenzione: in questo sistema ruotato muoversi verso "destra" (+x) significa salire verso l'alto 
    textAlign(RIGHT, CENTER);
    textSize(10.5);
    textStyle(NORMAL);
    fill(isHovered ? "#FFFCF2" : "#9E87A3"); //se isHovered è vero il testo diventa bianco
    text(item.paese, 0, 0);
    pop();

    if (isHovered && item.valore !== null) {
      noStroke();
      fill("#FFFCF2");
      textAlign(CENTER, BOTTOM);
      textStyle(NORMAL);
      textSize(11);
      text(item.valore + "%", item.x, item.topY - diametro);
    }
  }
}


function disegnaBottoneBasso() {
  let bottW = 195; //largheza
  let bottH = 36; //altezza
  let bottX = width - bottW - 40; //calcola la coordinata x del bordo sinistro partendo dalla larghezza della finestra
  let bottY = height - 52; //calcola la coordinata y del bordo superiore partendo dal fondo della finestra

  noFill();
  stroke("#FFFCF2");
  strokeWeight(1.2);
  rect(bottX, bottY, bottW, bottH, 7);

  noStroke();
  fill("#FFFCF2");
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
  textSize(12.5);
  text("Back to single view", bottX + bottW / 2, bottY + bottH / 2);
}


function mousePressed() {
  let pos = getPosizioniFiltri();

  // click sui bottoni filtro
  for (let i = 0; i < opzioni.length; i++) { //scorre i tre bottoni (i=0 il primo, i=1 il seocondo, i=2 il terzo)
    //calcola la x e la y dell'angolo in alto a sx
    let x = pos.startX + i * (bottFiltroW + bottFiltroSpazio); 
    let y = pos.y;
    if (mouseX >= x && mouseX <= x + bottFiltroW && mouseY >= y && mouseY <= y + bottFiltroH) { //se clicchi su un bottone
      filtroScelto = i; //aggiorna l'indice attivo così il bottone rimane selezionato
      preparaDatiPaesi(); //rilegge i dati e aggiorna la pagina
      return;
    }
  }

  // click su "back to single view"
  let bottW = 195;
  let bottH = 36;
  let bottX = width - bottW - 40;
  let bottY = height - 52;

  if (mouseX >= bottX && mouseX <= bottX + bottW && mouseY >= bottY && mouseY <= bottY + bottH) {
    if (selectedCountry) {
      window.location.href = "paese.html?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);    } else { //&continente serve per non perdere quello selezionato
      window.location.href = "paese.html";
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
