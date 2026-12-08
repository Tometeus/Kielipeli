// /*
//  * Lainattu osuus alkaa. Tania Rascia, JavaScript Memory Game (MIT).
//  * https://github.com/taniarascia/memory/tree/4c991ddb6b7db2f72945b09d9c8e82af6356482b
//  * Copyright (c) 2018 Tania Rascia. Lisenssiteksti: peli3-LICENSE.
//  * Kielipelin muutokset on merkitty erikseen.
//  */

// /* Alkuperäinen kuvakorttilista. Tätä koodia ei käytetä Kielipelissä.
// const cardsArray = [{
//     'name': 'shell',
//     'img': 'img/blueshell.png',
//   },
//   {
//     'name': 'star',
//     'img': 'img/star.png',
//   },
//   {
//     'name': 'bobomb',
//     'img': 'img/bobomb.png',
//   },
//   {
//     'name': 'mario',
//     'img': 'img/mario.png',
//   },
//   {
//     'name': 'luigi',
//     'img': 'img/luigi.png',
//   },
//   {
//     'name': 'peach',
//     'img': 'img/peach.png',
//   },
//   {
//     'name': '1up',
//     'img': 'img/1up.png',
//   },
//   {
//     'name': 'mushroom',
//     'img': 'img/mushroom.png',
//   },
//   {
//     'name': 'thwomp',
//     'img': 'img/thwomp.png',
//   },
//   {
//     'name': 'bulletbill',
//     'img': 'img/bulletbill.png',
//   },
//   {
//     'name': 'coin',
//     'img': 'img/coin.png',
//   },
//   {
//     'name': 'goomba',
//     'img': 'img/goomba.png',
//   },
// ];

// */

// // Kielipelin muutos: kymmenen numerokorttia korvaa kuvakortit.
// // Alla oleva alkuperäinen logiikka monistaa listan 20 kortiksi.
// const cardsArray = Array.from({ length: 10 }, (_, number) => ({
//   name: String(number),
// }));

// const gameGrid = cardsArray
//   .concat(cardsArray)
//   .sort(() => 0.5 - Math.random());

// let firstGuess = '';
// let secondGuess = '';
// let count = 0;
// let previousTarget = null;
// let delay = 1200;

// const game = document.getElementById('game');
// const grid = document.createElement('section');
// grid.setAttribute('class', 'grid');
// game.appendChild(grid);

// gameGrid.forEach(item => {
//   // Alkuperäinen kuvan kenttä. Tätä riviä ei käytetä Kielipelissä.
//   // const { name, img } = item;

//   // Kielipelin muutos: kortin tunnisteeksi riittää numero merkkijonona.
//   const { name } = item;

//   const card = document.createElement('div');
//   card.classList.add('card');
//   card.dataset.name = name;

//   const front = document.createElement('div');
//   front.classList.add('front');

//   const back = document.createElement('div');
//   back.classList.add('back');
//   // Alkuperäinen kortin kuvan asetus. Tätä riviä ei käytetä Kielipelissä.
//   // back.style.backgroundImage = `url(${img})`;

//   // Kielipelin muutos: näytä numero tekstinä kuvan sijaan.
//   back.textContent = name;

//   grid.appendChild(card);
//   card.appendChild(front);
//   card.appendChild(back);
// });

// const match = () => {
//   const selected = document.querySelectorAll('.selected');
//   selected.forEach(card => {
//     card.classList.add('match');
//   });
// };

// const resetGuesses = () => {
//   firstGuess = '';
//   secondGuess = '';
//   count = 0;
//   previousTarget = null;

//   var selected = document.querySelectorAll('.selected');
//   selected.forEach(card => {
//     card.classList.remove('selected');
//   });
// };

// grid.addEventListener('click', event => {

//   const clicked = event.target;

//   if (
//     clicked.nodeName === 'SECTION' ||
//     clicked === previousTarget ||
//     clicked.parentNode.classList.contains('selected') ||
//     clicked.parentNode.classList.contains('match')
//   ) {
//     return;
//   }

//   if (count < 2) {
//     count++;
//     if (count === 1) {
//       firstGuess = clicked.parentNode.dataset.name;
//       console.log(firstGuess);
//       clicked.parentNode.classList.add('selected');
//     } else {
//       secondGuess = clicked.parentNode.dataset.name;
//       console.log(secondGuess);
//       clicked.parentNode.classList.add('selected');
//     }

//     if (firstGuess && secondGuess) {
//       if (firstGuess === secondGuess) {
//         setTimeout(match, delay);
//       }
//       setTimeout(resetGuesses, delay);
//     }
//     previousTarget = clicked;
//   }

// });

// /* Tania Rascialta lainattu osuus päättyy. */

// Numeromuistipelin muokattu versio alla. Yllä oleva koodi on säilytetty alkuperäisen koodin kunnioittamiseksi.
const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const game = document.getElementById('game');
const answerArea = document.querySelector('.vastausalue');
const wordButtons = [];

