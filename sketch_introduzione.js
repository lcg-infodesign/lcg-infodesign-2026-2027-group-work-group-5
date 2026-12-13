let posizione = 0; //posizione attuale
let posizioneVerso = 0; //posizione verso cui stiamo andando, cambia mentre l'utente scrolla
const ultimaSchermata = 10;
const numeroScena = 6;
const scrollScena = 3;
const ultimaPosizione = ultimaSchermata + scrollScena;

// let sensibilità = 0.002; //quanto si muove la pagina per ogni unità di scroll
let velocitàAnimazione = 0.12; 
// let distanzaMovimento = 0.5; //determina di quanto scorre il contenuto durante il passaggio
// let attesaAssestamento = 200; //la pagina si assesta su una schermata quando sopo un tot di tempo non ci sono scroll

//variabili per scroll
let ultimoScroll = 0; //segna quando è avvenuto l'ultimo cambio di schermata fatto con lo scroll
let direzioneScroll = 0; //pausa tra un cambio e l'altro
let staScrollando = false;

//variabili per le coordinate del bottone discover more 
let discoverX;
let discoverY;
let larghezzaDiscover = 400;
let altezzaDiscover = 150;

//creo le variabili per inserire i png
let imgBarattolo;
let imgParteCerchio;
let imgParteOnda;
let imgParteLinea;
let imgBigliaPallini1;
let imgBigliaPallini2;
let imgBigliaSingolaGrande;
let imgBigliaSingola;
let imgComposizioneBiglie;
let imgTrePallini;

//variabili scena animata
let frazioneUnione = 0.35; //quanta parte dello scroll della scena serve per unire le tre parti
let numeroBiglie = 13; //quante biglie cadono nel barattolo;
let fotogrammi = 360; //quanti istanti della caduta calcolo in anticipo
let fisicaPronta = false; //diventa true quando è stata calcolata la caduta
let datiBiglie; //salvo per ogni istante e ogni biglia x, y, e rotazione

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

  //inserisco le immagini
  imgBarattolo = await loadImage("assets/barattolo.png");
  imgParteCerchio = await loadImage("assets/parte_cerchio.png");
  imgParteOnda = await loadImage("assets/parte_onda.png");
  imgParteLinea = await loadImage("assets/parte_linea.png");
  imgBigliaPallini1 = await loadImage("assets/biglia_pallini_1.png");
  imgBigliaPallini2 = await loadImage("assets/biglia_pallini_2.png");
  imgBigliaSingolaGrande = await loadImage("assets/biglia_singola_grande.png");
  imgBigliaSingola = await loadImage("assets/biglia_singola.png");
  imgComposizioneBiglie = await loadImage("assets/composizione_biglie.png");
  imgTrePallini = await loadImage ("assets/tre_pallini.png");

  calcolaFisica();
}

function draw() {
  background("#461E4C");

  //posizione del bottone discover more
  discoverX = width / 2 - larghezzaDiscover / 2;
  discoverY = height / 2 - altezzaDiscover/2;

  //movimento più fluido dello scroll, avviene perchè pian piano si segue la posizione di posizioneVerso
  posizione = lerp(posizione, posizioneVerso, velocitàAnimazione);
  if (posizione > posizioneVerso - 0.001 && posizione < posizioneVerso + 0.001){
    posizione = posizioneVerso; //quando è abbastanza vicina si mette esattamente al suo posto
  }

  for(let i = 0; i<= ultimaSchermata; i++){
    let y; //dove si trova la schermatica: se è 0 allora riempie tutto lo schermo la schermata, se è height allora è sotto lo schermo, se è - height allora è sopra lo schermo
    if(i === numeroScena){
      y = spostamentoScena();
    } else {
      y = (inizioSchermata(i) - posizione) * height;
    }

    //disegno le schermate che si vedono almeno in parte
    if (y > - height && y < height){
      push();
      translate(0, y);//sposto tutto quello che disegno nella schermata
      disegnaSchermata(i);
      pop();
    }
  }
}

//a che punto dello scroll inizia ogni schermata
function inizioSchermata(numero){
  if(numero <= numeroScena){
    return numero;
  } else {
    return numero + scrollScena;
  }
}

//dove si trova la scena animata
function spostamentoScena() {
  let distanzaDallaScena = posizione - numeroScena; //quanto siamo andati avanti rispetto all'inizio della scena

  if (distanzaDallaScena < 0) {
    return -distanzaDallaScena * height; //la scena sta arrivando dal basso
  } else if (distanzaDallaScena <= scrollScena) {
    return 0; //la scena è ferma e l'animazione va avanti
  } else {
    return -(distanzaDallaScena - scrollScena) * height; //la scena sta uscendo verso l'alto
  }
}

//quanto è avanzata l'animazione della scena: 0 = inizio, 1 = fine
function progressoScena() {
  let avanzamentoScena = (posizione - numeroScena) / scrollScena;
  if (avanzamentoScena < 0) {
    avanzamentoScena = 0;
  }
  if (avanzamentoScena > 1) {
    avanzamentoScena = 1;
  }
  return avanzamentoScena;
}

