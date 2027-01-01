let iconaInfo, iconaTeam; //icone menu

let myTable;
let selectedCountry = "";
let valorePercentualeSotto18 = null; //partono da null e non da 0 perchè indica l'assenza di valori
let valorePercentualeSotto15 = null;
let valorePercentualeMaschi = null; 

let vista = "girls"; //decide quale vista è attiva all'inizio
let vistaUnder = "sotto18"; //per modificare la pagina dopo il click sullo slider

let continente = "Africa";

//toggle per cambiare visualizzazione della biglia
let vistaBiglia = "pallini"; //astratta è invece uguale al barattolo
let larghezzaToggle = 236; 
let altezzaToggle = 74;
let datiBiglia; //per disegnare la biglia astratta
let iconaBiglia, iconaGrafico; //icone toggle
let coloreIconaSpenta = "#8E7297";

//colori della pagina
let coloreSfondo = "#461E4C";
let coloreTesto = "#FFFCF2";
let colorePallinoVuoto = [255, 252, 242, 25]; //pallini non colorati
let coloreBottoni = "#7A4E2D"; //marrone targhette 

let descrizioneGirls = "Here 100% represents a sample of girls. The highlighted part shows the percentage of girls who were married before the age of 18.";
let descrizioneBoys = "Here 100% represents a sample of boys. The highlighted part shows the percentage of boys who were married before the age of 18.";

let chiarimentoGirls = "This view is approximate. Between 5% and 9% the band always covers about 11% of the marble; from 10% upwards it can look up to 3 points larger than the real value. For exact values, switch to the dot view.";
let chiarimentoBoys = "This view is approximate. Each dot is one boy in a hundred, but the marble shows at most 11 dots. For exact values, switch to the dot view.";

let legenda18 = "girls married before 18";
let legenda15 = "girls married before 15";

//posizioni 
let margineSinistro = 80;
let switchX = 218; //interruttore girls/boys
let switchY = 500;
let switchW = 217;
let switchH = 68;

//targhette education, residence e wealth 
let bottoniFiltri = [
  { testo: "Education", pagina: "education.html", y: 680 },
  { testo: "Residence", pagina: "residence.html", y: 750 },
  { testo: "Wealth", pagina: "wealth.html", y: 820 }
];
let bottoneW = 210;
let bottoneH = 42;

//ripiano
let yRipiano; //altezza del ripiano
let coloreMobile = "#4E3118"; //fronte mobile 
let colorePiano = "#9C7335"; //piano dove appoggia barattolo
let coloreBordoPiano = "#C9B79C"; //linea tra piano appogggio e fronte 
let spessoreRipiano = 24; //spessore del piano appoggio
let altezzaMobile = 160; //altezza del frontale sotto il ripiano


//paesi per barra di ricerca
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

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");

  myTable = await loadTable("assets/child_marriage.csv", ",", "header");

   //icone menu
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");

  // legge il parametro passato nell’URL --> tipo ?country=Afghanistan
  let params = getURLParams();
  if (params.country) { // va a prendere il valore che si trova dentro la chiave country dell'URL
    selectedCountry = decodeURIComponent(params.country); // ripulisce il nome del country da simboli strani, accenti ecc
  }
  if (params.continente) {
  continente = decodeURIComponent(params.continente);
}

  percentualePaese();

  datiBiglia = calcolaDatiBigliaPaese(myTable, selectedCountry); //stessa funzione delle biglie dei barattoli che calcola com'è fatta la biglia
  iconaBiglia = await loadImage("assets/icone/biglia_astratta.svg");
  iconaGrafico = await loadImage("assets/icone/grafico.svg");

  //bottoni menu: a destra sempre le pagine fisse (info e team, tranne quella in cui si è),
  //a sinistra il bottone per tornare indietro di una pagina (home, oppure continente)
  //le x a destra partono dal bordo della finestra e ogni bottone si sposta di un lato più mezzo margine
  creaBottone(margine, margine, iconaFreccia, 'continente.html?continente=' + continente, "Go back");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "The project and our purpose");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Our team");

  //barra di ricerca
  let xRicerca = margine * 2 + diametroBottone;
  let larghezzaRicerca = width - xRicerca - (diametroBottone * 2 + margine * 3/2) - margine;
  ricercaPaesi(xRicerca, margine, larghezzaRicerca, paesiContinente);

}