// Aloitusnäkymä ja parin löytyessä näytettävä ohje.
const instructions = document.getElementById('peliohjeet');
const playArea = document.getElementById('pelialue');
const startButton = document.getElementById('aloita-peli');
const wordInstruction = document.getElementById('sanavalintaohje');

// Pisteiden ja käsiteltyjen parien laskeminen erikseen.
const scoreText = document.getElementById('pelikerran-pisteet');
const progressDots = document.querySelectorAll('.etenemispalkki span');
const result = document.getElementById('pelin-lopputulos');
const resultScore = document.getElementById('lopputuloksen-pisteet');
const restartButton = document.getElementById('aloita-alusta');
const playAgainButton = document.getElementById('pelaa-uudelleen');

const soundButton = document.getElementById('pelin-aanet');
const soundEffects = {
  click: { notes: [410], type: 'sine', duration: 0.035 },
  pairCorrect: { notes: [660], type: 'sine', duration: 0.14 },
  pairWrong: { notes: [155], type: 'sine', duration: 0.07 },
  wordCorrect: { notes: [392, 523, 659], type: 'sine', duration: 0.1 },
  wordWrong: { notes: [280, 220], type: 'triangle', duration: 0.07 },
};
let soundEnabled = true;
let audioContext;
let audioOutput;
const grid = document.createElement('section');
grid.classList.add('grid');
game.appendChild(grid);

let points = 0;
let answeredPairs = 0;
let feedbackTimer;

let firstCard = null;
let secondCard = null;
let correctWord = null;
let gameState = 'waiting';

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const savedItem = items[index];
    items[index] = items[randomIndex];
    items[randomIndex] = savedItem;
  }
}

soundButton.addEventListener('click', function () {
  soundEnabled = !soundEnabled;
  soundButton.setAttribute('aria-pressed', String(soundEnabled));
  if (audioOutput) {
    audioOutput.gain.value = Number(soundEnabled);
  }
  if (soundEnabled) {
    playSound('click');
  }
});

async function playSound(effect, delay = 0) {
  if (!soundEnabled || !window.AudioContext) {
    return;
  }

  try {
    if (!audioContext) {
      audioContext = new window.AudioContext();
      audioOutput = audioContext.createGain();
      audioOutput.connect(audioContext.destination);
    }
    if (audioContext.state !== 'running') {
      await audioContext.resume();
    }
    if (!soundEnabled) {
      return;
    }

    let startTime = audioContext.currentTime + delay;
    if (effect === 'card') {
      playCardRustle(startTime);
      return;
    }

    const sound = soundEffects[effect];
    for (const frequency of sound.notes) {
      const tone = audioContext.createOscillator();
      const volume = audioContext.createGain();
      tone.type = sound.type;
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0, startTime);
      volume.gain.linearRampToValueAtTime(0.045, startTime + 0.008);
      volume.gain.linearRampToValueAtTime(0, startTime + sound.duration);
      tone.connect(volume);
      volume.connect(audioOutput);
      tone.start(startTime);
      tone.stop(startTime + sound.duration);
      startTime += sound.duration + 0.02;
    }
  } catch (error) {
    console.warn('Pelin ääntä ei voitu toistaa.', error);
  }
}

function playCardRustle(startTime) {
  const sampleRate = audioContext.sampleRate;
  const buffer = audioContext.createBuffer(1, Math.round(sampleRate * 0.1), sampleRate);
  const samples = buffer.getChannelData(0);

  for (let index = 0; index < samples.length; index++) {
    const envelope = Math.sin(Math.PI * index / samples.length);
    samples[index] = (Math.random() * 2 - 1) * envelope * 0.18;
  }

  const rustle = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  rustle.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = 1400 + Math.random() * 450;
  rustle.connect(filter);
  filter.connect(audioOutput);
  rustle.start(startTime);
}

// Ensimmäinen kierros alkaa, kun pelaaja on lukenut ohjeet.
startButton.addEventListener('click', function () {
  playSound('click');
  startGame();
  instructions.hidden = true;
  playArea.hidden = false;
  playArea.focus();
});
restartButton.addEventListener('click', function () {
  if (window.confirm('Hylätäänkö nykyinen pelikerta?')) {
    startNewRound();
  }
});
playAgainButton.addEventListener('click', startNewRound);

// Tallennetun tuloksen poistaminen, kun pelaaja aloittaa uuden kierroksen.
function startNewRound() {
  playSound('click');
  try {
    localStorage.removeItem("pisteet3");
  } catch (error) {
    console.warn("Pelitulosta ei voitu poistaa.", error);
  }
  startGame();
}

