let diametroBiglia = 180; //dimensione delle biglie 
let distanzaBiglie = 270; //distanza orizzontale tra il centro biglia e la successiva
let distanzaFile = 230; //distanza verticale tra la prima e la seconda fila

let margine; //margine a sinistra
let yRipiano; //altezza del ripiano

//ripiano
let coloreMobile = "#7D6680"; //colore del frontale del mobile
let spessoreRipiano = 16; //spessore del piano d'appoggio
let altezzaMobile = 80; //altezza del frontale sotto il ripiano

let coloreBiglia = "#C49A9A"; //colore provvisorio
//nomi team in ordine alfabetico
let team = [
  { nome: "Aurora Abela", ruolo: "Ruolo" },
  { nome: "Chiara Agostoni", ruolo: "Ruolo" },
  { nome: "Beatrice Barassi", ruolo: "Ruolo" },
  { nome: "Irene Delana", ruolo: "Ruolo" },
  { nome: "Carol Monturano", ruolo: "Ruolo" },
  { nome: "Camilla Nannini", ruolo: "Ruolo" }
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Stack Sans Headline");

  //all'inizio nessuna biglia ha il nome visibile
  for (let i = 0; i < team.length; i++) {
    team[i].comparsa = 0;
  }

  posizioniElementi();
}

function posizioniElementi() {

  margine = max(40, (windowWidth - 1250) / 2);

  //il ripiano in fondo alla finestra
  yRipiano = windowHeight - altezzaMobile - spessoreRipiano;

  //ultima fila appoggiata sul ripiano con bigli che rientra di 10px
  let ySecondaFila = yRipiano + 10 - diametroBiglia / 2;
  //prima fila
  let yPrimaFila = ySecondaFila - distanzaFile;

  //x della prima biglia
  let xPartenza = margine + diametroBiglia / 2 + 20;

  for (let i = 0; i < team.length; i++) {
    let colonna = i % 3; //tre biglie per fila

    if (i < 3) { //le prime tre persone vanno nella prima fila
      team[i].x = xPartenza + colonna * distanzaBiglie;
      team[i].y = yPrimaFila;
    } else { //le altre tre nella seconda fila ma sfalsate di mezza biglia
      team[i].x = xPartenza + distanzaBiglie / 2 + colonna * distanzaBiglie;
      team[i].y = ySecondaFila;
    }
  }
}

function draw() {
  background("#461E4C");

  //riquadro bianco temporaneo per mettere barattolo
  noStroke();
  fill("#FFFCF2");
  rect(width - 360, 40, 400, yRipiano - 120, 25);

  //titolo
  fill("#FFFCF2");
  textFont("Stack Sans Headline");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(70);
  text("The team", margine, 50);

  //ripiano
  disegnaRipiano();

  //biglie
  let mouseSopraUnaBiglia = false;

  for (let i = 0; i < team.length; i++) {
    let persona = team[i];

    //mouse è dentro la biglia se distanza tra mouse e centro biglia è minore del raggio
    let sopra = dist(mouseX, mouseY, persona.x, persona.y) < diametroBiglia / 2;
    if (sopra) mouseSopraUnaBiglia = true;

    //animazione nomi team 
    let obiettivo = sopra ? 1 : 0;
    persona.comparsa = lerp(persona.comparsa, obiettivo, 0.15);

    disegnaBigliaTeam(persona);
  }
}

//biglia team
function disegnaBigliaTeam(persona) {
  //quando compare il nome la biglia si ingrandisce un po' (fino al 6% in più)
  let d = diametroBiglia * (1 + 0.06 * persona.comparsa);

  //bordo di vetro trasparente 
  noStroke();
  fill(255, 252, 242, 70);
  circle(persona.x, persona.y, d + 18);

  //biglia
  fill(coloreBiglia);
  circle(persona.x, persona.y, d);

  //riflesso bianco biglia
  noFill();
  stroke(255, 252, 242, 200);
  strokeWeight(4);
  arc(persona.x, persona.y, d * 0.8, d * 0.8, radians(200), radians(240));

  //velo viola sopra la biglia: la sua trasparenza dipende da comparsa,
  //quindi è invisibile quando il mouse non c'è e compare piano piano quando c'è
  noStroke();
  fill(70, 30, 76, 200 * persona.comparsa);
  circle(persona.x, persona.y, d);

  //nome e ruolo
  textFont("Stack Sans Headline");
  textAlign(CENTER, CENTER);

  fill(255, 252, 242, 255 * persona.comparsa);
  textStyle(BOLD);
  textSize(18);
  text(persona.nome, persona.x, persona.y - 10);

  fill(246, 212, 139, 255 * persona.comparsa); //colore giallino come le etichette barattoli 
  textStyle(NORMAL);
  textSize(14);
  text(persona.ruolo, persona.x, persona.y + 16);
}

//RIPIANO
function disegnaRipiano() {
  // frontale del mobile
  noStroke();
  fill(coloreMobile);
  rect(0, yRipiano + spessoreRipiano, width, altezzaMobile);

  //piano d'appoggio
  fill(200, 180, 205, 170);
  rect(0, yRipiano, width, spessoreRipiano);

  // ombra sotto il piano
  fill(70, 30, 76, 90);
  rect(0, yRipiano + spessoreRipiano, width, 4);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  posizioniElementi();
}