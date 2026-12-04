const gallery = document.querySelector('#gallery');
const photoDialog = document.querySelector('#photoDialog');
const dialogImage = document.querySelector('#dialogImage');
const dialogClose = document.querySelector('#dialogClose');

const photos = Array.from({ length: 22 }, (_, index) =>
  `recursos/optimizado/${String(index + 1).padStart(2, '0')}.webp`
);

photos.forEach((src, index) => {
  const button = document.createElement('button');
  button.className = 'memory';
  button.type = 'button';
  button.setAttribute('aria-label', `Ampliar recuerdo ${index + 1}`);

  const image = document.createElement('img');
  image.src = src;
  image.alt = `Recuerdo ${index + 1}`;
  image.loading = index < 4 ? 'eager' : 'lazy';
  image.decoding = 'async';

  button.appendChild(image);
  button.addEventListener('click', () => {
    dialogImage.src = src;
    dialogImage.alt = `Recuerdo ${index + 1}`;
    if (typeof photoDialog.showModal === 'function') {
      photoDialog.showModal();
    } else {
      photoDialog.setAttribute('open', '');
    }
  });
  gallery.appendChild(button);
});

dialogClose.addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('click', (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

document.querySelector('#openSurprise').addEventListener('click', () => {
  document.querySelector('#recuerdo').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const musicButton = document.querySelector('#musicButton');
const musicLabel = document.querySelector('#musicLabel');
let audioContext;
let melodyTimer;
let isPlaying = false;

function playMelody() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') audioContext.resume();

  const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0];
  let step = 0;

  const ring = () => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = 'sine';
    oscillator.frequency.value = notes[step % notes.length];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.58);
    step += 1;
  };

  ring();
  melodyTimer = window.setInterval(ring, 620);
}

function stopMelody() {
  window.clearInterval(melodyTimer);
  melodyTimer = undefined;
  if (audioContext) audioContext.suspend();
}

musicButton.addEventListener('click', () => {
  if (!isPlaying) {
    playMelody();
    isPlaying = true;
    musicButton.setAttribute('aria-pressed', 'true');
    musicLabel.textContent = 'Sonando';
  } else {
    stopMelody();
    isPlaying = false;
    musicButton.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'Música';
  }
});
