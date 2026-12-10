const formularz = document.getElementById("formularz-gry");
const nazwa = document.getElementById("nazwa");
const min = document.getElementById("min");
const max = document.getElementById("max");
const kategoria = document.getElementById("kategoria");
const cena = document.getElementById("cena");

const oznacz = (pole, poprawne) => {
    pole.classList.toggle("is-valid", poprawne);
    pole.classList.toggle("is-invalid", !poprawne);
}

formularz.addEventListener("submit", (zdarzenie) => {
    zdarzenie.preventDefault();

    const nazwaOk = nazwa.value.trim().length >= 2;
    const minOk = Number(min.value) >= 1;
    const maxOk = Number(max.value) >= Math.max(Number(min.value), 1);
    const kategoriaOk = kategoria.value !== "";
    const cenaOk = Number.isInteger(Number(cena.value)) && Number(cena.value) >= 1;

    oznacz(nazwa, nazwaOk);
    oznacz(min, minOk);
    oznacz(max, maxOk);
    oznacz(kategoria, kategoriaOk);
    oznacz(cena, cenaOk);

    if(nazwaOk && minOk && maxOk && kategoriaOk && cenaOk){
        console.log("Formularz poprawny");
    }
})