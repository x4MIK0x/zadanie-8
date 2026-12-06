
const kont = document.getElementById('kontener');

kont.textContent = "TABLICE";

// =====================================
// CZĘŚĆ 1 - PODSTAWOWE DZIAŁANIA NA TABLICACH
// =====================================

// Zadanie 1

let tab1 = [7, 3, 1, 6, 9, 5, 4, 10, 2, 2];

kont.innerHTML += "<br><br>Zawartość 5 komórki tablicy: " + tab1[4];

tab1[6] = 12;

kont.innerHTML += "<br>Tablica po zmianie 7 komórki: " + tab1;

// Zadanie 2

let tab2 = [];

for (let i = 0; i < tab1.length; i++) {
    tab2[i] = tab1[i];
}

kont.innerHTML += "<br><br>Tablica tab2: " + tab2;

// Zadanie 3

let tab3 = [];

for (let i = 0; i < tab1.length; i++) {
    tab3[i] = tab1[i] + tab2[i];
}

kont.innerHTML += "<br><br>Tablica tab3: " + tab3;

// Zadanie 4

for (let i = 0; i < tab1.length; i++) {
    tab2[i] = tab1[tab1.length - 1 - i];
}

kont.innerHTML += "<br><br>Tablica tab2 w odwrotnej kolejności: " + tab2;


// =====================================
// CZĘŚĆ 2 - OPERACJE NA TABLICACH
// =====================================

// Zadanie 1

let tablica = [3, 7, 2, 9, 3, 5, 12, 4, 8, 3];

// Zadanie 2 - najmniejszy i największy element

let min = tablica[0];
let max = tablica[0];

for (let i = 0; i < tablica.length; i++) {
    if (tablica[i] < min) {
        min = tablica[i];
    }

    if (tablica[i] > max) {
        max = tablica[i];
    }
}

kont.innerHTML += "<br><br>Najmniejszy element: " + min;
kont.innerHTML += "<br>Największy element: " + max;

// Zadanie 3 - średnia

let suma = 0;

for (let i = 0; i < tablica.length; i++) {
    suma += tablica[i];
}

let srednia = suma / tablica.length;

kont.innerHTML += "<br><br>Średnia elementów: " + srednia.toFixed(2);

// Zadanie 4 - ilość wystąpień liczby 3

let ile3 = 0;

for (let i = 0; i < tablica.length; i++) {
    if (tablica[i] == 3) {
        ile3++;
    }
}

kont.innerHTML += "<br><br>Ilość wystąpień liczby 3: " + ile3;

// Zadanie 5 - sortowanie rosnąco

tablica.sort((a, b) => a - b);

kont.innerHTML += "<br><br>Tablica posortowana rosnąco: " + tablica;

// Zadanie 6 - mediana

let mediana;

if (tablica.length % 2 == 0) {
    mediana = (tablica[tablica.length / 2 - 1] + tablica[tablica.length / 2]) / 2;
}
else {
    mediana = tablica[Math.floor(tablica.length / 2)];
}

kont.innerHTML += "<br><br>Mediana: " + mediana;

// Zadanie 7 - trzy najmniejsze i trzy największe elementy

kont.innerHTML += "<br><br>Trzy najmniejsze elementy: " + tablica[0] + ", " + tablica[1] + ", " + tablica[2];

kont.innerHTML += "<br>Trzy największe elementy: " + tablica[tablica.length - 3] + ", " + tablica[tablica.length - 2] + ", " + tablica[tablica.length - 1];

// Zadanie 8 - podnoszenie do kwadratu

for (let i = 0; i < tablica.length; i++) {
    tablica[i] = tablica[i] * tablica[i];
}

kont.innerHTML += "<br><br>Elementy podniesione do kwadratu: " + tablica;

// Zadanie 9 - liczby parzyste i nieparzyste

let parzyste = 0;
let nieparzyste = 0;

for (let i = 0; i < tablica.length; i++) {
    if (tablica[i] % 2 == 0) {
        parzyste++;
    }
    else {
        nieparzyste++;
    }
}

kont.innerHTML += "<br><br>Ilość liczb parzystych: " + parzyste;
kont.innerHTML += "<br>Ilość liczb nieparzystych: " + nieparzyste;

// Zadanie 10 - liczby podzielne przez 3

let podzielne = 0;

for (let i = 0; i < tablica.length; i++) {
    if (tablica[i] % 3 == 0) {
        podzielne++;
    }
}

kont.innerHTML += "<br><br>Ilość liczb podzielnych przez 3: " + podzielne;


// =====================================
// CZĘŚĆ 3 - TABLICE Z LITERAMI
// =====================================

// Zadanie 1

let litery = ['A', 'b', 'C', 'd', 'E', 'f', 'G', 'h', 'I', 'j'];

kont.innerHTML += "<br><br>Tablica liter: " + litery;

// Zadanie 2

let wyraz = "Programista";

litery = wyraz.substring(0, 10).split("");

kont.innerHTML += "<br><br>Tablica z wyrazu: " + litery;

// Zadanie 3 - zamiana wielkich liter na małe i odwrotnie

for (let i = 0; i < litery.length; i++) {
    if (litery[i] == litery[i].toUpperCase()) {
        litery[i] = litery[i].toLowerCase();
    }
    else {
        litery[i] = litery[i].toUpperCase();
    }
}

kont.innerHTML += "<br><br>Tablica po zamianie liter: " + litery;

// Zadanie 4 - losowa kolejność

litery.sort(() => Math.random() - 0.5);

kont.innerHTML += "<br><br>Tablica w losowej kolejności: " + litery;