function percentualePaese() {
  // ciclo for che scorre tutte le righe della tabella CSV
  for (let numRiga = 0; numRiga < myTable.getRowCount(); numRiga++) {
    let areaVal = myTable.getString(numRiga, "area");
    let sexVal = myTable.getString(numRiga, "sex");
    let indicatorVal = myTable.getString(numRiga, "indicator");
    let measureVal = myTable.getString(numRiga, "measure");
    let disaggregationVal = myTable.getString(numRiga, "disaggregation");

    if (areaVal && indicatorVal && measureVal) {  // controlla che tutti questi valori ci siano nel dataset
      let area = areaVal;

      // controlla che tutti i parametri ci siano contemporaneamente
      if (area === selectedCountry && 
          measureVal === "Percent" &&  // quando la misura è in percentuale e NON in numero assoluto
          disaggregationVal === "Total") { // quindi quando voglio considerare il totale, NON le sottocategorie tipo rural o richest
        
        let valStringa = myTable.getString(numRiga, "value"); // estrae il valore della colonna sotto forma di stringa di testo
        let valNumero = parseFloat(valStringa); // parseFloat converte una stringa in numero decimale
        
        if (Number.isFinite(valNumero)) { // controlla che il valore sia un numero finito, escludendo NaN, null e vuoti
          if (sexVal === "Women" && indicatorVal === "Married by 18") {
            valorePercentualeSotto18 = valNumero; // salva il numero relativo alle femmine sotto i 18 anni
          }
          if (sexVal === "Women" && indicatorVal === "Married by 15") {
            valorePercentualeSotto15 = valNumero; // salva il dato relativo alle femmine sotto i 15 anni
          }
          if (sexVal === "Men" && indicatorVal === "Married by 18") {
            valorePercentualeMaschi = valNumero; // salva il numero relativo ai maschi
          }
        }
      }
    }
  }
}


