let iconaInfo, iconaTeam; //icone menu

//misure pab (su schermo 1920x1080 moltiplica poi x scala)
let altezzaTarga = 64; //alt targhette titoli
let larghezzaTarga = 380; //larg targhette titoli
let spazioColonne = 400; //spazio tra colonne
let yRiga1 = 320; //altezza targ prima riga
let yRiga2 = 780; //altezza targ seconda riga
let altezzaPagina = 1250; //alt tot pag, + alta di schermo 

// quattro sezioni 
let sezioni = [
  {
    titolo: "Our purpose",
    testo: "Child marriage is not a phenomenon of the past: it still happens today, in many countries around the world, and it involves both girls and boys. With this project we want to make the phenomenon visible through data, country by country. Starting from a global view, you can discover where child marriage is most widespread, how many girls marry even before the age of 15, and how the area where they live, their level of education and the wealth of their family change the chances of marrying as a child."
  },
  {
    titolo: "The source",
    testo: "Our data come from the Child Marriage Data Portal (childmarriagedata.org), designed, developed and managed by UNICEF for the Child Marriage Monitoring Mechanism (CMMM). The CMMM is a multi-stakeholder initiative that promotes the use of data to end child marriage: it gives easy access to statistics, so that governments, organisations and activists can make decisions based on evidence. UNICEF is its technical lead, as the agency responsible for monitoring the Sustainable Development Goal target on ending child marriage. The work is guided by a Strategic Advisory Group with representatives of the African Union Commission, Girls Not Brides, UNFPA, UN Women and other partners."
  },
  {
    titolo: "Method",
    testo: "The values come from UNICEF's global databases. The main sources are national household surveys, especially the Multiple Indicator Cluster Surveys (MICS) and the Demographic and Health Surveys (DHS); in some countries censuses or marriage registers are also used. UNICEF updates its databases every year together with national governments, and every value is checked by experts before being published. The indicator is SDG 5.3.1: the percentage of women aged 20 to 24 who were married or in a union before the age of 15 and before the age of 18. For boys, the same measure refers to men aged 20 to 24 married before 18. \"Marriage\" includes both formal marriages and informal unions."
  },
  {
    titolo: "Reading the data",
    testo: "Each marble is 100% of a group and each dot is 1%. In the Education, Residence and Wealth pages, each marble is a separate group of girls: for example, among girls living in rural areas, the coloured dots show how many were married before 18. The groups do not overlap, so the values should not be added up. Education refers to the highest level attended (UNESCO ISCED standards), and wealth quintiles are calculated within each country, so \"poorest 20%\" is relative to the national population. These breakdowns also exist for boys, but they are not published on the portal. We clarified these points directly with the CMMM team."
  }
];

async function setup() {
  let scala = min(windowWidth / 1920, windowHeight / 1080);
  createCanvas(windowWidth, max(windowHeight, altezzaPagina * scala)); //pagina + di schermo, si può scorrere
  textFont("Blinker");

  //icone menu
  iconaInfo = ("assets/icone/info.svg");
  iconaTeam = ("assets/icone/team.svg");

  //bottoni menu:  freccia about e team
  // x a destra da bordo finestra, ogni botton si sposta di un lato + mezzo margine
  creaBottone(margine, margine, iconaFreccia, 'homepage.html', "Go back");
  creaBottone(width - (diametroBottone * 2) - margine*3/2, margine, iconaTeam, 'team.html', "Our team");
   creaBottone(width - diametroBottone - margine, margine, "assets/icone/info_attivo.svg", 'about.html', "The project and our purpose");
}

function draw() {
  background("#461E4C");

  //scala su schermo e non su canvas pk qui è piu alto
  let scala = min(width / 1920, windowHeight / 1080);

  //titolo, misure = altre pagine
  noStroke();
  fill("#FFFCF2");
  textFont("Blinker");
  textStyle(BOLD);
  textSize(100 * scala);
  textAlign(LEFT, BASELINE);
  text("The project", margine, 239 * scala);

  //due colonne da margine sinistro a margine destro
  let spazio = spazioColonne * scala;
  let larghezzaColonna = (width - margine * 2 - spazio) / 2;

  //i % 2 e floor(i / 2) x collocare ogni sezione
  for (let i = 0; i < sezioni.length; i++) {
    let colonna = i % 2; //0 = colonna sinistra, 1 = colonna destra
    let riga = floor(i / 2); //0 = prima riga, 1 = seconda riga

    let x = margine + colonna * (larghezzaColonna + spazio);
    let y;
    if (riga === 0) {
      y = yRiga1 * scala;
    } else {
      y = yRiga2 * scala;
    }

    //targhetta titolo sez
    let wTarga = larghezzaTarga * scala; //larghezza targhetta
    let xTarga = x + (larghezzaColonna - wTarga) / 2; //centrata sopra la colonna
    disegnaTarghetta(sezioni[i].titolo, xTarga, y, wTarga, scala);

    //testo sotto targhetta
    noStroke();
    fill("#FFFCF2");
    textAlign(LEFT, TOP);
    textStyle(NORMAL);
    textSize(20 * scala);
    textLeading(28 * scala);
    text(sezioni[i].testo, x, y + altezzaTarga * scala + 40 * scala, larghezzaColonna);
  }
}

//TARGHETTA da homepage ma + grande, larga quant colonna
function disegnaTarghetta(nome, xT, yT, w, scala) {
  let h = altezzaTarga * scala;
  let xCentro = xT + w / 2;
  let raggioAngolo = 14 * scala; //quanto scavati angoli
  let oroTarga = "#D6AE58";

  noStroke();

  //linguette sopra e sotto
  fill(oroTarga);
  ellipse(xCentro, yT, 70 * scala, 26 * scala);
  ellipse(xCentro, yT + h, 70 * scala, 26 * scala);

  //targhetta
  formaTarghetta(xT, yT, w, h, raggioAngolo);

  //viti ai lati
  disegnaVite(xT + 22 * scala, yT + h / 2, scala);
  disegnaVite(xT + w - 22 * scala, yT + h / 2, scala);

  //titolo della sezione
  noStroke();
  textFont("Blinker");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(36 * scala);
  fill("#FFFCF2");
  text(nome, xCentro, yT + h / 2);
}

//forma angoli targhetta scavati 
function formaTarghetta(x, y, w, h, r) {
  let angoli = [
    [x, y, 90],         //in alto a sinistra
    [x + w, y, 180],    //in alto a destra
    [x + w, y + h, 270],//in basso a destra
    [x, y + h, 360]     //in basso a sinistra
  ];

  beginShape();
  for (let i = 0; i < angoli.length; i++) {
    let cx = angoli[i][0];
    let cy = angoli[i][1];
    let partenza = angoli[i][2];

    for (let t = 0; t <= 90; t += 10) {
      let a = radians(partenza - t);
      vertex(cx + cos(a) * r, cy + sin(a) * r);
    }
  }
  endShape(CLOSE);
}

//vite targhetta 
function disegnaVite(x, y, scala) {
  //testa vite
  noStroke();
  fill("#DCD6C8");
  circle(x, y, 9 * scala);

  //linea vite
  stroke("#9C7B3A");
  strokeWeight(1);
  line(x - 2 * scala, y + 2 * scala, x + 2 * scala, y - 2 * scala);
  noStroke();
}

function windowResized() {
  let scala = min(windowWidth / 1920, windowHeight / 1080);
  resizeCanvas(windowWidth, max(windowHeight, altezzaPagina * scala));
}