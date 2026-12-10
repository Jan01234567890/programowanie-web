const formularz = document.getElementById("formularz-gry");
const nazwa = document.getElementById("nazwa");
const min = document.getElementById("min");
const max = document.getElementById("max");
const kategoria = document.getElementById("kategoria");
const cena = document.getElementById("cena");
const komunikat = document.getElementById("komunikat");
const komunikatTekst = document.getElementById("komunikat-tekst");
const zamknijKomunikat = document.getElementById("zamknij-komunikat");
const dostepna = document.getElementById("dostepna");

const oznacz = (pole, poprawne) => {
    pole.classList.toggle("is-valid", poprawne);
    pole.classList.toggle("is-invalid", !poprawne);
}

formularz.addEventListener("submit", (zdarzenie) => {
    zdarzenie.preventDefault();
    komunikat.classList.add("d-none");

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
        const dostepnosc = dostepna.checked ? "dostępna" : "niedostępna";
        komunikatTekst.textContent = `Zgłoszono grę "${nazwa.value.trim()}" za ${cena.value} zł (${dostepnosc})`;
        komunikat.classList.remove("d-none");
        formularz.reset();
    }
})

zamknijKomunikat.addEventListener("click", () => {
    komunikat.classList.add("d-none");
})

formularz.addEventListener("reset", () => {
    [nazwa, min, max, kategoria, cena].forEach(pole => {
        pole.classList.remove("is-valid", "is-invalid");
    })
})