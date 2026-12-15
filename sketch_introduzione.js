//misure di riferimento
const larghezzaRiferimento = 1440;
const altezzaRiferimento = 900;
let scala = 1;

//scroll
let posizione = 0; //posizione attuale
let posizioneVerso = 0; //posizione verso cui stiamo andando, cambia mentre l'utente scrolla
let velocitàAnimazione = 0.12;

//per quanto scroll ogni schermata resta ferma mentre il contenuto si anima (0 = scompare subito)
let pausa = [0, 0, 0, 0, 1, 5, 0];
const ultimaSchermata = pausa.length - 1;
const ultimaPosizione = inizioSchermata(ultimaSchermata);

//colori
let crema = "#FFFCF2";
let lilla = "#C795D6";
let viola = "#461E4C";
let violaPallini = "#5E3A63"; //pallini "vuoti" quando la biglia diventa pallini

//bottone discover more
let discoverX;
let discoverY;
let larghezzaDiscover = 400;
let altezzaDiscover = 150;

//immagini
let imgBarattolo;
let imgTrePallini;

//dati
let tabella;
let datiColombia; //la biglia di esempio è quella che prima si scompone e che poi si scompone in pallini
//paesi delle biglie che cadono nel barattolo. se sono meno delle biglie, la lista si ripete.
let paesiBarattolo = ["Colombia", "Guinea", "Suriname", "Mozambique", "Malawi", "Angola", "Morocco", "Zambia", "South Sudan", "Cabo Verde", "Nepal", "Kiribati", "Marshall Islands"];
let datiPaesi = [];

//variabili scena animata
let numeroBiglie = 13; //quante biglie cadono nel barattolo
let fotogrammi = 360; //quanti istanti della caduta calcolo in anticipo
let fisicaPronta = false; //diventa true quando è stata calcolata la caduta
let datiBiglie; //salvo per ogni istante e ogni biglia x, y e rotazione

//misure della scena che ricalcolo ogni volta che cambia la dimensione della finestra
let barattoloLarghezza;
let barattoloAltezza;
let barattoloSinistra;
let barattoloAlto;
let diametroBiglia;
let bigliaCentroX;
let bigliaCentroY;

//punti che descrivono il bordo interno del vetro del barattolo
const pngBarattoloLarghezza = 853;
const pngBarattoloAltezza = 1110;
const pareteBarattolo = [
  [185, 65], [185, 118], [120, 170], [80, 240], [66, 330], [64, 500], [82, 700], [112, 900], [166, 980], [270, 1012],
  [430, 1020],
  [600, 1012], [692, 980], [742, 900], [772, 700], [796, 500], [806, 330], [790, 240], [740, 170], [668, 118], [668, 65]
];

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);

  imgBarattolo = await loadImage("assets/barattolo.png");
  imgTrePallini = await loadImage("assets/tre_pallini.png");
  tabella = await loadTable("assets/child_marriage.csv", ",", "header");

  //dati delle biglie (la funzione è dentro biglie_overview.js)
  datiColombia = calcolaDatiBigliaPaese(tabella, "Colombia");
  for (let i = 0; i < numeroBiglie; i++) {
    datiPaesi.push(calcolaDatiBigliaPaese(tabella, paesiBarattolo[i % paesiBarattolo.length]));
  }

  calcolaFisica();
}