function draw() {
  background("#461E4C");

  let scala = min(width / 1920, height / 1080); //scalare gli elementi in base alla grandezza del monitor

   // sceglie i valori attivi in base allo slider maschi femmine
  let isBoys = (vista === "boys"); //vale true se sei su "boys", false se sei su "girls"

  //chiede "è attivo isBoys? cioè sei su Boys?" --> se si, usa valorePercentualeMaschi, se no (:) usa valorePercentualeSotto18 delle ragazze
  let pct18Attuale = isBoys ? valorePercentualeMaschi : valorePercentualeSotto18;

  //chiede "èattivo isBoys?" --> se sì (?) usa 0 perché per i maschi non ci sono dati sotto i 15 anni, se no usa valorePercentualeSotto15 delle femmine
  let pct15Attuale = isBoys ? 0 : valorePercentualeSotto15;


  spessoreRipiano = 24 * scala;
  altezzaMobile = 160 * scala;
  yRipiano = height - altezzaMobile - spessoreRipiano;
  disegnaRipiano();


  // titolo con il nome del paese 
  let nomePaese = "";
  
  if (selectedCountry) {
    nomePaese = selectedCountry; // se c'è il paese scrive il nome
    } else {
    nomePaese = "PAESE NON SPECIFICATO"; // se non c'è scrive questo
  }


  fill("#FFFCF2");
  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  textSize(100 * scala);
  textAlign(LEFT, BASELINE);
  text(nomePaese, 76 * scala, 239 * scala);
  textFont("Blinker");
  textStyle(NORMAL);

  //testo percentuale sotto i 18 (femmine o maschi in base alla vista)
  let testoValoreSotto18 = "";

  if (pct18Attuale === null) { //se non ci sono valori mostra no data
    testoValoreSotto18 = "No data";
  } else { //se c'è un numero compreso lo 0 lo mostra
    testoValoreSotto18 = pct18Attuale + "%";
  }


  //sottotitolo che varia
  let descrizione = isBoys ? descrizioneBoys : descrizioneGirls;
  let numeroGrande = testoValoreSotto18;
  let coloreNumero = isBoys ? coloriBiglie.ragazzi : coloriBiglie.ragazze18;
  let frase;
  if (pct18Attuale === null) { //sempre se non ci sono dati
    frase = isBoys ? "There is no data on child marriage for boys in this country." : "There is no data on child marriage for girls in this country.";
  } else if (isBoys) { //ragazzi con dati disponibili
    frase = pct18Attuale + "% of boys married before 18. Data on marriage before 15 is not available for boys";
  } else if (pct15Attuale === null) { //c'è il dato delle ragazze sotto i 18 ma non sotto i 15
  frase = pct18Attuale + "% of girls married before 18. Data on marriage before 15 is not available";
  } else { //ragazze con tutti dati disponibili
    frase = pct18Attuale + "% of girls married before 18, including " + pct15Attuale + "% who married before 15";
  }
    
  textSize(19 * scala);
  textLeading(24 * scala);
  fill(coloreTesto);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  text(descrizione, margineSinistro * scala, 265 * scala, 480 * scala);

  let centroDestraX = width * 0.81; //centro della colonna di destra (numero, frase e legenda)

  textFont("Blinker");
  textStyle(BOLD);
  fill(coloreNumero);
  textSize(pct18Attuale === null ? 100 * scala : 160 * scala); //siccome No data è più lungo cambia dimensione
  textAlign(CENTER, BASELINE);
  text(numeroGrande, centroDestraX, height * 0.49);

  textFont("Blinker");
  textStyle(NORMAL);
  fill(coloreTesto);
  textSize(19 * scala);
  textLeading(24 * scala);
  textAlign(CENTER, TOP);
  let larghezzaFrase = 320 * scala;
  text(frase, centroDestraX - larghezzaFrase / 2, height * 0.515, larghezzaFrase);

  //legenda
  if (!isBoys && pct18Attuale !== null) {
    let diametroLegenda = 20 * scala;
    let spazioTesto = 12 * scala; //spazio tra  pallino e scritta
    let distanzaRighe = 30 * scala; 
    textSize(16 * scala);
    textAlign(LEFT, CENTER);

    //larghezza legenda per centrarla 
    let larghezzaVoce = diametroLegenda + spazioTesto + textWidth(legenda18);
    let legendaX = centroDestraX - larghezzaVoce / 2 + diametroLegenda / 2; //centro del pallino
    let xTesto = legendaX + diametroLegenda / 2 + spazioTesto; //inizio della scritta

    let yPrima = height * 0.623; //y della prima voce
    let ySeconda = yPrima + distanzaRighe; //la seconda sta subito sotto

    fill(coloriBiglie.ragazze18);
    circle(legendaX, yPrima, diametroLegenda);
    fill(coloreTesto);
    text(legenda18, xTesto, yPrima);

    fill(coloriBiglie.ragazze15);
    circle(legendaX, ySeconda, diametroLegenda);
    fill(coloreTesto);
    text(legenda15, xTesto, ySeconda);
  }

  //chiarimento precisione biglia astratta
  if (vistaBiglia === "astratta") {
    let nota = isBoys ? chiarimentoBoys : chiarimentoGirls;
    noStroke();
    fill(255, 252, 242, 170);
    textFont("Blinker");
    textStyle(NORMAL);
    textSize(15 * scala);
    textLeading(20 * scala);
    textAlign(CENTER, TOP);
    text(nota, centroDestraX - larghezzaFrase / 2, height * 0.72, larghezzaFrase);
  }

  //pallini
  let diametroBiglia = 670 * scala;
  let centerX = width / 2;
  let centerY = yRipiano + 10 * scala - diametroBiglia / 2; //appoggia sul ripiano

  if (vistaBiglia === "astratta") { //disegna la biglia astratta, se no quella a pallini
    bigliaAstratta(centerX, centerY, 670 * scala, isBoys);
  } else {

  //bordo pieno con il colore della fascia del paese
  stroke(coloreSfondoDaPercentuale(valorePercentualeSotto18));
  strokeWeight(5 * scala);

  //sfondo dello stesso colore ma più trasparente per non sovrastare i pallini
  let sfondoTrasparente = color(coloreSfondoDaPercentuale(valorePercentualeSotto18));
  sfondoTrasparente.setAlpha(140);
  fill(sfondoTrasparente);
  circle(centerX, centerY, 670 * scala);

  noStroke();

  let diametroPallino = 50 * scala;
  let spacing = 54 * scala; //spazio tra le colonne di pallini

  let raggioCerchio = 292 * scala; //larghezza cerchio fatto dai pallini
  let tuttiICerchi = [];

  let colonne = 11; //colonne di pallini che formano il cerchio
  let startX = centerX - (colonne * spacing) / 2;
  let startY = centerY - (colonne * spacing) / 2;

  for (let riga = 0; riga < colonne; riga++) { //faccio un for dentro un for = cicli annidati -> serve perchè mi devo muovere contemporaneamente sulle due dimensioni riga-colonna
    //ogni volta che il ciclo della riga compie un passo (quindi scende di una riga), il ciclo della colonna scorre tutte le colonne di quella riga, da sinistra a destra, fino alla fine
    for (let col = 0; col < colonne; col++) {
      let x = startX + col * spacing + spacing / 2;
      let y = startY + riga * spacing + spacing / 2;
      //parto da startX, che è il bordo più a sinistra che c'è, da qui aggiungo il numero della colonna per la spaziatura (32) 
      // poi aggiungo anche la spaziatura/2 in modo che il pallino sia centrato nel suo quadratino della griglia invisibile

      let distanzaDalCentro = dist(centerX, centerY, x, y); //distanza dal centro del singolo pallino
      if (distanzaDalCentro < raggioCerchio) {
        tuttiICerchi.push({ x: x, y: y }); //.push mette dentro l'array (prima vuoto) ciò che c'è dentro alla parentesi. come x mette la x del pallino appena trovata, come y la y
      }
    }
  }


  //creazione del cerchio di pallini
  tuttiICerchi.sort(function(a, b) { //.sort ordina gli elementi della lista, prendendone due alla volta, cioè a e b
    return dist(centerX, centerY, a.x, a.y) - dist(centerX, centerY, b.x, b.y); //restituisce un NUMERO, che è la differenza tra la distanza delle coordinate del centro e le coordinate di a MENO la distanza tra le coordinate del centro e le coordinate di b
    //.sort guarda il segno di return e mette in ordine i pallini nell'array in base alla vicinanza al centro
  });

  let pallini100 = tuttiICerchi.slice(0, 100); //.slice(0, 100) prende la lista e taglia via tutto ciò che viene dopo il centesimo elemento
  // cosi la variabile pallini100 ha i 100 pallini più vicini al centro geometrico del cerchio, scartando i pallini in eccesso (perchè in tutto sarebbero 121, 11*11) --> così la figura è un cerchio e non un quadrato !

//curva 
  //variabile per decidere quanti pallini colorare su un totale di 100 pallini
  let palliniColoratiSotto18 = round(pct18Attuale); //round arrotornda il numero all'intero più vicino (per poi colorare quel nuemro di pallini su 100)
  let palliniColoratiSotto15 = round(pct15Attuale); //quanti di quei pallini sono anche sotto i 15 anni

  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i]; // scegliamo un solo pallino tra i 100 usando l'indice i

    // creiamo l'onda centrale basata sul seno della coordinata x
    let normalX = map(p.x, centerX - raggioCerchio, centerX + raggioCerchio, -PI, PI); //map converte la coordinata x del singolo pallino(p) in un valore compreso tra meno pigreco e pigreco
    // serve mettere anche centerX-raggioCerchio, ... perche voglio che i pallini colorati a curva stiano compresi tra i deu bordi più estremi a destra e sinistra del cerchio  
    let curvaY = centerY + sin(normalX) * 60 * scala; // 60*scala dà l'altezza della curva
 
    p.distCurva = abs(p.y - curvaY); //distCurva è una proprietà relativa a ogni palllino
    //con abs ricaviamo il valore assoluto della distanza tra la y del pallino e la y della curva (che ancora non è fatta di pallini colorati)
    //serve il valore assoluto perchè il risultato della sottrazione potrebbe anche essere negativo, in quel caso sort (che è dopo) oridnerebbe i pallini in modo sballato 
  }

  // ordiniamo i pallini in base alla vicinanza a questa curva fluida (che ancora è trastarente! stiamo decidendo i pallini che POI verranno colorati )
  pallini100.sort((a, b) => a.distCurva - b.distCurva); //stessa cosa dell'ordine dei pallini ma non si tratta di vicinanza al centro ma alla curva

  for (let i = 0; i < pallini100.length; i++) {
    pallini100[i].isSotto18 = (i < palliniColoratiSotto18); // la proprietà isFemmina potrà valere solo true o false
    //(i < palliniColorati) è una condizione di confronto booleana: i è l'indice di ciasscun pallino (da 0 a 99), palliniColorati è il numero totale di pallini che dobbiamo colorare (tipo se in Angola la percentuale delle ragazze è 23%, palliniColorati sarà 23).
    //se il valore è maggiore, allora la condizione è falsa  e i pallini non si coloreranno

    //visto che l'array è già ordinato dal più vicino alla curva al più lontano, i primi pallini sono automaticamente anche i più vicini per le sotto i 15 anni
    pallini100[i].isSotto15 = (i < palliniColoratiSotto15); 
  }
  
  //disegno pallini
  for (let i = 0; i < pallini100.length; i++) {
    let p = pallini100[i];

    // se siamo sui maschi i pallini colorati sono rosso scuro, se no rosa (sotto 18) e lilla (sotto 15)
    if (isBoys && p.isSotto18) {
      fill(coloriBiglie.ragazzi);
      noStroke();
    } else if (p.isSotto15) {
      fill(coloriBiglie.ragazze15);
      noStroke();
    } else if (p.isSotto18) {
      fill(coloriBiglie.ragazze18);
      noStroke();
    } else {
      fill(colorePallinoVuoto);
      noStroke();
    }

    //disegno del pallino in generale, il fill è scritto sopra
    strokeWeight(1.5);
    circle(p.x, p.y, diametroPallino);
  }
}

    interruttoreSwitch(scala);
    toggleBiglia(scala);


  //le targhette si vedono solo sulle ragazze
  if (vista === "girls") {
    disegnoTarghetta(scala);
  } else {
    cursor(ARROW); //così la manina non resta attiva se passi a boys mentre sei sopra un bottone
  }

}

