let schermata = 0; //variabile che tiene conto della schermata (se è 0 è la prima, uno per la seconda.. )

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

  //SCHERMATA 0
  if (schermata === 0) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textSize(80);
    text("Every 3 seconds \n a Child Marriage is celebrated  \n somewhere in the world.", width / 2, height / 2 - 40);


    // disegno del bottone
    fill("#461E4C")
    stroke("#FFFCF2");
    strokeWeight(1.5);
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 
  
    //SCHERMATA 1
    else if (schermata === 1) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", width / 2, height / 2 - 40);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 
    
    //SCHERMATA 2
    else if (schermata === 2) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("A child marriage is a formal marriage \n or informal union in which at least one person \n is under 18 years of age.", width / 2, height/2 -150);

    fill("#C795D6");
    noStroke();
    textFont("Stack Sans Headline");
    textStyle(BOLD);
    textSize(60);
    text("And it doesn’t just belong to the past, \n as many often think.", width/2, height/2 +65);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 
  
    //SCHERMATA 3
    else if (schermata === 3) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("We analyzed the latest data \nfor 149 Countries and Territories.\n Each one is a marble.", width / 2, height / 2 - 115);

    let altezzaImmagine = height * 0.10;
    let proporzione = imgTrePallini.width / imgTrePallini.height;
    let larghezzaImmagine = altezzaImmagine * proporzione;

    imageMode(CENTER);
    image(imgTrePallini, width / 2, height * 0.70, larghezzaImmagine, altezzaImmagine);
    imageMode(CORNER);

    

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

   //SCHERMATA 4 
   else if (schermata === 4) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Every drawing on the marble is unique,\n as it represents the statistics \nof the Country or Territory.", width / 2, height / 2-115);

    let altezzaImmagine = height * 0.10;
    let proporzione = imgBigliaSingola.width / imgBigliaSingola.height;
    let larghezzaImmagine = altezzaImmagine * proporzione;

    imageMode(CENTER);
    image(imgBigliaSingola, width / 2, height * 0.70, larghezzaImmagine, altezzaImmagine);
    imageMode(CORNER);


    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

//SCHERMATA 4 (parte due) 
   else if (schermata === 5) {
    
    let altezzaImmagine = height * 0.60;
    let proporzione = imgComposizioneBiglie.width / imgComposizioneBiglie.height;
    let larghezzaImmagine = altezzaImmagine * proporzione;

    imageMode(CENTER);
    image(imgComposizioneBiglie, width / 2, height * 0.50, larghezzaImmagine, altezzaImmagine);
    imageMode(CORNER);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  }



   //SCHERMATA 5 
   else if (schermata === 6) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent.", width / 2, height / 2-200);

   
    let altezzaImmagine = height * 0.42;
    let proporzione = imgBarattoloBiglie.width / imgBarattoloBiglie.height;
    let larghezzaImmagine = altezzaImmagine * proporzione;


    imageMode(CENTER);
    image(imgBarattoloBiglie, width / 2, height * 0.56, larghezzaImmagine, altezzaImmagine);
    imageMode(CORNER);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

   //SCHERMATA 6 
   else if (schermata === 7) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent. \nEach marble represents a Country.", width / 2, height / 2-150);

    let altezzaImmagine = height * 0.30; //setto l'altezza massima dell'immagine
    let proporzione = imgBigliaSingola.width / imgBigliaSingola.height; //in questo modo riesco a ridimensionarla, in modo da non distorcerla, stabilendo rapporto tra altezza e larghezza dell'img
    let larghezzaImmagine = altezzaImmagine * proporzione; //calcolo la larghezza dell'imagine moltiplando l'altezza per le proprzioni, sennò si schiaccerebbe/allungherebbe

    imageMode(CENTER); //in questo modo le coordinate x e y dell'immagine sono quelle centrali
    image(imgBigliaSingola, width / 2, height * 0.65, larghezzaImmagine, altezzaImmagine); //mette l'immagine in posizione
    imageMode(CORNER); //rimetto le coordinate nell'angolo, sennò se poi dovessi mettere un'immagine in un'altra schermata parte dal centro

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

  //SCHERMATA 6 (seconda parte)
   else if (schermata === 8) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent. \nEach marble represents a Country.", width / 2, height / 2-150);

    let altezzaImmagine = height * 0.30;
    let proporzione = imgBigliaPallini1.width / imgBigliaPallini1.height;
    let larghezzaImmagine = altezzaImmagine * proporzione;


    imageMode(CENTER);
    image(imgBigliaPallini1, width / 2, height * 0.65, larghezzaImmagine, altezzaImmagine);
    imageMode(CORNER);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↓", frecciaGiuX + larghezzaFreccia / 2, frecciaGiuY + altezzaFreccia / 2);
  } 

   //SCHERMATA 7 
   else if (schermata === 9) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent. \nEach marble represents a Country.\nEach dot represents a person in a hundred.", width / 2, height / 2-150);

    let altezzaImmagine = height * 0.30;
    let proporzione = imgBigliaPallini2.width / imgBigliaPallini2.height;
    let larghezzaImmagine = altezzaImmagine * proporzione;

    
    imageMode(CENTER);
    image(imgBigliaPallini2, width / 2, height * 0.65, larghezzaImmagine, altezzaImmagine);
    imageMode(CORNER);

    // disegno dei bottoni
    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaSuX, frecciaSuY, larghezzaFrecciaSu, altezzaFrecciaSu, 8);
    fill("#FFFCF2");
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(frecciaGiuX, frecciaGiuY, larghezzaFreccia, altezzaFreccia, 8);
    fill("#FFFCF2");
    textFont("Poppins");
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
    textFont("Poppins");
    textSize(20);
    text("↑", frecciaSuX + larghezzaFrecciaSu / 2, frecciaSuY + altezzaFrecciaSu / 2);

    fill("#461E4C")
    stroke("#FFFCF2");
    rect(discoverX, discoverY, larghezzaDiscover, altezzaDiscover, 8);
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textSize(40);
    text("discover more", discoverX + larghezzaDiscover / 2, discoverY + altezzaDiscover / 2);
  }
}


function mousePressed() {

  ////dico quello che succede al click del bottone con la freccia in su nelle prime sette schermate
  if (schermata > 0) {
    if (mouseX > frecciaSuX && mouseX < frecciaSuX + larghezzaFrecciaSu && mouseY > frecciaSuY && mouseY < frecciaSuY + altezzaFrecciaSu) {
      schermata--;
    }
  }

  //dico quello che succede al click del bottone con la freccia in giu nelle prime sette schermate
  if (schermata < 10) {
    if (mouseX > frecciaGiuX && mouseX < frecciaGiuX + larghezzaFreccia && mouseY > frecciaGiuY && mouseY < frecciaGiuY + altezzaFreccia) {
      schermata++; //se si clicca all'interno del bottone, si passa alla schermata successiva
    }
  }

  //dico quello che succede al click del bottone con discover more nellìultima schermata schermata
  if (schermata === 10) {
    if (mouseX > discoverX && mouseX < discoverX + larghezzaDiscover && mouseY > discoverY && mouseY < discoverY + altezzaDiscover) {
      window.location.href = "homepage.html"; //se il click è nel bottone, allora si passa alla homepage
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