//disegno il contenuto di ogni schermata
function disegnaSchermata(schermata) {
  noStroke();
  textStyle(NORMAL);

  //SCHERMATA 0
  if (schermata === 0) {
    disegnaTesto("Every 3 seconds \n a Child Marriage is celebrated  \n somewhere in the world.", height / 2 - 40, 80);
  }

  //SCHERMATA 1
  else if (schermata === 1) {
    disegnaTesto("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", height / 2 - 40);
  }

  //SCHERMATA 2
  else if (schermata === 2) {
    disegnaTesto("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", height / 2 - 150);

    fill("#C795D6");
    textFont("Blinker");
    textStyle(BOLD);
    textSize(60);
    text("And it doesn’t just belong to the past, \n as many often think.", width / 2, height / 2 + 65);
  }

  //SCHERMATA 3
  else if (schermata === 3) {
    disegnaTesto("We analyzed the latest data \nfor 149 Countries and Territories.\n Each one is a marble.", height / 2 - 115);
    disegnaImmagine(imgTrePallini, 0.10, 0.70);
  }

  //SCHERMATA 4
  else if (schermata === 4) {
    disegnaTesto("Every drawing on the marble is unique,\n as it represents the statistics \nof the Country or Territory.", height / 2 - 115);
    disegnaImmagine(imgBigliaSingola, 0.10, 0.70);
  }

  //SCHERMATA 5
  else if (schermata === 5) {
    disegnaImmagine(imgComposizioneBiglie, 0.60, 0.50);
  }

  //SCHERMATA 6: LA SCENA ANIMATA (le tre parti si uniscono, la biglia cade nel barattolo)
  else if (schermata === 6) {
    disegnaScena();
  }

  //SCHERMATA 7
  else if (schermata === 7) {
    disegnaTesto("Each jar represents a continent. \nEach marble represents a Country.", height / 2 - 150);
    disegnaImmagine(imgBigliaSingola, 0.30, 0.65);
  }

  //SCHERMATA 8
  else if (schermata === 8) {
    disegnaTesto("Each jar represents a continent. \nEach marble represents a Country.", height / 2 - 150);
    disegnaImmagine(imgBigliaPallini1, 0.30, 0.65);
  }

  //SCHERMATA 9
  else if (schermata === 9) {
    disegnaTesto("Each jar represents a continent. \nEach marble represents a Country.\nEach dot represents a person in a hundred.", height / 2 - 150);
    disegnaImmagine(imgBigliaPallini2, 0.30, 0.65);
  }

  //SCHERMATA 10
  else if (schermata === 10) {
    fill("#461E4C");
    stroke("#FFFCF2");
    strokeWeight(1.5);
    rect(discoverX, discoverY, larghezzaDiscover, altezzaDiscover, 8);
    noStroke();
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(40);
    text("discover more", discoverX + larghezzaDiscover / 2, discoverY + altezzaDiscover / 2);
  }
}

//SCENA ANIMATA: le parti della biglia si riuniscono e poi cadono dentro il barattolo
function disegnaScena(){
  if(!fisicaPronta){
    return; //se la fisica non è ancora pronta non disegno niente
  }
//le biglie cadono
  let avanzamentoScena = progressoScena(); //0 = inizio animazione, 1 = fine
  if(avanzamentoScena > frazioneUnione){
    //trasformo lo scroll in un fotogramma da 0 a 1
    let avanzamentoCaduta = (avanzamentoScena - frazioneUnione) / (1 - frazioneUnione);
    let fotogramma = floor(avanzamentoCaduta * (fotogrammi - 1));
 
    for (let i = 0; i < numeroBiglie; i++) {
      let posto = (fotogramma * numeroBiglie + i) * 3; //dove sono salvati i dati di questa biglia in questo istante
      let x = datiBiglie[posto];
      let y = datiBiglie[posto + 1];
      let rotazione = datiBiglie[posto + 2];

      push();
      translate(x, y);
      rotate(rotazione); //la biglia ruota mentre rotola
      imageMode(CENTER);
      image(imgBigliaSingola, 0, 0, diametroBiglia, diametroBiglia * imgBigliaSingola.height / imgBigliaSingola.width);
      pop();
    }
  } else {
    disegnaUnioneParti(avanzamentoScena / frazioneUnione); //0 = parti separate, 1 = biglia completa
  }

//il barattolo sopra le biglie
  imageMode(CORNER);
  image(imgBarattolo, barattoloSinistra, barattoloAlto, barattoloLarghezza, barattoloAltezza);

//il titolo compare qunado le biglie sono nel barattolo
  if (avanzamentoScena > 0.9) {
    drawingContext.globalAlpha = (avanzamentoScena - 0.9) / 0.1; //da 0 a 1: il testo compare piano piano
    disegnaTesto("Each jar represents a continent.", height / 2 - 200);
    drawingContext.globalAlpha = 1;
  }
}

