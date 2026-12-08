// Tehtävät
// Tehtäväkuvissa on käytetty tekoälyä.
const tehtavat = [
  {
    lause: "This is a ___.",
    suomennos: "Tämä on kissa.",
    vaihtoehdot: ["cat", "dog", "fish"],
    vastaus: "cat",
    kuva: "../media/lausepeli/kissa.png",
    kuvaus: "Kissa"
  },
  {
    lause: "The sun is ___.",
    suomennos: "Aurinko on keltainen.",
    vaihtoehdot: ["blue", "yellow", "green"],
    vastaus: "yellow",
    kuva: "../media/lausepeli/aurinko.png",
    kuvaus: "Keltainen aurinko"
  },
  {
    lause: "I have ___ apples.",
    suomennos: "Minulla on kaksi omenaa.",
    vaihtoehdot: ["five", "ten", "two"],
    vastaus: "two",
    kuva: "../media/lausepeli/omenat.png",
    kuvaus: "Kaksi omenaa"
  },
  {
    lause: "I ___ happy.",
    suomennos: "Olen iloinen.",
    vaihtoehdot: ["am", "is", "are"],
    vastaus: "am",
    kuva: "../media/lausepeli/iloinen.png",
    kuvaus: "Iloinen lapsi"
  },
  {
    lause: "This is my ___.",
    suomennos: "Tämä on äitini.",
    vaihtoehdot: ["father", "mother", "brother"],
    vastaus: "mother",
    kuva: "../media/lausepeli/aiti.png",
    kuvaus: "Lapsi ja äiti"
  },
  {
    lause: "I like ___.",
    suomennos: "Pidän leivästä.",
    vaihtoehdot: ["milk", "water", "bread"],
    vastaus: "bread",
    kuva: "../media/lausepeli/leipa.png",
    kuvaus: "Leipä"
  },
  {
    lause: "My ball is ___.",
    suomennos: "Palloni on punainen.",
    vaihtoehdot: ["red", "black", "white"],
    vastaus: "red",
    kuva: "../media/lausepeli/pallo.png",
    kuvaus: "Punainen pallo"
  },
  {
    lause: "A bird can ___.",
    suomennos: "Lintu osaa lentää.",
    vaihtoehdot: ["swim", "fly", "run"],
    vastaus: "fly",
    kuva: "../media/lausepeli/lintu.png",
    kuvaus: "Lentävä lintu"
  },
  {
    lause: "I have two ___.",
    suomennos: "Minulla on kaksi silmää.",
    vaihtoehdot: ["noses", "mouths", "eyes"],
    vastaus: "eyes",
    kuva: "../media/lausepeli/silmat.png",
    kuvaus: "Kaksi silmää"
  },
  {
    lause: "Good ___!",
    suomennos: "Hyvää huomenta!",
    vaihtoehdot: ["morning", "night", "bye"],
    vastaus: "morning",
    kuva: "../media/lausepeli/aamu.png",
    kuvaus: "Aurinko nousee"
  }
];

// HTML-elementit
const aloitus = document.querySelector("#aloitus");
const aloitaPainike = document.querySelector("#aloita");
const pelialue = document.querySelector("#pelialue");
const tehtavanNumeroElementti = document.querySelector("#tehtavan-numero");
const suomennosElementti = document.querySelector("#suomennos");
const lauseElementti = document.querySelector("#lause");
const kuvaElementti = document.querySelector("#tehtavan-kuva");
const vastauspainikkeet = document.querySelectorAll("#vaihtoehdot button");
const palauteElementti = document.querySelector("#palaute");
const seuraavaPainike = document.querySelector("#seuraava");
const pisteetElementti = document.querySelector("#pisteet");
const uudelleenPainike = document.querySelector("#pelaa-uudelleen");

let tehtavanNumero = 0;
let pisteet = 0;

function aloitaPeli() {
  tehtavanNumero = 0;
  pisteet = 0;
  pisteetElementti.hidden = true;
  pisteetElementti.textContent = `Pisteet: 0 / ${tehtavat.length}`;

  aloitus.hidden = true;
  uudelleenPainike.hidden = true;
  pelialue.hidden = false;
  naytaTehtava();
}

function naytaTehtava() {
  const tehtava = tehtavat[tehtavanNumero];

  tehtavanNumeroElementti.textContent =
    `Tehtävä ${tehtavanNumero + 1} / ${tehtavat.length}`;
  suomennosElementti.textContent = tehtava.suomennos;
  lauseElementti.textContent = tehtava.lause;
  kuvaElementti.src = tehtava.kuva;
  kuvaElementti.alt = tehtava.kuvaus;

  palauteElementti.textContent = "";
  seuraavaPainike.disabled = true;

  if (tehtavanNumero === tehtavat.length - 1) {
    seuraavaPainike.textContent = "Katso tulos";
  } else {
    seuraavaPainike.textContent = "Seuraava tehtävä";
  }

  for (let i = 0; i < vastauspainikkeet.length; i++) {
    vastauspainikkeet[i].textContent = tehtava.vaihtoehdot[i];
    vastauspainikkeet[i].disabled = false;
  }
}

function tarkistaVastaus(event) {
  const valittuPainike = event.currentTarget;
  if (valittuPainike.disabled) return;

  const tehtava = tehtavat[tehtavanNumero];

  if (valittuPainike.textContent === tehtava.vastaus) {
    pisteet++;
    palauteElementti.textContent = "Oikein! Saat yhden pisteen.";
  } else {
    palauteElementti.textContent = `Oikea sana on ${tehtava.vastaus}.`;
  }

  lauseElementti.textContent = tehtava.lause.replace("___", tehtava.vastaus);
  pisteetElementti.textContent = `Pisteet: ${pisteet} / ${tehtavat.length}`;

  // Vain yksi vastaus tehtävää kohti.
  for (const painike of vastauspainikkeet) {
    painike.disabled = true;
  }

  seuraavaPainike.disabled = false;
}

function seuraavaTehtava() {
  if (seuraavaPainike.disabled) return;

  tehtavanNumero++;

  if (tehtavanNumero < tehtavat.length) {
    naytaTehtava();
    return;
  }

  seuraavaPainike.disabled = true;
  pisteetElementti.hidden = false;
  uudelleenPainike.hidden = false;

  try {
    localStorage.setItem("pisteet1", String(pisteet));
  } catch {
    palauteElementti.textContent += " Tulosta ei voitu tallentaa.";
  }
}

// Painike events
aloitaPainike.addEventListener("click", aloitaPeli);
seuraavaPainike.addEventListener("click", seuraavaTehtava);
uudelleenPainike.addEventListener("click", function () {
  localStorage.removeItem("pisteet1");
  aloitaPeli();
});

for (const painike of vastauspainikkeet) {
  painike.addEventListener("click", tarkistaVastaus);
}

// Button - Touch & Mouse feedback.
document.querySelector("main").addEventListener("keydown", function (event) {
  if (
    event.target.tagName === "BUTTON" &&
    (event.key === "Enter" || event.key === " ")
  ) {
    event.preventDefault();
  }
});