function draw() {
  background(viola);
  aggiornaScala();

  //posizione del bottone discover more
  larghezzaDiscover = 400 * scala;
  altezzaDiscover = 150 * scala;
  discoverX = width / 2 - larghezzaDiscover / 2;
  discoverY = height / 2 - altezzaDiscover / 2;

  //movimento più fluido dello scroll, avviene perchè pian piano si segue la posizione di posizioneVerso
  posizione = lerp(posizione, posizioneVerso, velocitàAnimazione);
  if (posizione > posizioneVerso - 0.001 && posizione < posizioneVerso + 0.001) {
    posizione = posizioneVerso; //quando è abbastanza vicina si mette esattamente al suo posto
  }

  //disegno tutte le schermate, una sotto l'altra
  for (let i = 0; i <= ultimaSchermata; i++) {
    let y = spostamentoSchermata(i); //dove si trova la schermata: 0 = riempie lo schermo, height = sotto lo schermo, -height = sopra

    //disegno solo le schermate che si vedono almeno in parte
    if (y > -height && y < height) {
      push();
      translate(0, y); //sposto tutto quello che disegno dentro la schermata
      disegnaSchermata(i);
      pop();
    }
  }

  //manina sopra il bottone
  if (sopraBottone()) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

//SCALA E COORDINATE
function aggiornaScala() {
  scala = min(width / larghezzaRiferimento, height / altezzaRiferimento); //quanto la finestra è più grande o più piccola del riferimento (1440 x 900)
}

//da coordinate 1440 x 900 a pixel veri: x e y restano centrate nella finestra
function fx(x) {
  return width / 2 + (x - larghezzaRiferimento / 2) * scala;
}
function fy(y) {
  return (height - altezzaRiferimento * scala) / 2 + y * scala;
}

//SCROLL
//a che punto dello scroll inizia ogni schermata (ogni schermata dura 1 + la sua pausa)
function inizioSchermata(numero) {
  let inizio = 0;
  for (let i = 0; i < numero; i++) {
    inizio = inizio + 1 + pausa[i];
  }
  return inizio;
}

//ogni schermata arriva dal basso, poi resta ferma per la durata della pausa, poi esce verso l'alto
function spostamentoSchermata(numero) {
  let distanza = posizione - inizioSchermata(numero); //quanto siamo andati avanti rispetto all'inizio di questa schermata
  if (distanza < 0) {
    return -distanza * height; //sta arrivando dal basso
  } else if (distanza <= pausa[numero]) {
    return 0; //è ferma e l'animazione va avanti
  } else {
    return -(distanza - pausa[numero]) * height; //sta uscendo verso l'alto
  }
}

//quanto è avanzata l'animazione di una schermata bloccata: 0 = inizio, 1 = fine
function progressoSchermata(numero) {
  if (pausa[numero] === 0) {
    return 0;
  }
  return tra0e1((posizione - inizioSchermata(numero)) / pausa[numero]);
}

//tiene un numero tra 0 e 1: sotto 0 diventa 0, sopra 1 diventa 1
function tra0e1(n) {
  if (n < 0) {
    return 0;
  }
  if (n > 1) {
    return 1;
  }
  return n;
}

//prende un pezzo dell'animazione e lo trasforma in un numero da 0 a 1: prima di "da" vale 0, dopo "a" vale 1
function tratto(avanzamento, da, a) {
  let t = tra0e1((avanzamento - da) / (a - da));
  return t * t * (3 - 2 * t); //inizio e fine più lenti
}

//SCHERMATE
function disegnaSchermata(schermata) {
  noStroke();
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);

  //SCHERMATA 0
  if (schermata === 0) {
    disegnaTesto("Every 3 seconds \n a Child Marriage is celebrated  \n somewhere in the world.", height / 2 - 40 * scala, 80);

    //scritta "scroll to explore" in basso
    disegnaTesto("SCROLL TO EXPLORE", height - 110 * scala, 22 * scala, crema, NORMAL);
    disegnaTesto("↓", height - 75 * scala, 30 * scala);
  }


  //SCHERMATA 1
  else if (schermata === 1) {
    disegnaTesto("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", height / 2 - 40 * scala);
  }

  //SCHERMATA 2
  else if (schermata === 2) {
    disegnaTesto("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", height / 2 - 150 * scala);
    disegnaTesto("And it doesn’t just belong to the past, \n as many often think.", height / 2 + 65 * scala, 60, lilla, BOLD);
  }

  //SCHERMATA 3
  else if (schermata === 3) {
    disegnaTesto("We analyzed the latest data \nfor 149 Countries and Territories.\n Each one is a marble.", height / 2 - 115 * scala);

  //tre cerchi con i colori delle fasce (presi da biglie_overview.js)
    let coloriTre = [coloriBiglie.fascia0_25, coloriBiglie.fascia26_50, coloriBiglie.fascia51_100];
    let diametroTre = height * 0.13; //grandezza dei cerchi
    let passoTre = height * 0.25; //distanza tra i centri
    for (let i = 0; i < 3; i++) {
      fill(coloriTre[i]);
      circle(width / 2 + (i - 1) * passoTre, height * 0.70, diametroTre);
    }
  }

  //SCHERMATA 4: la biglia si scompone (la pagina resta ferma e scendendo escono le parti)
  else if (schermata === 4) {
    disegnaScomposizione(progressoSchermata(4));
  }

  //SCHERMATA 5: le parti si riuniscono, la biglia cade nel barattolo, poi diventa pallini
  else if (schermata === 5) {
    disegnaScena();
  }

  //SCHERMATA 6
  else if (schermata === 6) {
    fill(viola);
    stroke(crema);
    strokeWeight(1.5);
    rect(discoverX, discoverY, larghezzaDiscover, altezzaDiscover, 8);
    noStroke();
    fill(crema);
    textFont("Blinker");
    textSize(40 * scala);
    text("discover more", discoverX + larghezzaDiscover / 2, discoverY + altezzaDiscover / 2);
  }
}

