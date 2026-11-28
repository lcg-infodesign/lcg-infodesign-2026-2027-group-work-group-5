let larghezzaBarattolo = 260; //larghezza barattolo
let altezzaBarattolo = 520; //altezza 

let xAfrica, xAmerica, xAsia, xEuropa, xOceania; //variabili per la posizione su x di ogni barattolo di ogni continente
let yBarattoli; //la variabile y è unica perchè i barattoli sono tutti alla stessa altezza

let imgAfrica, imgAmerica, imgAsia, imgEuropa, imgOceania; //variabili per salvare le immagini dei barattoli

async function setup() {
  createCanvas(windowWidth, windowHeight); 
  textFont("Stack Sans Headline");
  textSize(18); 

  //carica le immagini dei barattoli dallassets
  imgAfrica = await loadImage("assets/barattolo_africa.png");
  imgAmerica = await loadImage("assets/barattolo_america.png");
  imgAsia = await loadImage("assets/barattolo_asia.png");
  imgEuropa = await loadImage("assets/barattolo_europa.png");
  imgOceania = await loadImage("assets/barattolo_oceania.png");

  let spaziaturaOrizzontale = larghezzaBarattolo + 30; //spazio occupato da un barattolo più la distanza dal successivo

  //rendo che posX sarà il centro, ed è dato dallo spazio occupato dai barattoli, fatto dai barattoli stessi e dalla spaziatura, tutto questo sottratto alla schermata
  //e poi diviso per due per trovare il centro
  let posX = (windowWidth - (5 * spaziaturaOrizzontale)) / 2;
  yBarattoli = max(40, (windowHeight - altezzaBarattolo) / 2); //centra i barattoli in verticale tenendo almeno 40px dall'alto

  //scrivo la posizione di ogni continente eogni volta che vado avanti col continente, passo nel barattolo dopo
  xAfrica = posX + 0 * spaziaturaOrizzontale;
  xAmerica = posX + 1 * spaziaturaOrizzontale;
  xAsia = posX + 2 * spaziaturaOrizzontale;
  xEuropa = posX + 3 * spaziaturaOrizzontale;
  xOceania = posX + 4 * spaziaturaOrizzontale;
}

function draw() {
  background("#461E4C"); 

  //barattoloafrics
  image(imgAfrica, xAfrica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
  fill("#FFFCF2");
  noStroke();
  textAlign(CENTER, TOP);
  text("Africa", xAfrica + larghezzaBarattolo / 2, yBarattoli - 28);

  //barattolo america
  image(imgAmerica, xAmerica, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
  text("America", xAmerica + larghezzaBarattolo / 2, yBarattoli - 28);

  //barattolo asia
  image(imgAsia, xAsia, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
  text("Asia", xAsia + larghezzaBarattolo / 2, yBarattoli - 28);

  //barattolo europa
  image(imgEuropa, xEuropa, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
  text("Europa", xEuropa + larghezzaBarattolo / 2, yBarattoli - 28);

  //barattolo oceania
  image(imgOceania, xOceania, yBarattoli, larghezzaBarattolo, altezzaBarattolo);
  text("Oceania", xOceania + larghezzaBarattolo / 2, yBarattoli - 28);
}

function mousePressed() {
  if (mouseX > xAfrica && mouseX < xAfrica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Africa";
  }
  if (mouseX > xAmerica && mouseX < xAmerica + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=America";
  }
  if (mouseX > xAsia && mouseX < xAsia + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Asia";
  }
  if (mouseX > xEuropa && mouseX < xEuropa + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Europa";
  }
  if (mouseX > xOceania && mouseX < xOceania + larghezzaBarattolo && mouseY > yBarattoli && mouseY < yBarattoli + altezzaBarattolo) {
    window.location.href = "continente.html?continente=Oceania";
  }
}

//se il mouse x è maggiore di xAfrica, che sarebbe il bordo sinistro della box, e quindi il mouse è dentro alla box, 
//e contemporaneamente si trova minore del bordo destro (dato dal bordo sinistro + la larghezza del barattolo) 
//e anche se il mouse y è maggiore del bordo in alto dei barattoli (quindi è dentro al barattolo) 
//e contemporaneamente è minore del bordo basso (dato dal bordo alto + l'altezza del barattolo), 
//allora quando clicco mi manda alla pagina del continente corrispondente

function windowResized() {
  resizeCanvas(windowWidth, windowHeight); //aggiorna la dimensione del canvas al ridimensionamento della finestra

  let spaziaturaOrizzontale = larghezzaBarattolo + 30;
  let posX = (windowWidth - (5 * spaziaturaOrizzontale)) / 2;
  yBarattoli = max(40, (windowHeight - altezzaBarattolo) / 2);

  xAfrica = posX + 0 * spaziaturaOrizzontale;
  xAmerica = posX + 1 * spaziaturaOrizzontale;
  xAsia = posX + 2 * spaziaturaOrizzontale;
  xEuropa = posX + 3 * spaziaturaOrizzontale;
  xOceania = posX + 4 * spaziaturaOrizzontale;
} //rende la pagina responsive e anche i barattoli restano centrati
