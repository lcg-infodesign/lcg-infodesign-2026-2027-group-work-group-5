//menu comune in tutte le pagine

let margine = 30;
let diametroBottone = 44;

let iconaFreccia = "assets/icone/freccia.svg"; //freccia a sinistra che porta alla pagina precedente uguale in tutte le pagine

//bottoni

function creaBottone(x, y, img, url, etichetta) {

    let btn = createButton('');
    btn.position(x, y);
    btn.attribute('title', etichetta); //compare la scritta con l'hover

    btn.style('width', diametroBottone + 'px');
    btn.style('height', diametroBottone + 'px');
    btn.style('border-radius', '50%'); //rendo la parte cliccabile tonda come l'icona
    btn.style('padding', '0');
    btn.style('background-color', 'transparent');
    btn.style('border', 'none'); //tolgo sfondo e stroke che sono già nell'immagine dell'icona
    btn.style('display', 'flex');
    btn.style('align-items', 'center');
    btn.style('justify-content', 'center');
    btn.style('cursor', 'pointer');
    btn.style('z-index', '1000');

    if (img) {
        btn.html(`<img src="${img}" style="width=100%; height=100%; display:block">`);

    }

    btn.mousePressed (() => {
      if (url === 'indietro') {
        history.back(); //torna alla pagina indietro
      } else {
        window.location.href = url;
      }
    });

    //effetti hover del mouse, si ingrandisce leggermente l'icona
    btn.mouseOver(() => {
        btn.style('transform', 'scale(1.1)');
        btn.style('transition', 'all 0.2s');
    });

    btn.mouseOut(() => {
    btn.style('transform', 'scale(1.0)');
  });

  return btn;

}

let mouseSuRicerca = false; //diventa true se il mouse passa sulla barra

function ricercaPaesi(x, y, larghezza, elencoPaesi) {

    let contenitore = select('#ricerca'); //prende i tag dall'html
    let casella = select('#casella');
    let suggerimenti = select('#suggerimenti');

    contenitore.position(x, y);
    contenitore.style('width', larghezza + 'px');

    casella.input(() => {
    let testo = casella.value().toLowerCase().trim(); //trasforma tutto in minuscolo e senza spazi ai lati
    suggerimenti.html(''); //toglie i suggerimenti precedenti

    if (testo === '') { //se la casella è vuota nasconde i suggerimenti
      suggerimenti.style('display', 'none');
      return;
    }

    let trovati = 0; //paesi che corrispondono
    let continenti = Object.keys(elencoPaesi); //nomi dei continenti

    for (let c = 0; c < continenti.length; c++) { //considera un continente alla volta
      let lista = elencoPaesi[continenti[c]];
      for (let i = 0; i < lista.length; i++) { //considera i paesi del continente
        let paese = lista[i];
        let nomeContinente = continenti[c];

        if (paese.toLowerCase().startsWith(testo)) { //se il nome inizia con quello che è stato scritto
          let riga = createDiv(paese); //crea il suggerimento (lo stile lo prende dal css #suggerimenti div)
          riga.parent(suggerimenti);
          riga.mousePressed(() => { //cliccandolo si apre la pagina del paese e ricorda il continente di riferimento
            window.location.href = "paese.html?country=" + encodeURIComponent(paese) + "&continente=" + nomeContinente;
          });
          trovati++;
        }
      }
    }

    //mostra il riquadro solo se c'è almeno un suggerimento
    if (trovati > 0) {
      suggerimenti.style('display', 'block');
    } else {
      suggerimenti.style('display', 'none');
    }
    });

    //se il mouse è sulla barra diventa true
    contenitore.mouseOver(() => {
        mouseSuRicerca = true;
    });
    contenitore.mouseOut(() => {
        mouseSuRicerca = false;
    });

}