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

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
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
    text("We analyzed the latest data \nfor 149 Countries and Territories.\n Each one is a marble.", width / 2, height / 2 - 150);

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
    text("Every drawing on the marble is unique,\n as it represents the statistics \nof the Country or Territory.", width / 2, height / 2-150);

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
   else if (schermata === 5) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent.", width / 2, height / 2-150);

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
   else if (schermata === 6) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent. \nEach marble represents a Country.", width / 2, height / 2-150);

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
   else if (schermata === 7) {
    fill("#FFFCF2");
    textFont("Stack Sans Headline");
    textStyle(NORMAL);
    textSize(60);
    text("Each jar represents a continent. \nEach marble represents a Country.\nEach dot represents a person in a hundred.", width / 2, height / 2-150);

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
   else if (schermata === 8) {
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
  if (schermata < 8) {
    if (mouseX > frecciaGiuX && mouseX < frecciaGiuX + larghezzaFreccia && mouseY > frecciaGiuY && mouseY < frecciaGiuY + altezzaFreccia) {
      schermata++; //se si clicca all'interno del bottone, si passa alla schermata successiva
    }
  }

  //dico quello che succede al click del bottone con discover more nellìultima schermata schermata
  if (schermata === 8) {
    if (mouseX > discoverX && mouseX < discoverX + larghezzaDiscover && mouseY > discoverY && mouseY < discoverY + altezzaDiscover) {
      window.location.href = "homepage.html"; //se il click è nel bottone, allora si passa alla homepage
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
