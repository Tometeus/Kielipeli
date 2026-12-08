// Hedelmäjahti

// HTML-elementit ja niiden haku
const aloitus = document.querySelector("#hedelmajahti-aloitus");
const aloitaPainike = document.querySelector("#hedelmajahti-aloita");
const pelialue = document.querySelector("#hedelmajahti-peli");
const hedelmakuva = document.querySelector("#hedelmajahti-hedelmakuva"); //hakee HTML:stä span-elementin, johon hedelmäemoji näytetään.
const vastausRuudut = document.querySelector("#hedelmajahti-vastaus");
const kirjainPainikkeet = document.querySelector("#hedelmajahti-kirjaimet");
const tyhjennaPainike = document.querySelector("#hedelmajahti-tyhjenna");
const tarkistaPainike = document.querySelector("#hedelmajahti-tarkista");
const palaute = document.querySelector("#hedelmajahti-palaute");
const seuraavaPainike = document.querySelector("#hedelmajahti-seuraava");
const tehtavaTeksti = document.querySelector("#hedelmajahti-tehtava");
const pisteetTeksti = document.querySelector("#hedelmajahti-pisteet");
const lopputulos = document.querySelector("#hedelmajahti-lopputulos");
const tulosTeksti = document.querySelector("#hedelmajahti-tulos");
const uudelleenPainike = document.querySelector("#hedelmajahti-uudelleen");
const tehtavaAlue = document.querySelector(".hedelmajahti-tehtava");

// Pelin muuttujien alustukset
let kirjaimet = [];
let valitutKirjaimet = [];
let tehtavat = [];
let nykyinenTehtava = 0;
let pisteet = 0;
let ensimmainenYritys = true;

// Pelissä käytettävät hedelmät
const hedelmat = [
  { nimi: "apple", emoji: "🍎" },
  { nimi: "banana", emoji: "🍌" },
  { nimi: "orange", emoji: "🍊" },
  { nimi: "pear", emoji: "🍐" },
  { nimi: "grape", emoji: "🍇" },
  { nimi: "lemon", emoji: "🍋" },
  { nimi: "strawberry", emoji: "🍓" },
  { nimi: "blueberry", emoji: "🫐" },
  { nimi: "cherry", emoji: "🍒" },
  { nimi: "peach", emoji: "🍑" },
  { nimi: "mango", emoji: "🥭" },
  { nimi: "pineapple", emoji: "🍍" },
  { nimi: "watermelon", emoji: "🍉" },
  { nimi: "kiwi", emoji: "🥝" },
  { nimi: "coconut", emoji: "🥥" }
];



// Pelin käynnistys Aloita peli-painikkeesta
aloitaPainike.addEventListener("click", aloitaPeli);

function aloitaPeli() {
  // Aloitetaan uusi pelikierros
  pisteet = 0;
  nykyinenTehtava = 0;

  // Sekoitetaan hedelmät ja otetaan 10 ensimmäistä
  tehtavat = [...hedelmat];
  tehtavat.sort(() => Math.random() - 0.5);
  tehtavat = tehtavat.slice(0, 10);

  aloitus.hidden = true;
  pelialue.hidden = false;
  lopputulos.hidden = true;
  aloitaPainike.hidden = true;
  tehtavaAlue.hidden = false;
  palaute.hidden = false;

  naytaTehtava();
}

// Näytetään nykyinen hedelmä
function naytaTehtava() {
  const hedelma = tehtavat[nykyinenTehtava];

  hedelmakuva.textContent = hedelma.emoji;

  tehtavaTeksti.textContent = `Hedelmä ${nykyinenTehtava + 1}/10`;
  pisteetTeksti.textContent = `Pisteet: ${pisteet}/10`;

  // Sekoitetaan nykyisen hedelmän kirjaimet
  kirjaimet = hedelma.nimi.toUpperCase().split("");
  kirjaimet.sort(() => Math.random() - 0.5);

  valitutKirjaimet = [];
  ensimmainenYritys = true;

  kirjainPainikkeet.hidden = false;
  seuraavaPainike.hidden = true;
  tarkistaPainike.hidden = false;
  tyhjennaPainike.hidden = false;
  palaute.textContent = "";

  naytaKirjaimet();
  naytaVastaus();
}



// Näytetään sekoitetut kirjaimet painikkeina
function naytaKirjaimet() {
  kirjainPainikkeet.innerHTML = "";

  for (let i = 0; i < kirjaimet.length; i++) {
    const painike = document.createElement("button");

    painike.type = "button";
    painike.className = "hedelmajahti-kirjain";
    painike.textContent = kirjaimet[i];

    // Piilotetaan vain valittu kirjain,
    // mutta sen paikka säilyy.
    if (valitutKirjaimet.includes(i)) {
      painike.style.visibility = "hidden";
      painike.disabled = true;
    }

    painike.addEventListener("click", function () {
      valitutKirjaimet.push(i);

      naytaKirjaimet();
      naytaVastaus();
    });

    kirjainPainikkeet.appendChild(painike);
  }
}