//biglia astratta con solo la decorazione della categoria attiva
function bigliaAstratta(cx, cy, diametro, isBoys) {

  let scalaBiglia = diametro / (datiBiglia.R * 2); //ingrandisce la biglia creata in biglie overview

  push();
  translate(cx, cy);
  noStroke();
  fill(coloreSfondoDaPercentuale(valorePercentualeSotto18)); //colore di sfondo della fascia del paese
  clip(() => circle(0, 0, diametro)); //clip mask per quello che sborda
  circle(0, 0, diametro);

  if (isBoys) { //per i ragazzi mostra solo la decorazione rossa
    disegnaStratoCurva(datiBiglia.fasciaMaschi18, diametro, scalaBiglia, coloriBiglie.ragazzi, 0.72);
  } else { //disegna le decorazioni delle ragazze
    disegnaStratoCurva(datiBiglia.fascia18, diametro, scalaBiglia, coloriBiglie.ragazze18, 1);
    disegnaStratoCurva(datiBiglia.fascia15, diametro, scalaBiglia, coloriBiglie.ragazze15, 1);
  }

  pop();

}

function toggleBiglia(scala) {

  push();
  
  let w = larghezzaToggle * scala;
  let h = altezzaToggle * scala;
  let x = width / 2 - w / 2; //centrato in larghezza
  let y = yRipiano + spessoreRipiano + (altezzaMobile - h) / 2; //centrato in altezza

  let diametroCerchio = h - 8 * scala; 
  let cy = y + h / 2; //altezza dei due cerchi che evidenziano i bottoni
  let cxSinistro = x + h / 2; //centro cerchio a sinistra
  let cxDestro = x + w - h / 2; //centro cerchio a destra
  let visioneAstratta = (vistaBiglia === "astratta"); //true se è selezionata la visione astratta

  //pillola
  fill(coloreSfondo);
  stroke(coloreTesto);
  strokeWeight(1.5);
  rect(x, y, w, h, h / 2);

  //cerchio sinistro lo sfondo diventa chiaro se è attivo
  fill(visioneAstratta ? coloreTesto : coloreSfondo);
  circle(cxSinistro, cy, diametroCerchio);

  //stessa cosa ma per il destro
  fill(!visioneAstratta ? coloreTesto : coloreSfondo);
  circle(cxDestro, cy, diametroCerchio);

  //icone diventano viola quando sono attive
  let latoIcona = diametroCerchio * 0.6;
  imageMode(CENTER);

  tint(visioneAstratta ? coloreSfondo : coloreIconaSpenta);
  image(iconaBiglia, cxSinistro, cy, latoIcona, latoIcona);

  tint(!visioneAstratta ? coloreSfondo : coloreIconaSpenta);
  image(iconaGrafico, cxDestro, cy, latoIcona, latoIcona);

  pop();

}



