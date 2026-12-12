let posizione = 0; //posizione attuale
let posizioneVerso = 0; //posizione verso cui stiamo andando, cambia mentre l'utente scrolla
const ultimaSchermata = 10;

let sensibilità = 0.002; //quanto si muove la pagina per ogni unità di scroll
let velocitàAnimazione = 0.12; 
let distanzaMovimento = 0.5; //determina di quanto scorre il contenuto durante il passaggio
let attesaAssestamento = 200; //la pagina si assesta su una schermata quando sopo un tot di tempo non ci sono scroll

//variabili per scroll
let ultimoScroll = 0; //segna quando è avvenuto l'ultimo cambio di schermata fatto con lo scroll
let direzioneScroll = 0; //pausa tra un cambio e l'altro
let staScrollando = false;

//varibili per le coordinate dei bottoni con la freccia
let frecciaGiuX; //partono vuote perchè poi le ricalcolo dopo quando, con windowwidth e windowheight, stabilisco width e height
let frecciaGiuY;
let larghezzaFreccia = 60; //sono fisse
let altezzaFreccia = 45;

let frecciaSuX;
let frecciaSuY;
let larghezzaFrecciaSu = 60;
let altezzaFrecciaSu = 45;

//variabili per le coordinate del bottone discover more 
let discoverX;
let discoverY;
let larghezzaDiscover = 400;
let altezzaDiscover = 150;

//creo le variabili per inserire i png
let imgBarattoloBiglie;
let imgBigliaPallini1;
let imgBigliaPallini2;
let imgBigliaSingolaGrande;
let imgBigliaSingola;
let imgComposizioneBiglie;
let imgTrePallini;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);

  //inserisco le immagini
  imgBarattoloBiglie = await loadImage("assets/barattolo_biglie.png");
  imgBigliaPallini1 = await loadImage("assets/biglia_pallini_1.png");
  imgBigliaPallini2 = await loadImage("assets/biglia_pallini_2.png");
  imgBigliaSingolaGrande = await loadImage("assets/biglia_singola_grande.png");
  imgBigliaSingola = await loadImage("assets/biglia_singola.png");
  imgComposizioneBiglie = await loadImage("assets/composizione_biglie.png");
  imgTrePallini = await loadImage ("assets/tre_pallini.png");
}

function draw() {
  background("#461E4C");

  //posizione del bottone freccia
  frecciaGiuX = width / 2 - larghezzaFreccia / 2; //centro la freccia rispetto alla larghezza della scheramata 
  frecciaGiuY = height - 110; //lo metto sul fondo della pagina

  frecciaSuX = width / 2 - larghezzaFrecciaSu / 2;
  frecciaSuY = 65;

  //posizione del bottone discover more
  discoverX = width / 2 - larghezzaDiscover / 2;
  discoverY = height / 2 - altezzaDiscover/2;

  //se l'utente ha smesso di scrollare mi assesto su una schermata intera
  if (staScrollando && millis() - ultimoScroll > attesaAssestamento){
    posizioneVerso = round(posizioneVerso);
    staScrollando = false;
  }

  //movimento più fluido dello scroll, avviene perchè pian piano si segue la posizione di posizioneVerso
  posizione = lerp(posizione, posizioneVerso, velocitàAnimazione);
  if (posizione > posizioneVerso - 0.001 && posizione < posizioneVerso + 0.001){
    posizione = posizioneVerso;
  }

  //disegno le schermate visibili, sono massimo due
  for (let i = floor(posizione); i<= ceil(posizione); i++){
    let distanza = i - posizione;
    let opacita;
    if(distanza < 0){
      opacita = 1 + distanza; // schermata sopra
    }else {
      opacita = 1 - distanza; // scehrmata sotto
    }

    push();
    drawingContext.globalAlpha = opacita;
    translate(0, distanza * height * distanzaMovimento);
    disegnaSchermata(i);
    pop();
  }
  drawingContext.globalAlpha = 1;

  //bottoni con la freccia che compaiono solo dove servono
  let schermataVicina = round(posizione);
  if(schermataVicina > 0){
    disegnaFreccia(frecciaSuX, frecciaSuY,larghezzaFrecciaSu, altezzaFrecciaSu, "↑");
  }
  if(schermataVicina < ultimaSchermata){
    disegnaFreccia(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, "↓");
  }

}

