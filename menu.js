//menu comune in tutte le pagine

let margine = 30;
let diametroBottone = 60;

//bottoni

function creaBottone(x, y, img, url, etichetta) {

    let btn = createButton('');
    btn.position(x, y);
    btn.attribute('title', etichetta); //compare la scritta con l'hover

    btn.style('width', diametroBottone + 'px');
    btn.style('height', diametroBottone + 'px');
    btn.style('padding', '0');
    btn.style('background-color', 'transparent');
    btn.style('border', 'none'); //tolgo sfondo e stroke che sono già nell'immagine dell'icona
    btn.style('display', 'flex');
    btn.style('align-items', 'center');
    btn.style('justify-content', 'center');
    btn.style('cursor', 'pointer');
    btn.style('z-index', '1000');

    if (img) {
        const imgData = img.canvas.toDataURL();
        btn.html(`<img src="${imgData}" style="width:100%; height:100%; object-fit:contain;">`);

    }

    btn.mousePressed (() => {
        window.location.href = url;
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