let iconaInfo = "assets/icone/info.svg"; //icona menu
let iconaTeam = "assets/icone/team.svg"; //icona menu

let diametroBiglia = 180; //dimensione delle biglie 
let distanzaBiglie = 270; //distanza orizzontale tra il centro biglia e la successiva
let distanzaFile = 230; //distanza verticale tra la prima e la seconda fila

let margineTeam; //margine a sinistra
let yRipiano; //altezza del ripiano

//ripiano
let coloreMobile = "#4E3118"; //fronte mobile 
let colorePiano = "#9C7335"; //piano dove appoggia barattolo
let coloreBordoPiano = "#C9B79C"; //linea tra piano appogggio e fronte 
let spessoreRipiano = 24; //spessore del piano appoggio
let altezzaMobile = 160; //altezza del frontale sotto il ripiano

let coloreBiglia = "#C49A9A"; //colore provvisorio

let imgBarattolo; //immagine del barattolo
let rotazioneBarattolo = -120; //rotazione del barattolo in gradi

let team = [
  { nome: "Aurora Abela", ruolo: "Ruolo" },
  { nome: "Chiara Agostoni", ruolo: "Ruolo" },
  { nome: "Beatrice Barassi", ruolo: "Ruolo" },
  { nome: "Irene Delana", ruolo: "Ruolo" },
  { nome: "Carol Monturano", ruolo: "Ruolo" },
  { nome: "Camilla Nannini", ruolo: "Ruolo" }
];

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Blinker");

    imgBarattolo = await loadImage("assets/barattolo.png");

  //all'inizio nessuna biglia ha il nome visibile
  for (let i = 0; i < team.length; i++) {
    team[i].comparsa = 0;
  }

  posizioniElementi();


  //bottoni menù
  creaBottone(margine, margine, iconaFreccia, 'indietro', "Go back");
  creaBottone(width - diametroBottone - margine, margine, iconaInfo, 'about.html', "The project and our purpose");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, "assets/icone/team_attivo.svg", 'team.html', "Our team");

}

function posizioniElementi() {

  margineTeam = max(40, (windowWidth - 1250) / 2);

  let scala = min(windowWidth / 1920, windowHeight / 1080);
  spessoreRipiano = 24 * scala;
  altezzaMobile = 160 * scala;

  //il ripiano in fondo alla finestra
  yRipiano = windowHeight - altezzaMobile - spessoreRipiano;

  //ultima fila appoggiata sul ripiano 
  let ySecondaFila = yRipiano + 10 - diametroBiglia / 2;
  //prima fila
  let yPrimaFila = ySecondaFila - distanzaFile;

  //x della prima biglia
  let xPartenza = margineTeam + diametroBiglia / 2 + 20;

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

  //barattolo girato
  disegnaBarattolo();

  //titolo
  fill("#FFFCF2");
  textFont("Blinker");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(70);
  text("Meet the team", margineTeam, 110);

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

//barattolo rovesciato 
function disegnaBarattolo() {
  let larghezza = height * 0.68; 
  let altezza = larghezza * imgBarattolo.height / imgBarattolo.width; //mantiene le proporzioni del png

  push();
  translate(width * 0.75, height * 0.36); //origine punto bordo apertura barattolo
  rotate(radians(rotazioneBarattolo)); 
  tint(255, 210); 
  image(imgBarattolo, -larghezza / 2, 0, larghezza, altezza); //apertura barattolo coe punto di rotazione
  pop(); //ripristina tutto: la rotazione vale solo per il barattolo
}

//biglia team
function disegnaBigliaTeam(persona) {
  //con nome biglia si ingrandisce 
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

  //velo viola sopra la bigliavisibile quando mouse c'è
  noStroke();
  fill(70, 30, 76, 200 * persona.comparsa);
  circle(persona.x, persona.y, d);

  //nome e ruolo
  textFont("Blinker");
  textAlign(CENTER, CENTER);

  fill(255, 252, 242, 255 * persona.comparsa);
  textStyle(BOLD);
  textSize(18);
  text(persona.nome, persona.x, persona.y - 10);

  fill(246, 212, 139, 255 * persona.comparsa);
  textStyle(NORMAL);
  textSize(14);
  text(persona.ruolo, persona.x, persona.y + 16);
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

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  posizioniElementi();
}