//SCHERMATA 4: SCOMPOSIZIONE
function disegnaScomposizione(avanzamento) {
  //mentre si scende, tutto il contenuto sale (come se la pagina fosse più lunga)
  let salita = avanzamento * 450;

  push();
  translate(0, -salita * scala);

  disegnaTesto("Every drawing on the marble is unique,\n as it represents the statistics \nof the Country or Territory.", fy(335));

  let bigliaY = 580;
  let diametro = 140;
  disegnaBigliaIllustrata(datiColombia, fx(720), fy(bigliaY), diametro * scala);

  //la linea scende dalla biglia
  let linea = tratto(avanzamento, 0.05, 0.4);
  stroke(crema);
  strokeWeight(2 * scala);
  line(fx(720), fy(bigliaY + diametro / 2 + 10), fx(720), fy(lerp(bigliaY + diametro / 2 + 10, 840, linea)));
  noStroke();

  //le quattro parti escono dalla biglia e si mettono in fila
  let uscita = tratto(avanzamento, 0.25, 0.9);
  if (uscita > 0) {
    let parti = [
      { x: 295, testo: "Child marriage rate\nfor girls under 18" },
      { x: 578, testo: "Percentage of girls\nunder 18 married" },
      { x: 862, testo: "Percentage of girls\nunder 15 married" },
      { x: 1145, testo: "Percentage of boys\nunder 18 married" }
    ];

    for (let i = 0; i < parti.length; i++) {
      let x = fx(lerp(720, parti[i].x, uscita));
      let y = fy(lerp(bigliaY, 900, uscita));
      disegnaParte(i, x, y, lerp(diametro, 100, uscita) * scala);

      //le scritte sotto le parti compaiono alla fine
      drawingContext.globalAlpha = tratto(avanzamento, 0.75, 1);
      disegnaEtichetta(parti[i].testo, parti[i].x, 970);
      drawingContext.globalAlpha = 1;
    }
  }
  pop();
}

//disegna una sola parte della biglia: 0 sfondo, 1 ragazze 18, 2 ragazze 15, 3 ragazzi
function disegnaParte(numero, x, y, d) {
  let scalaBiglia = d / (datiColombia.R * 2);

  push();
  translate(x, y);
  if (numero === 0) {
    fill(datiColombia.coloreSfondo);
    circle(0, 0, d);
  } else {
    //contorno leggero per far capire che è la stessa biglia
    noFill();
    stroke(255, 40);
    strokeWeight(1.5 * scala);
    circle(0, 0, d);
    noStroke();
    fill(255); //la maschera ha bisogno di un riempimento, se no non taglia niente
    clip(() => circle(0, 0, d));
    if (numero === 1) disegnaStratoCurva(datiColombia.fascia18, d, scalaBiglia, coloriBiglie.ragazze18, 1);
    if (numero === 2) disegnaStratoCurva(datiColombia.fascia15, d, scalaBiglia, coloriBiglie.ragazze15, 1);
    if (numero === 3) disegnaStratoCurva(datiColombia.fasciaMaschi18, d, scalaBiglia, coloriBiglie.ragazzi, 0.72);
  }
  pop();
}

