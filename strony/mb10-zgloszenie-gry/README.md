# Uruchomienie

<code>npm install<br>
npm start</code>

wejdź następnie na stronę http://localhost:3000

# Struktura projektu

serwer.js - serwer

public/index.html - strona

public/skrypt.js - skrypt kontrolujący zachowanie formularza

# Interfejs

| Element strony | Komponent | Klasy |
|-|-|-|
| pole tekstowe | form-control | `form-control` |
| lista kategorii | form-select | `form-select` |
| cena z jednostką | input-group | `input-group has-validation` |
| pole numeryczne | form-control | `form-control` |
| przycisk "submit" | btn | `btn btn-primary` |

# Walidacja

| Element | Warunek poprawnych danych | Komunikat w przypadku błędu |
|-|-|
| pole tekstowe "nazwa gry" | długość co najmniej 2 znaków (usuwając białe znaki na początku i końcu) | Wpisz nazwę (co najmniej 2 znaki). |
| pole numeryczne "min. graczy" | liczba będąca większa lub równa 1 | Minimum to 1 gracz. |
| pole numeryczne "max. graczy" | liczba będąca większa lub równa wartości polu "min. graczy" | Maksimum musi być co najmniej równe minimum. |
| pole wyboru "kategorie" | wybór różny od początkowej opjci "wybierz..." | Wybierz kategorię. |
| pole numeryczne "cena" | liczba całkowita będąca większa lub równa 1 | Podaje cenę w pełnych złotych (co najmniej 1). |

# Zrzuty ekranu

![strona z komunikatem poprawnego zgłoszenia gry](docs/zrzuty/zgloszenie.png)
![strona z komunikatem niepoprawnego zgłoszenia gry](docs/zrzuty/walidacja.png)
![strona na szerokości 400px](docs/zrzuty/waski.png)

# Autor

Jan Huderek