function startGame() {
  clearTimeout(feedbackTimer);
  points = 0;
  answeredPairs = 0;
  firstCard = null;
  secondCard = null;
  correctWord = null;
  gameState = 'cards';
  scoreText.textContent = 'Pisteet: 0/' + numberWords.length;
  result.hidden = true;
  restartButton.hidden = false;
  grid.hidden = false;
  grid.textContent = '';
  clearWordInstruction();
  answerArea.textContent = '';
  wordButtons.length = 0;

  for (let index = 0; index < progressDots.length; index++) {
    const dot = progressDots[index];
    dot.classList.remove('oikein');
    dot.classList.remove('vaarin');
    dot.textContent = '';
    dot.setAttribute('role', 'img');
    dot.setAttribute('aria-label', 'Vastaus ' + (index + 1) + ': odottaa');
  }

  const cardNumbers = [];
  for (let number = 0; number < numberWords.length; number++) {
    cardNumbers.push(number, number);
  }
  shuffle(cardNumbers);

  const shuffledWords = numberWords.slice();
  shuffle(shuffledWords);
  answerArea.removeAttribute('aria-hidden');
  answerArea.lang = 'en';
  for (let index = 0; index < shuffledWords.length; index++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = shuffledWords[index];
    button.disabled = true;
    button.addEventListener('click', answerWord);
    answerArea.appendChild(button);
    wordButtons.push(button);
  }

  for (const number of cardNumbers) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.name = number;

    const front = document.createElement('div');
    front.classList.add('front');
    front.textContent = '?';
    const back = document.createElement('div');
    back.classList.add('back');
    back.textContent = number;

    card.appendChild(front);
    card.appendChild(back);
    grid.appendChild(card);
    card.addEventListener('click', selectCard);
  }
}

function selectCard(event) {
  const card = event.currentTarget;
  if (gameState !== 'cards' || card === firstCard || card.classList.contains('match')) {
    return;
  }

  card.classList.add('selected');
  playSound('card');
  if (firstCard === null) {
    firstCard = card;
    return;
  }

  secondCard = card;
  if (firstCard.dataset.name === secondCard.dataset.name) {
    playSound('pairCorrect', 0.1);
    gameState = 'words';
    // Ohjeen näyttäminen sanalistalla, kun sama numero on löytynyt kahdesti.
    wordInstruction.textContent = 'Löysit parin! Valitse listalta saman numeron nimi englanniksi.';
    for (const button of wordButtons) {
      if (!button.classList.contains('oikein')) {
        button.disabled = false;
      }
      if (button.textContent === numberWords[firstCard.dataset.name]) {
        correctWord = button;
      }
    }
  } else {
    gameState = 'feedback';
    playSound('pairWrong', 0.1);
    feedbackTimer = setTimeout(function () {
      continueGame();
      playSound('card');
    }, 1200);
  }
}

function answerWord(event) {
  if (gameState !== 'words' || event.currentTarget.disabled) {
    return;
  }

  gameState = 'feedback';
  const chosenWord = event.currentTarget;
  playSound('click');
  for (const button of wordButtons) {
    button.disabled = true;
  }

  // Jokainen sanavastaus täyttää yhden pallon. Vain oikea vastaus antaa pisteen.
  const dot = progressDots[answeredPairs];
  answeredPairs++;
    if (chosenWord === correctWord) {
    playSound('wordCorrect', 0.06);
    wordInstruction.textContent = 'Oikein!';
    wordInstruction.classList.add('oikein');
    points++;
    correctWord.classList.add('oikein');
    dot.classList.add('oikein');
    dot.textContent = '✓';
    dot.setAttribute('aria-label', 'Vastaus ' + answeredPairs + ': oikein');
  } else {
    playSound('wordWrong', 0.06);
    wordInstruction.textContent = 'Väärin. Oikea sana on korostettu.';
    wordInstruction.classList.add('vaarin');
    chosenWord.classList.add('vaarin');
    dot.classList.add('vaarin');
    dot.textContent = '×';
    dot.setAttribute('aria-label', 'Vastaus ' + answeredPairs + ': väärin');
  }
  scoreText.textContent = 'Pisteet: ' + points + '/' + numberWords.length;

  correctWord.classList.add('korostus');
  feedbackTimer = setTimeout(function () {
    correctWord.classList.remove('korostus');
    chosenWord.classList.remove('vaarin');
    clearWordInstruction();
    firstCard.classList.add('match');
    secondCard.classList.add('match');
    continueGame();
    if (answeredPairs === numberWords.length) {
      showResult();
    }
  }, 2000);
}

function clearWordInstruction() {
  wordInstruction.classList.remove('oikein', 'vaarin');
  wordInstruction.textContent = '';
}

function continueGame() {
  firstCard.classList.remove('selected');
  secondCard.classList.remove('selected');
  firstCard = null;
  secondCard = null;
  correctWord = null;
  gameState = 'cards';
}

// Viimeisen palautteen jälkeen tulokset näytetään ja sanat paljastetaan.
function showResult() {
  gameState = 'finished';
  grid.hidden = true;
  restartButton.hidden = true;
  resultScore.textContent = 'Sait ' + points + '/' + numberWords.length + ' pistettä.';
  result.hidden = false;

  for (const button of wordButtons) {
    const number = numberWords.indexOf(button.textContent);
    button.textContent = number + ' - ' + button.textContent;
  }
  resultScore.focus();

  // Valmiin pelikerran tallennus Pisteet-sivun avaimella.
  try {
    localStorage.setItem("pisteet3", String(points));
  } catch (error) {
    console.warn("Pelitulosta ei voitu tallentaa.", error);
  }
}