function interruttoreSwitch (scala){
  let cursoreX;
  push();
//disegno l'interruttore per cambiare da ragazze a ragazzi
  let x = switchX * scala;
  let y = switchY * scala;
  let w = switchW * scala;
  let h = switchH * scala;

  noStroke();
  textFont("Blinker");
  textStyle(BOLD);
  fill(coloreTesto);
  textSize(27 * scala);

  //testo di sinistra
  textAlign(LEFT, BASELINE);
  text("Girls", x, y - 18 * scala);

  //testo di destra
  textAlign(RIGHT, BASELINE);
  text("Boys", x + w, y - 18 * scala);

  //bottone switch disegno
  noStroke();
  fill(vista === "girls" ? coloriBiglie.ragazze18 : coloriBiglie.ragazzi);
  rect(x, y, w, h, h / 2);

  //pallino bianco
  let diametroCursore = h - 6 * scala; //ppallino poco più piccolo per lasciare un poccolo bordo visibile
  if(vista === "girls"){
    cursoreX = x + h / 2;
  }else {
    cursoreX = x + w - h / 2;
  }

  fill(coloreTesto);
  circle(cursoreX, y + h / 2, diametroCursore);
  pop();
  
}


function disegnoTarghetta(scala){
  push();
  let sopraBottone = false; //diventa vero se il mouse è sopra uno dei tre bottoni

  //targhette allineate all'interruttore
  for (let i = 0; i < bottoniFiltri.length; i++) {
    let b = bottoniFiltri[i];
    let x = switchX * scala;
    let y = b.y * scala;
    let w = bottoneW * scala;
    let h = bottoneH * scala;

    targhetta(x, y, scala);

    //hover che schiarisce il bottone su cui si è sopra
    if (mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h) {
      sopraBottone = true;
      noStroke();
      fill(255, 252, 242, 35);
      rect(x, y, w, h, h / 2);
    }

    //testi delle targhette
    noStroke();
    fill(coloreTesto);
    textFont("Blinker");
    textStyle(NORMAL);
    textSize(22 * scala);
    textAlign(CENTER, CENTER);
    text(b.testo, x + w / 2, y + h / 2);
  }

  pop();
}
function targhetta (x, y, scala){
  //disegno rettangoli sotto targhette
  let wTarghetta = bottoneW * scala;
  let hTarghetta = bottoneH * scala;

  fill(coloreBottoni);
  stroke(coloreTesto);
  strokeWeight(2 * scala);
  rect(x, y, wTarghetta, hTarghetta, hTarghetta / 2);

}