//SCHERMATA 5: LA SCENA DEL BARATTOLO
function disegnaScena() {
  if (!fisicaPronta) {
    return; //se la fisica non è ancora pronta non disegno niente
  }

  let a = progressoSchermata(5); //0 = inizio dell'animazione, 1 = fine

  //i momenti della scena: ognuno ha un pezzo dell'animazione (da 0 a 1)
  let unione = tratto(a, 0, 0.15); //le parti si riuniscono sopra il barattolo
  let caduta = tra0e1((a - 0.15) / 0.3); //tra 0.15 e 0.45 le biglie cadono
  let viaBarattolo = tratto(a, 0.5, 0.58); //il barattolo svanisce
  let viaBiglie = tratto(a, 0.6, 0.67); //le altre biglie svaniscono
  let zoom = tratto(a, 0.67, 0.78); //la prima biglia va al centro e si ingrandisce
  let pallini = tratto(a, 0.78, 0.88); //la biglia diventa pallini
  let salita = tratto(a, 0.88, 1) * 330; //scendendo ancora, sotto la biglia c'è il testo dei pallini

  //trasformo la caduta in un numero di fotogramma da 0 a fotogrammi-1
  let fotogramma = floor(caduta * (fotogrammi - 1));

  push();
  translate(0, -salita * scala);

  if (unione < 1) {
    disegnaUnioneParti(unione);
  } else {
    //le altre biglie (la 0 è la prima, che disegno dopo)
    drawingContext.globalAlpha = 1 - viaBiglie;
    for (let i = 1; i < numeroBiglie; i++) {
      disegnaBigliaFisica(i, fotogramma);
    }
    drawingContext.globalAlpha = 1;

    //la prima biglia: prima cade, poi va al centro e cresce
    let posto = fotogramma * numeroBiglie * 3;
    let x = lerp(datiBiglie[posto], fx(720), zoom);
    let y = lerp(datiBiglie[posto + 1], fy(500), zoom);
    let rotazione = lerp(datiBiglie[posto + 2], 0, zoom);
    let d = lerp(diametroBiglia, 300 * scala, zoom);

    drawingContext.globalAlpha = 1 - pallini;
    push();
    translate(x, y);
    rotate(rotazione);
    disegnaBigliaIllustrata(datiColombia, 0, 0, d);
    pop();
    drawingContext.globalAlpha = 1;

    if (pallini > 0) {
      disegnaPallini(datiColombia, x, y, d, pallini);
    }
  }

  //il barattolo è sopra le biglie ed è semitrasparente
  drawingContext.globalAlpha = 1 - viaBarattolo;
  imageMode(CORNER);
  image(imgBarattolo, barattoloSinistra, barattoloAlto, barattoloLarghezza, barattoloAltezza);
  drawingContext.globalAlpha = 1;

  //i testi in alto compaiono uno dopo l'altro
  drawingContext.globalAlpha = tratto(a, 0.35, 0.45);
  disegnaTesto("Each jar represents a continent.", fy(95));
  drawingContext.globalAlpha = tratto(a, 0.5, 0.58);
  disegnaTesto("Each marble represents a Country.", fy(175));
  drawingContext.globalAlpha = 1;

  //il testo dei pallini sta sotto la biglia e compare mentre si scende
  drawingContext.globalAlpha = tratto(a, 0.88, 0.95);
  disegnaTesto("Each dot represents a person in a hundred.", fy(760));
  drawingContext.globalAlpha = 1;

  pop();
}

//le quattro parti della biglia si riuniscono sopra il barattolo
function disegnaUnioneParti(avanzamento) {
  let partenzaX = [width * 0.2, width * 0.4, width * 0.6, width * 0.8]; //da dove parte ogni parte

  for (let i = 0; i < 4; i++) {
    let x = lerp(partenzaX[i], bigliaCentroX, avanzamento);
    let d = lerp(diametroBiglia * 1.6, diametroBiglia, avanzamento); //all'inizio sono un po' più grandi
    disegnaParte(i, x, bigliaCentroY, d);
  }
}

//una delle biglie che cadono: legge la sua posizione dal fotogramma
function disegnaBigliaFisica(i, fotogramma) {
  let posto = (fotogramma * numeroBiglie + i) * 3;
  push();
  translate(datiBiglie[posto], datiBiglie[posto + 1]);
  rotate(datiBiglie[posto + 2]);
  disegnaBigliaIllustrata(datiPaesi[i], 0, 0, diametroBiglia);
  pop();
}