function disegnaSchermata(schermata){
  noStroke();
  textStyle(NORMAL);

//   //SCHERMATA 0
  if (schermata === 0) {
    disegnaTesto("Every 3 seconds \n a Child Marriage is celebrated  \n somewhere in the world.", height / 2 - 40, 80);

    // disegno del bottone
    fill("#461E4C")
    stroke("#FFFCF2");
    strokeWeight(1.5);
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  }
  else if (schermata === 1) {
    disegnaTesto("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", height / 2 - 40);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 
    
//     //SCHERMATA 2
    else if (schermata === 2) {
    disegnaTesto("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", height/2 -150);

    fill("#C795D6");
    noStroke();
    textFont("Blinker");
    textStyle(BOLD);
    textSize(60);
    text("And it doesn’t just belong to the past, \n as many often think.", width/2, height/2 +65);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 
  
     //SCHERMATA 3
    else if (schermata === 3) {
    disegnaTesto("We analyzed the latest data \nfor 149 Countries and Territories.\n Each one is a marble.", height / 2 - 115);
    disegnaImmagine(imgTrePallini, 0.10, 0.70);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  }

   //SCHERMATA 4
   else if (schermata === 4) {
    disegnaTesto("Every drawing on the marble is unique,\n as it represents the statistics \nof the Country or Territory.", height / 2 - 115);
    disegnaImmagine(imgBigliaSingola, 0.10, 0.70);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

// //SCHERMATA 4 (parte due) 
   else if (schermata === 5) {
    
    disegnaImmagine(imgComposizioneBiglie, 0.60, 0.50);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  }



   //SCHERMATA 5
   else if (schermata === 6) {
    disegnaTesto("Each jar represents a continent.", height / 2 - 200);
    disegnaImmagine(imgBarattoloBiglie, 0.42, 0.56);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  }

   //SCHERMATA 6
   else if (schermata === 7) {
    disegnaTesto("Each jar represents a continent. \nEach marble represents a Country.", height / 2 - 150);
    disegnaImmagine(imgBigliaSingola, 0.30, 0.65);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

   //SCHERMATA 6 (seconda parte)
   else if (schermata === 8) {
    disegnaTesto("Each jar represents a continent. \nEach marble represents a Country.", height / 2 - 150);
    disegnaImmagine(imgBigliaPallini1, 0.30, 0.65);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

   //SCHERMATA 7 
   else if (schermata === 9) {
    disegnaTesto("Each jar represents a continent. \nEach marble represents a Country.\nEach dot represents a person in a hundred.", height / 2 - 150);
    disegnaImmagine(imgBigliaPallini2, 0.30, 0.65);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

  //SCHERMATA 8 
   else if (schermata === 10) {
    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Blinker");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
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

function disegnaFreccia(x, y, larghezza, altezza, simbolo){
  fill("#461E4C");
  stroke("#FFFCF2");
  strokeWeight(1.5);
  rect(x, y, larghezza, altezza, 8);
  noStroke();
  fill("#FFFCF2");
  textFont("Poppins");
  textStyle(NORMAL);
  textSize(20);
  text(simbolo, x + larghezza / 2, y + altezza / 2);
}

function mouseWheel(event){
  posizioneVerso = posizioneVerso + event.delta * sensibilità; //sposto la posizione in base a quanto ha scrollato l'utente
  
  //segno in che direzione sta andando
  if(event.delta > 0){
    direzioneScroll = 1; //scroll verso il basso
  } else {
    direzioneScroll = -1; //scroll verso l'alto
  }

  //posizioneverso non può andare sotto la prima schermata
  if(posizioneVerso < 0){
    posizioneVerso = 0;
  }

  //posizioneVerso non può andare oltre l'ultima schermata
  if(posizioneVerso > ultimaSchermata){
    posizioneVerso = ultimaSchermata;
  }

  ultimoScroll = millis();
  staScrollando = true;

  return false; //blocca lo scroll di default del browser
}

function mousePressed() {
let schermataVicina = round(posizioneVerso);
//freccia in su, vado alla schermata precedente
  if (schermataVicina > 0) {
    if (mouseX > frecciaSuX && mouseX < frecciaSuX + larghezzaFrecciaSu && mouseY > frecciaSuY && mouseY < frecciaSuY + altezzaFrecciaSu) {
      posizioneVerso = schermataVicina - 1;
      staScrollando = false;
    }
  }

//freccia in giu, vado alla schermata successiva
  if (schermataVicina < ultimaSchermata) {
    if (mouseX > frecciaGiuX && mouseX < frecciaGiuX + larghezzaFreccia && mouseY > frecciaGiuY && mouseY < frecciaGiuY + altezzaFreccia) {
      posizioneVerso = schermataVicina + 1;
      staScrollando = false;    }
  }

  //dico quello che succede al click del bottone con discover more nellìultima schermata schermata
  if (posizione > ultimaSchermata - 0.05) {
    if (mouseX > discoverX && mouseX < discoverX + larghezzaDiscover && mouseY > discoverY && mouseY < discoverY + altezzaDiscover) {
      window.location.href = "homepage.html"; //se il click è nel bottone, allora si passa alla homepage
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