//disegno ripiano
function disegnaRipiano() {
  //frontale ripiano
  noStroke();
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile); //inizia sotto piano d'appoggio

  //piano appoggio
  fill(colorePiano);
  rect(0, yRipiano, width, spessoreRipiano);

  //linea tra piano e fronte 
  fill(coloreBordoPiano);
  rect(0, yRipiano + spessoreRipiano - 6, width, 6);
}

//gestisce il click
function mousePressed(){

  if (mouseSuRicerca) return;

  let scala = min(width/1920, height/1080);

  xPressione = mouseX;
  yPressione = mouseY;

  //bottoni che si vedono solo nelle ragazze (education, residence, wealth)
  if (vista === "girls") {
    for (let i = 0; i < bottoniFiltri.length; i++) {
      let b = bottoniFiltri[i];
      let x1 = switchX * scala; //bordo sinistro targhetta
      let x2 = x1 + bottoneW * scala; //bordo destro
      let y1 = b.y * scala; //bordo superiore
      let y2 = y1 + bottoneH * scala; //bordo inferiore

      //collegamenti targhette - pagine
      //?country per trovare la pagina scelta e &continent per tornare al continente su cui si era già
      if (mouseX >= x1 && mouseX <= x2 && mouseY >= y1 && mouseY <= y2) {
        window.location.href = b.pagina + "?country=" + encodeURIComponent(selectedCountry) + "&continente=" + encodeURIComponent(continente);
      }
    }
  }
}