//la biglia diventa 100 pallini: quelli colorati sono le ragazze sposate prima dei 18 (e dei 15)
function disegnaPallini(dati, x, y, d, comparsa) {
  let scalaBiglia = d / (dati.R * 2);
  let passo = 18.5 * scalaBiglia; //distanza tra i pallini (la stessa griglia di biglie_overview.js)

  push();
  translate(x, y);
  noStroke();
  drawingContext.globalAlpha = comparsa;
  for (let i = 0; i < dati.pallini.length; i++) {
    let p = dati.pallini[i];
    if (i < round(dati.pct15)) {
      fill(coloriBiglie.ragazze15);
    } else if (i < round(dati.pct18)) {
      fill(coloriBiglie.ragazze18);
    } else {
      fill(violaPallini);
    }
    circle(p.x * scalaBiglia, p.y * scalaBiglia, passo * lerp(0.4, 0.92, comparsa));
  }
  drawingContext.globalAlpha = 1;
  pop();
}

//FISICA (Matter.js)
//calcolo delle misure della scena: dipendono dalla dimensione della finestra
function calcolaMisureScena() {
  aggiornaScala();

  barattoloAltezza = 504 * scala;
  barattoloLarghezza = barattoloAltezza * imgBarattolo.width / imgBarattolo.height;
  barattoloSinistra = fx(720) - barattoloLarghezza / 2;
  barattoloAlto = fy(342);

  diametroBiglia = barattoloAltezza * 0.17; //dimensione delle biglie, in proporzione al barattolo
  bigliaCentroX = fx(720);
  bigliaCentroY = fy(198); //dove si forma la biglia
}

//calcolo della caduta con Matter.js: la faccio girare una volta sola e salvo dove sono le biglie ad ogni istante
function calcolaFisica() {
  calcolaMisureScena();

  //scorciatoie ai pezzi di Matter.js
  const Engine = Matter.Engine;
  const Bodies = Matter.Bodies;
  const Composite = Matter.Composite;

  let motore = Engine.create(); //motore di fisica che ha già la gravità verso il basso
  motore.gravity.y = 1;

  //le pareti del barattolo sono formate da tanti piccoli rettangoli fissi lungo il bordo interno del vetro
  let spessore = 14;
  let pareti = [];
  for (let i = 0; i < pareteBarattolo.length - 1; i++) {
    let x1 = barattoloSinistra + (pareteBarattolo[i][0] / pngBarattoloLarghezza) * barattoloLarghezza;
    let y1 = barattoloAlto + (pareteBarattolo[i][1] / pngBarattoloAltezza) * barattoloAltezza;
    let x2 = barattoloSinistra + (pareteBarattolo[i + 1][0] / pngBarattoloLarghezza) * barattoloLarghezza;
    let y2 = barattoloAlto + (pareteBarattolo[i + 1][1] / pngBarattoloAltezza) * barattoloAltezza;

    let lunghezza = dist(x1, y1, x2, y2);
    let angolo = atan2(y2 - y1, x2 - x1);
    pareti.push(Bodies.rectangle((x1 + x2) / 2, (y1 + y2) / 2, lunghezza + spessore, spessore, { isStatic: true, angle: angolo }));
  }
  Composite.add(motore.world, pareti);

  //le biglie
  let raggio = diametroBiglia / 2;
  let biglie = []; //il corpo di ogni biglia (all'inizio vuoto: le aggiungo al mondo man mano)
  let momentoPartenza = []; //a che istante ogni biglia comincia a cadere

  function nuovaBiglia(x, y) {
    return Bodies.circle(x, y, raggio, {
      restitution: 0.35, //rimbalzo
      friction: 0.08, //attrito
      frictionAir: 0.003,
      density: 0.004
    });
  }

  //la prima biglia (quella formata dalle parti) parte subito, da dove si forma
  biglie[0] = nuovaBiglia(bigliaCentroX, bigliaCentroY);
  momentoPartenza[0] = 0;
  Composite.add(motore.world, biglie[0]);

  //le altre biglie partono dall'alto, una dopo l'altra, sopra l'apertura del barattolo
  let collo1 = barattoloSinistra + (185 / pngBarattoloLarghezza) * barattoloLarghezza + raggio; //bordo sinistro del collo
  let collo2 = barattoloSinistra + (668 / pngBarattoloLarghezza) * barattoloLarghezza - raggio; //bordo destro del collo
  let xPartenza = [];
  for (let i = 1; i < numeroBiglie; i++) {
    momentoPartenza[i] = 25 + (i - 1) * 12;
    let casuale = (i * 0.618034) % 1; //numero tra 0 e 1, sempre uguale ad ogni caricamento
    xPartenza[i] = collo1 + casuale * (collo2 - collo1);
  }

  //faccio girare la fisica e salvo dove sono le biglie ad ogni istante
  datiBiglie = new Float32Array(fotogrammi * numeroBiglie * 3);

  for (let f = 0; f < fotogrammi; f++) {
    //aggiungo al mondo le biglie che iniziano a cadere in questo istante
    for (let i = 1; i < numeroBiglie; i++) {
      if (f === momentoPartenza[i]) {
        biglie[i] = nuovaBiglia(xPartenza[i], -diametroBiglia);
        Matter.Body.setVelocity(biglie[i], { x: 0, y: 4 }); //una piccola spinta verso il basso
        Composite.add(motore.world, biglie[i]);
      }
    }

    Engine.update(motore, 1000 / 60); //faccio avanzare la fisica di un istante

    //salvo la posizione di ogni biglia
    for (let i = 0; i < numeroBiglie; i++) {
      let posto = (f * numeroBiglie + i) * 3;
      if (biglie[i]) {
        datiBiglie[posto] = biglie[i].position.x;
        datiBiglie[posto + 1] = biglie[i].position.y;
        datiBiglie[posto + 2] = biglie[i].angle;
      } else {
        //la biglia non è ancora partita: sta sopra lo schermo
        datiBiglie[posto] = width / 2;
        datiBiglie[posto + 1] = -diametroBiglia * 2;
        datiBiglie[posto + 2] = 0;
      }
    }
  }

  fisicaPronta = true;
}

