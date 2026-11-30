let myTable;
let selectedCountry = "";
let continente = "Africa";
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

  let params = getURLParams();
  if (params.country) {
    selectedCountry = decodeURIComponent(params.country);
  }
  if (params.continente && paesiContinente[params.continente]) {
    continente = decodeURIComponent(params.continente);
  }

  paesi = paesiContinente[continente];
  preparaDatiPaesi();
}



// legge i dati dal CSV per la categoria scelta e li ordina dal più alto al più basso
function preparaDatiPaesi() {
  let scelta = opzioni[filtroScelto];
  datiPaesi = [];

  for (let i = 0; i < paesi.length; i++) {
    let paese = paesi[i];
    let valore = null;

    for (let r = 0; r < myTable.getRowCount(); r++) {
      let areaVal = myTable.getString(r, "area");
      if (areaVal !== paese) continue;

      let sexVal = myTable.getString(r, "sex");
      let indicatorVal = myTable.getString(r, "indicator");
      let measureVal = myTable.getString(r, "measure");
      let disaggregationVal = myTable.getString(r, "disaggregation");
      let valNumero = parseFloat(myTable.getString(r, "value"));

      if (
        sexVal === scelta.sex &&
        indicatorVal === scelta.indicator &&
        measureVal === "Percent" &&
        disaggregationVal === "Total" &&
        Number.isFinite(valNumero)
      ) {
        valore = valNumero;
        break;
      }
    }

    datiPaesi.push({
      paese: paese,
      valore: valore
    });
  }

  // ordina dal più alto al più basso (i paesi senza dati vanno in fondo)
  datiPaesi.sort(function(a, b) {
    let va = (a.valore === null) ? -1 : a.valore;
    let vb = (b.valore === null) ? -1 : b.valore;
    return vb - va;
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
    let x = pos.startX + i * (bottFiltroW + bottFiltroSpazio);
    let y = pos.y;
    let attivo = (filtroScelto === i);

    if (attivo) {
      fill("#FFFCF2");
      noStroke();
    } else {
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

function disegnaColonne() {
  let margineX = 50;
  let bottomY = height - 320; // alzato per far stare anche i nomi lunghi sopra il bottone
  let limiteAltoY = 145;
  let altezzaDisponibile = max(60, bottomY - limiteAltoY);

  let larghezzaUtile = width - margineX * 2;
  let passoX = larghezzaUtile / max(1, datiPaesi.length);

  let diametro = min(10, passoX * 0.5);
  let passoYBase = diametro * 1.45;
  let scelta = opzioni[filtroScelto];

  let maxNumPallini = 1;
  let calcoli = [];

  for (let i = 0; i < datiPaesi.length; i++) {
    let item = datiPaesi[i];
    let numPallini = 0;
    if (item.valore !== null && item.valore > 0) {
      numPallini = max(1, round(item.valore / 2));
    }
    calcoli.push(numPallini);
    if (numPallini > maxNumPallini) {
      maxNumPallini = numPallini;
    }
  }

  let altezzaNecessaria = max(0, maxNumPallini - 1) * passoYBase;
  let passoY = (altezzaNecessaria > altezzaDisponibile && maxNumPallini > 1)
    ? altezzaDisponibile / (maxNumPallini - 1)
    : passoYBase;

  hoveredCountry = null;

  // primo giro: calcola le posizioni e controlla su quale paese passa il mouse
  for (let i = 0; i < datiPaesi.length; i++) {
    let item = datiPaesi[i];
    let x = margineX + i * passoX + passoX / 2;
    let numPallini = calcoli[i];

    let topY = bottomY - max(0, numPallini - 1) * passoY;
    item.x = x;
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

    if (sopraColonna) {
      hoveredCountry = item.paese;
    }
  }

  // secondo giro: disegna pallini, stanghetta e nomi (solo il paese in hover si accende)
  for (let i = 0; i < datiPaesi.length; i++) {
    let item = datiPaesi[i];
    let isHovered = (item.paese === hoveredCountry);

    for (let p = 0; p < item.numPallini; p++) {
      let y = bottomY - p * passoY;
      noStroke();
      fill(isHovered ? scelta.colore : "#6E5873");
      circle(item.x, y, diametro);
    }

    if (isHovered) {
      stroke("#FFFCF2");
      strokeWeight(2);
      line(item.x, bottomY + 10, item.x, bottomY + 26);
      noStroke();
    }

    push();
    translate(item.x, bottomY + 32);
    rotate(-HALF_PI);
    textAlign(RIGHT, CENTER);
    textSize(10.5);
    textStyle(isHovered ? BOLD : NORMAL);
    fill(isHovered ? "#FFFCF2" : "#9E87A3");
    text(item.paese, 0, 0);
    pop();

    if (isHovered && item.valore !== null) {
      noStroke();
      fill("#FFFCF2");
      textAlign(CENTER, BOTTOM);
      textStyle(BOLD);
      textSize(11);
      text(item.valore + "%", item.x, item.topY - diametro);
    }
  }
}

function disegnaBottoneBasso() {
  let bottW = 195;
  let bottH = 36;
  let bottX = width - bottW - 40;
  let bottY = height - 52;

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

  // click sui tre bottoni filtro in alto a destra
  for (let i = 0; i < opzioni.length; i++) {
    let x = pos.startX + i * (bottFiltroW + bottFiltroSpazio);
    let y = pos.y;
    if (mouseX >= x && mouseX <= x + bottFiltroW && mouseY >= y && mouseY <= y + bottFiltroH) {
      filtroScelto = i;
      preparaDatiPaesi();
      return;
    }
  }

  // click su "Back to single view" in basso a destra
  let bottW = 195;
  let bottH = 36;
  let bottX = width - btnW - 40;
  let bottY = height - 52;

  if (mouseX >= btnX && mouseX <= bottX + bottW && mouseY >= bottY && mouseY <= bottY + bottH) {
    if (selectedCountry) {
      window.location.href = "paese.html?country=" + encodeURIComponent(selectedCountry);
    } else {
      window.location.href = "paese.html";
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