//interruttore visione girls/boys
function mouseReleased(){

  if (mouseSuRicerca) return;
 
  let scala = min(width/1920, height/1080);

  let x = switchX * scala;
  let y = switchY * scala;
  let w = switchW * scala;
  let h = switchH * scala;

  //toggle visualizzazione biglia
  let scalaLarghezzaToggle = larghezzaToggle * scala;
  let scalaAltezzaToggle = altezzaToggle * scala;
  let xToggle = width / 2 - scalaLarghezzaToggle / 2;
  let yToggle = yRipiano + spessoreRipiano + (altezzaMobile - scalaAltezzaToggle) / 2;

  if (mouseX >= xToggle && mouseX <= xToggle + scalaLarghezzaToggle && mouseY >= yToggle && mouseY <= yToggle + scalaAltezzaToggle) {
    if (mouseX < xToggle + scalaLarghezzaToggle / 2) {
      vistaBiglia = "astratta";
    } else {
      vistaBiglia = "pallini"
    }
  }
  

  //se sinistra allora vista girls, se destra allora vista boys 
  if (mouseX >= x && mouseX <= x + w && mouseY >= y - 50 * scala && mouseY <= y + h) {
    if (mouseX < x + w / 2) {
      vista = "girls";
    } else {
      vista = "boys";
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}