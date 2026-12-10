const okno = document.getElementById("szczegoly");
const tytul = okno.getElementsByClassName("modal-title")[0];
const tresc = okno.getElementsByClassName("modal-body")[0];

const pokazSzczegoly = (zdarzenie) => {
    const przycisk = zdarzenie.relatedTarget;
    tytul.textContent = przycisk.dataset.nazwa;
    tresc.textContent = przycisk.dataset.opis;
}

okno.addEventListener("show.bs.modal", (zdarzenie) => pokazSzczegoly(zdarzenie))