// =====================================
// CZĘŚĆ 4 - 100 LOSOWYCH LICZB
// =====================================

// Zadanie 1 - utworzenie tablicy

let A = [];

for (let i = 0; i < 100; i++) {
    A[i] = Math.floor(Math.random() * 20);
}

kont.innerHTML += "<br><br>Tablica A: " + A;

// Zadanie 2 - największa liczba i ilość wystąpień

max = A[0];

for (let i = 0; i < A.length; i++) {
    if (A[i] > max) {
        max = A[i];
    }
}

let ile = 0;

for (let i = 0; i < A.length; i++) {
    if (A[i] == max) {
        ile++;
    }
}

kont.innerHTML += "<br><br>Największa liczba: " + max;
kont.innerHTML += "<br>Ilość wystąpień: " + ile;

// Zadanie 3 - liczby nieparzyste

kont.innerHTML += "<br><br>Liczby nieparzyste: ";

for (let i = 0; i < A.length; i++) {
    if (A[i] % 2 != 0) {
        kont.innerHTML += A[i] + ", ";
    }
}

// Zadanie 4 - liczby z komórek o nieparzystych indeksach

kont.innerHTML += "<br><br>Liczby z nieparzystych indeksów: ";

for (let i = 0; i < A.length; i++) {
    if (i % 2 != 0) {
        kont.innerHTML += A[i] + ", ";
    }
}

// Zadanie 5 - liczby z przedziału <5, 15)

let ilePrzedzial = 0;

kont.innerHTML += "<br><br>Liczby z przedziału od 5 do 15: ";

for (let i = 0; i < A.length; i++) {
    if (A[i] >= 5 && A[i] < 15) {
        kont.innerHTML += A[i] + ", ";
        ilePrzedzial++;
    }
}

kont.innerHTML += "<br>Ilość liczb: " + ilePrzedzial;

// Zadanie 6 - element najbliższy liczbie a

let a = 12;
let najblizsza = A[0];

for (let i = 0; i < A.length; i++) {
    if (Math.abs(A[i] - a) < Math.abs(najblizsza - a)) {
        najblizsza = A[i];
    }
}

kont.innerHTML += "<br><br>Liczba najbliższa " + a + ": " + najblizsza;

// Zadanie 7 - poprzednik i następnik minimum

min = A[0];
let indeksMin = 0;

for (let i = 0; i < A.length; i++) {
    if (A[i] < min) {
        min = A[i];
        indeksMin = i;
    }
}

kont.innerHTML += "<br><br>Najmniejsza liczba: " + min;

if (indeksMin > 0) {
    kont.innerHTML += "<br>Poprzednik minimum: " + A[indeksMin - 1];
}
else {
    kont.innerHTML += "<br>Minimum nie ma poprzednika";
}

if (indeksMin < A.length - 1) {
    kont.innerHTML += "<br>Następnik minimum: " + A[indeksMin + 1];
}
else {
    kont.innerHTML += "<br>Minimum nie ma następnika";
}

// Zadanie 8 - nowa tablica z liczbami większymi od 10

let B = [];

for (let i = 0; i < A.length; i++) {
    if (A[i] > 10) {
        B.push(A[i]);
    }
}

kont.innerHTML += "<br><br>Nowa tablica z liczbami większymi od 10: " + B;
kont.innerHTML += "<br>Rozmiar nowej tablicy: " + B.length;

// Zadanie 9 - suma kolejnych elementów

let C = [];
suma = 0;

for (let i = 0; i < A.length; i++) {
    suma += A[i];
    C[i] = suma;
}

kont.innerHTML += "<br><br>Tablica sum kolejnych elementów: " + C;

// Zadanie 10 - sortowanie malejąco

A.sort((a, b) => b - a);

kont.innerHTML += "<br><br>Tablica posortowana malejąco: " + A;

// Zadanie 11 - elementy występujące przynajmniej 3 razy

kont.innerHTML += "<br><br>Liczby występujące przynajmniej 3 razy: ";

for (let i = 0; i < A.length; i++) {
    let ileWystapien = 0;

    for (let j = 0; j < A.length; j++) {
        if (A[i] == A[j]) {
            ileWystapien++;
        }
    }

    if (ileWystapien >= 3 && A.indexOf(A[i]) == i) {
        kont.innerHTML += A[i] + ", ";
    }
}


// =====================================
// CZĘŚĆ 5 - CIĄGI LICZBOWE
// =====================================

// Zadanie 1 - ciąg Fibonacciego

let fib = [];

fib[0] = 0;
fib[1] = 1;

for (let i = 2; i < 100; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
}

kont.innerHTML += "<br><br>Ciąg Fibonacciego: " + fib;

// Zadanie 2 - potęgi liczby 2

let potegi = [];

potegi[0] = 1;

for (let i = 1; i < 100; i++) {
    potegi[i] = potegi[i - 1] * 2;
}

kont.innerHTML += "<br><br>Potęgi liczby 2: " + potegi;

// Zadanie 3 - ciąg 3, 6, 9, 12...

let tab4 = [];

for (let i = 0; i < 100; i++) {
    tab4[i] = (i + 1) * 3;
}

kont.innerHTML += "<br><br>Ciąg 3, 6, 9, 12...: " + tab4;

// Zadanie 4 - ciąg 2, 4, 8, 16, 32...

let tab5 = [];

tab5[0] = 2;

for (let i = 1; i < 100; i++) {
    tab5[i] = tab5[i - 1] * 2;
}

kont.innerHTML += "<br><br>Ciąg 2, 4, 8, 16, 32...: " + tab5;
