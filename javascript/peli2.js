// Tunnepolku - peli 2

// HTML-elementtien hakeminen

const aloitaNappi = document.querySelector("#aloitaNappi");
const kysymysAlue = document.querySelector("#kysymys");
const kysymysNumero = document.querySelector("#kysymysNumero");
const tunnekuva = document.querySelector("#tunnekuva");
const vastausPalaute = document.querySelector("#vastausPalaute");
const vastausVaihtoehdot = document.querySelector("#vastausVaihtoehdot");
const seuraavaNappi = document.querySelector("#seuraavaNappi");
const pelinPisteet = document.querySelector("#pelinPisteet");
const pisteet = document.querySelector("#pisteet");
const pelaaUudelleen = document.querySelector("#pelaaUudelleen");

// Pelin kysymykset

const kysymykset = [
    {
        tunne: "Iloinen",
        oikeaVastaus: "Happy",
        vaihtoehdot: ["Sad", "Angry", "Happy"],
        kuva: "../media/peli2/yamu_jay-ai-generated-9233075.jpg"
        
    },

    {
        tunne: "Surullinen",
        oikeaVastaus: "Sad",
        vaihtoehdot: ["Sad", "Excited", "Calm"],
        kuva: "../media/peli2/devine_creations-little-8797361.jpg"
    },

      {
        tunne: "Yllättynyt",
        oikeaVastaus: "Surprised",
        vaihtoehdot: ["Bored", "Surprised", "Tired"],
        kuva: "../media/peli2/kiberstalker-girl-9275190.jpg"
    },
    {
        tunne: "Väsynyt",
        oikeaVastaus: "Tired",
        vaihtoehdot: ["Confused", "Angry", "Tired"],
        kuva: "../media/peli2/tylijura-ai-generated-8502615.jpg"
    },
    {
        tunne: "Innostunut",
        oikeaVastaus: "Excited",
        vaihtoehdot: ["Calm", "Excited", "Sad"],
        kuva: "../media/peli2/kalsstockmedia-ai-generated-8586911.jpg"
    },
    {
        tunne: "Itsevarma",
        oikeaVastaus: "Confident",
        vaihtoehdot: ["Confident", "Happy", "Curious"],
        kuva: "../media/peli2/sammino-boxing-8037042.jpg"
    },
    {
        tunne: "Tylsistynyt",
        oikeaVastaus: "Bored",
        vaihtoehdot: ["Bored", "Tired", "Surprised"],
        kuva: "../media/peli2/saydung-girl-6024567.jpg"
    },
    {
        tunne: "Rauhallinen",
        oikeaVastaus: "Calm",
        vaihtoehdot: ["Angry", "Curious", "Calm"],
        kuva: "../media/peli2/tylijura-ai-generated-8650053.jpg"
    },
    {
        tunne: "Vihainen",
        oikeaVastaus: "Angry",
        vaihtoehdot: ["Excited", "Bored", "Angry"],
        kuva: "../media/peli2/tylijura-ai-generated-9134373_1920.jpg"
    },
    {
        tunne: "Utelias",
        oikeaVastaus: "Curious",
        vaihtoehdot: ["Curious", "Tired", "Bored"],
        kuva: "../media/peli2/alexas_fotos-nose-wise-2053642_1920.jpg"
    }

];

// Pelin muuttujat

let nykyinenKysymys = 0;
let pisteetYhteensa = 0;
let vastattu = false;

// Pelin aloittaminen

function aloitaPeli () {
    aloitaNappi.hidden = true;
    kysymysAlue.hidden = false;
    naytaKysymys();
}

// Kysymyksen näyttäminen

function naytaKysymys() {

    vastattu = false;
    seuraavaNappi.hidden = true;

    const kysymysTiedot = kysymykset[nykyinenKysymys];

    kysymysNumero.textContent = (nykyinenKysymys + 1) + ". kysymys";

    tunnekuva.src = kysymysTiedot.kuva;

    tunnekuva.alt = kysymysTiedot.tunne;

    vastausPalaute.textContent = "";

    vastausVaihtoehdot.innerHTML = "";

    kysymysTiedot.vaihtoehdot.forEach(function(vaihtoehto) {

        const nappi = document.createElement("button");

        nappi.textContent = vaihtoehto;

        nappi.classList.add("vastaus");

        nappi.addEventListener("click", function() {
        tarkistaVastaus(vaihtoehto);
        });

vastausVaihtoehdot.appendChild(nappi);
    });
}

// Pelaajan vastaus tarkistetaan

function tarkistaVastaus(vastaus) {

    // Yhdestä kysymyksestä voi saada pisteen vain kerran.
    if (vastattu) return;
    vastattu = true;

    const kysymysTiedot = kysymykset[nykyinenKysymys];

    // Poistetaan käytöstä kaikki vastausnapit

    vastausVaihtoehdot.querySelectorAll("button").forEach(function(nappi) {

        nappi.disabled = true;

        // Oikean vastausksen väri muuttuu vihreäksi

        if (nappi.textContent === kysymysTiedot.oikeaVastaus) {
            nappi.classList.add("oikea");
        }

        // Väärän vastausksen väri muuttuu punaiseksi

        if (nappi.textContent === vastaus && vastaus !== kysymysTiedot.oikeaVastaus) {
            nappi.classList.add("vaarin");
        }

    });

    // Näytetään vastauksen menikö vastaus oikein vai väärin

    if (vastaus === kysymysTiedot.oikeaVastaus) {

        vastausPalaute.textContent = "Hyvä, oikein! " + kysymysTiedot.oikeaVastaus + " = " + kysymysTiedot.tunne + ".";

        pisteetYhteensa++;

    } else {

        vastausPalaute.textContent = "Väärin, oikea vastaus on " + kysymysTiedot.oikeaVastaus + " = " + kysymysTiedot.tunne + ".";

    }

    seuraavaNappi.hidden = false;

}

// Aloita peli napin toiminto

aloitaNappi.addEventListener("click", aloitaPeli);

// Seuraavaan kysymykseen meneminen

seuraavaNappi.addEventListener("click", function() {

    if (!vastattu) return;
    vastattu = false;

        nykyinenKysymys++;

    if (nykyinenKysymys < kysymykset.length) {

        naytaKysymys();
        seuraavaNappi.hidden = true;

    } else {

        kysymysAlue.hidden = true;
        pelinPisteet.hidden = false;

        pisteet.textContent = pisteetYhteensa + "/" + kysymykset.length + " pistettä";

        // Yhteinen Pisteet-sivu lukee Peli2:n tuloksen tällä avaimella.
        localStorage.setItem("pisteet2", String(pisteetYhteensa));

    }

}); // Seuraavan kysymyksen näyttäminen loppuu tähän


// Jos haluaa pelata peliä uudelleen
pelaaUudelleen.addEventListener("click", function() {

    // Poistetaan vain tämän pelin edellinen tulos.
    localStorage.removeItem("pisteet2");

    nykyinenKysymys = 0;
    pisteetYhteensa = 0;

    pelinPisteet.hidden = true;
    kysymysAlue.hidden = false;
    seuraavaNappi.hidden = true;

    naytaKysymys();

}); 