//TESTI E IMMAGINI
function disegnaTesto(contenuto, y, dimensione = 60, colore = crema, peso = NORMAL) {
  fill(colore);
  textFont("Blinker");
  textStyle(peso);
  textSize(dimensione * scala);
  textAlign(CENTER, CENTER);
  text(contenuto, width / 2, y);
}

//testo piccolo centrato sotto le parti della biglia
function disegnaEtichetta(contenuto, x, y) {
  fill(crema);
  textFont("Blinker");
  textStyle(NORMAL);
  textSize(24 * scala);
  textLeading(28 * scala);
  textAlign(CENTER, TOP);
  text(contenuto, fx(x), fy(y));
}

//disegna tutte le immagini uguali
function disegnaImmagine(img, altezzaPerc, yPerc) {
  if (!img) {
    return; //se l'immagine non è ancora stata caricata, non disegno niente
  }

  let altezzaImmagine = height * altezzaPerc;
  let proporzione = img.width / img.height; // così non si modificano le proporzioni delle immagini
  let larghezzaImmagine = altezzaImmagine * proporzione;

  imageMode(CENTER); //prendo le coordinate dal centro dell'immagine
  image(img, width / 2, height * yPerc, larghezzaImmagine, altezzaImmagine);
  imageMode(CORNER); //rimetto le cordinate a partire dall'angolo
}

//INTERAZIONE
function mouseWheel(event) {
  posizioneVerso = posizioneVerso + event.delta / height; //sposto la posizione in base a quanto ha scrollato l'utente

  //non si può andare sopra la prima schermata
  if (posizioneVerso < 0) {
    posizioneVerso = 0;
  }

  //non si può andare oltre l'ultima schermata
  if (posizioneVerso > ultimaPosizione) {
    posizioneVerso = ultimaPosizione;
  }

  return false; //blocca lo scroll di default del browser
}

//true se il mouse è sopra il bottone discover more (tenendo conto di quanto è spostata la schermata)
function sopraBottone() {
  let spostamentoY = spostamentoSchermata(ultimaSchermata);
  return mouseX > discoverX && mouseX < discoverX + larghezzaDiscover && mouseY > discoverY + spostamentoY && mouseY < discoverY + altezzaDiscover + spostamentoY;
}

function mousePressed() {
  if (sopraBottone()) {
    window.location.href = "homepage.html"; //se il click è nel bottone, allora si passa alla homepage
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  if (imgBarattolo) {
    calcolaFisica(); //se cambia la dimensione della finestra, ricalcolo la caduta delle biglie
  }
}