//le tre parti della biglia si riusniscono
  function disegnaUnioneParti(avanzamento) {
    let dimensioneBigliaPng = imgParteCerchio.width;
  //l'inizio e la fine del movimento sono più lenti, così si vede meglio
  let avanzamentoMorbido = avanzamento * avanzamento * (3 - 2 * avanzamento);

  let scalaFinale = diametroBiglia / dimensioneBigliaPng; //per rimpicciolire i png alla dimensione della biglia
  let scalaIniziale = scalaFinale * 1.6; //all'inizio le parti sono un po' più grandi

  //per ogni parte: il png, di quanti pixel è spostata dentro la biglia completa, e da dove parte
  let parti = [
    { img: imgParteCerchio, spostaX: 0, spostaY: 0, partenzaX: width * 0.25 },
    { img: imgParteOnda, spostaX: -1, spostaY: 96, partenzaX: width * 0.5 },
    { img: imgParteLinea, spostaX: 4, spostaY: 150, partenzaX: width * 0.75 }
  ];

  imageMode(CENTER);
  for (let i = 0; i < parti.length; i++) {
    let parte = parti[i];

    //dove si trova il centro della parte quando la biglia è completa
    let arrivoX = bigliaCentroX - diametroBiglia / 2 + (parte.spostaX + parte.img.width / 2) * scalaFinale;
    let arrivoY = bigliaCentroY - diametroBiglia / 2 + (parte.spostaY + parte.img.height / 2) * scalaFinale;

    //la parte parte dalla sua posizione e va verso l'arrivo
    let posizioneX = lerp(parte.partenzaX, arrivoX, avanzamentoMorbido);
    let posizioneY = lerp(bigliaCentroY, arrivoY, avanzamentoMorbido);
    let scala = lerp(scalaIniziale, scalaFinale, avanzamentoMorbido);

    image(parte.img, posizioneX, posizioneY, parte.img.width * scala, parte.img.height * scala);
  }
}

//calcolo delle misure della scena: dipendono dalla dimensione della finestra
function calcolaMisureScena() {
  barattoloAltezza = height * 0.56;
  barattoloLarghezza = barattoloAltezza * imgBarattolo.width / imgBarattolo.height;
  barattoloSinistra = width / 2 - barattoloLarghezza / 2;
  barattoloAlto = height * 0.38;

  diametroBiglia = barattoloAltezza * 0.17; //dimensione delle biglie, in proporzione al barattolo
  bigliaCentroX = width / 2;
  bigliaCentroY = height * 0.22; //dove si forma la biglia
}

//calcolo della caduta con Matter.js
function calcolaFisica(){
  calcolaMisureScena();

  //scorciatoie ai pezzi di Matter.js
  const Engine = Matter.Engine;
  const Bodies = Matter.Bodies;
  const Composite = Matter.Composite;
  
  let motore = Engine.create();//motore di fisica che ha già la gravità verso il basso
  motore.gravity.y = 1;

    //1) le pareti del barattolo, sono tanti piccoli rettangoli fissi lungo il bordo interno del vetro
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

  //la prima biglia (quella formata dalle tre parti) parte subito, da dove si forma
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
        //la biglia non è ancora partita: sta sopra lo schermo, fuori vista
        datiBiglie[posto] = width / 2;
        datiBiglie[posto + 1] = -diametroBiglia * 2;
        datiBiglie[posto + 2] = 0;
      }
    }
  }

  fisicaPronta = true;
}

//disegna tutti i testi uguali
function disegnaTesto(contenuto, y, dimensione = 60) {
  fill("#FFFCF2");
 textFont("Stack Sans Headline") 
 textSize(dimensione);
 text(contenuto, width / 2, y);
}

//disegna tutte le immagini uguali
function disegnaImmagine(img, altezzaPerc, yPerc){
  let altezzaImmagine = height * altezzaPerc;
  let proporzione = img.width / img.height; // così non si modificano le proporzioni delle immagini
  let larghezzaImmagine = altezzaImmagine * proporzione;

  imageMode(CENTER);//prendo le coordinate dal centro dell'immagine
  image(img, width / 2, height * yPerc, larghezzaImmagine, altezzaImmagine);
  imageMode(CORNER); //rimetto le cordinate a partire dall'angolo
}

function mouseWheel(event){
  posizioneVerso = posizioneVerso + event.delta / height; //sposto la posizione in base a quanto ha scrollato l'utente

  //posizioneverso non può andare sotto la prima schermata
  if(posizioneVerso < 0){
    posizioneVerso = 0;
  }

  //posizioneVerso non può andare oltre l'ultima schermata
  if(posizioneVerso > ultimaPosizione){
    posizioneVerso = ultimaPosizione;
  }

  return false; //blocca lo scroll di default del browser
}

function mousePressed() {
//calcolo di quanto è spostata per sapere dove si trova il bottone adesso
  let spostamentoY = (ultimaPosizione - posizione) * height;

  if (mouseX > discoverX && mouseX < discoverX + larghezzaDiscover && mouseY > discoverY + spostamentoY && mouseY < discoverY + altezzaDiscover + spostamentoY) {
    window.location.href = "homepage.html"; //se il click è nel bottone, allora si passa alla homepage
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  if(imgBarattolo){
    calcolaFisica(); //se cambia la dimensione della finestra, ricalcolo la caduta della biglie
  }
}