// Näytetään vastausruudut
function naytaVastaus() {
  vastausRuudut.innerHTML = "";

  const sananPituus = tehtavat[nykyinenTehtava].nimi.length;

  for (let i = 0; i < sananPituus; i++) {
    const ruutu = document.createElement("button");
    ruutu.type = "button";
    ruutu.className = "hedelmajahti-ruutu";
    ruutu.setAttribute("aria-label", `Kirjainpaikka ${i + 1}`); // jokaisella vastausruudulla on nimi myös silloin, kun ruutu on tyhjä.

    if (i < valitutKirjaimet.length) {
      const indeksi = valitutKirjaimet[i];
      ruutu.textContent = kirjaimet[indeksi];
      ruutu.setAttribute("aria-label", `Kirjain ${i + 1}: ${kirjaimet[indeksi]}`);  // Annetaan valitulle kirjaimelle nimi ruudunlukijaa varten

      // Palautetaan klikattu kirjain takaisin
      ruutu.addEventListener("click", function () {
        if (tarkistaPainike.hidden) {
          return;
        }

        valitutKirjaimet.splice(i, 1);

        palaute.textContent = "";
        naytaKirjaimet();
        naytaVastaus();
      });
    } else {
      ruutu.disabled = true;
    }

    vastausRuudut.appendChild(ruutu);
  }
}



// Tyhjennetään muodostettu sana
function tyhjennaVastaus() {
  valitutKirjaimet = [];

  naytaKirjaimet();
  naytaVastaus();
}

tyhjennaPainike.addEventListener("click", tyhjennaVastaus);



// Tarkistetaan muodostettu sana
function tarkistaVastaus() {
  const oikeaSana = tehtavat[nykyinenTehtava].nimi.toUpperCase();

  // Tarkistetaan, että kaikki kirjaimet on valittu
  if (valitutKirjaimet.length !== oikeaSana.length) {
    palaute.textContent = "Valitse ensin kaikki kirjaimet!";
    return;
  }

  // Muodostetaan sana valituista kirjaimista
  let vastaus = "";

  for (let i = 0; i < valitutKirjaimet.length; i++) {
    const indeksi = valitutKirjaimet[i];
    vastaus += kirjaimet[indeksi];
  }

  // Verrataan vastausta oikeaan sanaan

  if (vastaus === oikeaSana) {

    if (ensimmainenYritys) {
      pisteet++;
      palaute.textContent = "Oikein! Sait pisteen! 🎉";
    } else {
      palaute.textContent = "Oikein! 🎉";
    }

    pisteetTeksti.textContent = `Pisteet: ${pisteet}/10`;

    // Vaihdetaan painikkeet oikean vastauksen jälkeen
    tarkistaPainike.hidden = true;
    tyhjennaPainike.hidden = true;

    // Viimeisen tehtävän jälkeen siirrytään tuloksiin
    if (nykyinenTehtava === 9) {
      seuraavaPainike.textContent = "Katso tulokset";
    } else {
      seuraavaPainike.textContent = "Seuraava hedelmä";
    }

    seuraavaPainike.hidden = false;

  } else {
    ensimmainenYritys = false;
    palaute.textContent = "Väärin, yritä uudelleen!";
  }
}

// lisätään tarkista-painikkeen kuuntelija
tarkistaPainike.addEventListener("click", tarkistaVastaus);

// Siirrytään seuraavaan hedelmään
function seuraavaHedelma() {
  nykyinenTehtava++;

  if (nykyinenTehtava < 10) {
    naytaTehtava();
  } else {
    lopetaPeli();
  }
}

seuraavaPainike.addEventListener("click", seuraavaHedelma);


// Näytetään pisteet viimeisen tehtävän yhteydessä
function lopetaPeli() {
  palaute.hidden = true;
  seuraavaPainike.hidden = true;
  lopputulos.hidden = false;

  tulosTeksti.textContent = `${pisteet}/10 pistettä`;

  // Tallennetaan pisteet yhteiselle Pisteet-sivulle
  localStorage.setItem("pisteet4", String(pisteet));
}


// Poistetaan vanha tulos ja aloitetaan uusi peli
uudelleenPainike.addEventListener("click", function () {
  localStorage.removeItem("pisteet4");
  aloitaPeli();
});