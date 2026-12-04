const photos = Array.from({ length: 22 }, (_, index) =>
  `recursos/optimizado/${String(index + 1).padStart(2, '0')}.webp`
);

const memories = [
  { text: 'Nuestra amistad empezó con pequeñas conversaciones que sin saberlo estaban construyendo algo muy especial.', caption: 'Donde empezó todo' },
  { text: 'Cada salida contigo guarda una dosis de risas, confianza y momentos que siempre quiero repetir.', caption: 'Un día para recordar' },
  { text: 'Eres de esas personas que hacen sentir ligera la vida incluso en los días complicados.', caption: 'Tu buena energía' },
  { text: 'Esta foto guarda una de esas aventuras que solo con contarlas ya nos hacen sonreír.', caption: 'Nuestra aventura' },
  { text: 'Gracias por estar, escuchar y hacerme sentir acompañada sin tener que explicar demasiado.', caption: 'Presencia sincera' },
  { text: 'Los momentos simples contigo se volvieron mis recuerdos favoritos.', caption: 'Lo cotidiano contigo' },
  { text: 'Adoro que una conversación cualquiera pueda convertirse en una anécdota que guardamos para siempre.', caption: 'Risas compartidas' },
  { text: 'Cada fotografía demuestra que la amistad también es elegir estar, una vez tras otra.', caption: 'Elegirte siempre' },
  { text: 'Contigo aprendí que los mejores recuerdos no siempre son perfectos: simplemente se viven juntas.', caption: 'Momentos reales' },
  { text: 'Tu amistad tiene la capacidad de convertir un día normal en una hermosa memoria.', caption: 'Un día especial' },
  { text: 'Me encanta mirar hacia atrás y encontrar tu sonrisa acompañando tantos capítulos míos.', caption: 'Nuestra historia' },
  { text: 'Gracias por las confidencias, las locuras y todas las veces que supiste sacarme una sonrisa.', caption: 'Confiar en ti' },
  { text: 'Ojalá estas fotos puedan guardar siempre la alegría que sentíamos en esos instantes.', caption: 'Alegría infinita' },
  { text: 'Hay recuerdos que se vuelven tesoros; este es uno de los nuestros.', caption: 'Un tesoro de amistad' },
  { text: 'Contigo descubrí que la complicidad no necesita palabras grandes, solo momentos verdaderos.', caption: 'Complot de amistad' },
  { text: 'Cada nuevo encuentro contigo añade otra página hermosa a nuestra historia.', caption: 'Otra página bonita' },
  { text: 'Me hace feliz saber que aún nos quedan muchos planes, fotos y versiones nuestras por vivir.', caption: 'Lo que viene' },
  { text: 'Tu amistad es un regalo que agradezco en cada recuerdo que compartimos.', caption: 'Mi regalo favorito' },
  { text: 'En esta foto vive una parte de nosotros: el cariño, las travesuras y todo lo que nos une.', caption: 'Parte de nosotras' },
  { text: 'Gracias por acompañar cada etapa y hacer que incluso los cambios sean más fáciles contigo.', caption: 'Juntas en todo' },
  { text: 'No sé cuál sea nuestro próximo recuerdo, pero espero que se quede grabado igual de bonito.', caption: 'El siguiente capítulo' },
  { text: 'Porque al final, lo más importante no fue qué hicimos, sino que lo vivimos juntas.', caption: 'Nosotras' }
];

const storyPhoto = document.querySelector('#storyPhoto');
const storyText = document.querySelector('#storyText');
const photoCaption = document.querySelector('#photoCaption');
const storyPage = document.querySelector('#storyPage');
const progressLabel = document.querySelector('#progressLabel');
const progressBar = document.querySelector('#progressBar');
const previousMemory = document.querySelector('#previousMemory');
const nextMemory = document.querySelector('#nextMemory');
const storyNav = document.querySelector('.story-nav');
const storyProgress = document.querySelector('.story-progress');
const finalCollage = document.querySelector('#finalCollage');
const collageGrid = document.querySelector('#collageGrid');

let currentMemory = 0;
let isTransitioning = false;

function showMemory(index, direction = 1) {
  currentMemory = index;
  const memory = memories[index];
  const fraction = ((index + 1) / memories.length) * 100;

  storyPhoto.src = photos[index];
  storyPhoto.alt = `Recuerdo ${index + 1}: ${memory.caption}`;
  storyText.textContent = memory.text;
  photoCaption.textContent = memory.caption;
  progressLabel.textContent = `Recuerdo ${index + 1} de ${memories.length}`;
  progressBar.style.width = `${fraction}%`;

  previousMemory.disabled = index === 0;
  storyPage.classList.remove('page-enter', 'page-enter-back');
  void storyPage.offsetWidth;
  storyPage.classList.add(direction > 0 ? 'page-enter' : 'page-enter-back');
  window.setTimeout(() => {
    storyPage.classList.remove('page-enter', 'page-enter-back');
  }, 700);
}

function goToMemory(direction) {
  if (isTransitioning) return;
  isTransitioning = true;
  storyPage.classList.add(direction > 0 ? 'page-exit-next' : 'page-exit-back');

  window.setTimeout(() => {
    storyPage.classList.remove('page-exit-next', 'page-exit-back');
    if (direction > 0) {
      if (currentMemory < memories.length - 1) {
        showMemory(currentMemory + 1);
      } else {
        showFinalCollage();
      }
    } else {
      showMemory(currentMemory - 1, -1);
    }
    isTransitioning = false;
  }, 320);
}

function buildCollage() {
  collageGrid.innerHTML = '';
  photos.forEach((src, index) => {
    const item = document.createElement('figure');
    item.className = `collage-item collage-item-${(index % 8) + 1}`;
    item.style.setProperty('--delay', `${index * 55}ms`);
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Recuerdo ${index + 1}`;
    img.loading = 'lazy';
    img.decoding = 'async';
    item.appendChild(img);
    collageGrid.appendChild(item);
  });
}

function showFinalCollage() {
  storyPage.hidden = true;
  storyNav.hidden = true;
  storyProgress.hidden = true;
  finalCollage.hidden = false;
  finalCollage.classList.remove('collage-enter');
  void finalCollage.offsetWidth;
  finalCollage.classList.add('collage-enter');
  finalCollage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

nextMemory.addEventListener('click', () => goToMemory(1));
previousMemory.addEventListener('click', () => goToMemory(-1));

document.querySelector('#replayStory').addEventListener('click', () => {
  finalCollage.hidden = true;
  storyPage.hidden = false;
  storyNav.hidden = false;
  storyProgress.hidden = false;
  showMemory(0);
  document.querySelector('#historia').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

showMemory(0);
buildCollage();

document.querySelector('#openSurprise').addEventListener('click', async () => {
  document.querySelector('#historia').scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (music.paused) {
    try {
      await music.play();
      musicButton.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Sonando';
    } catch (_) {}
  }
});

const music = new Audio('recursos/Te%20Quiero.mp3');
music.preload = 'auto';
music.loop = false;

const musicButton = document.querySelector('#musicButton');
const musicLabel = document.querySelector('#musicLabel');

musicButton.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Sonando';
    } catch (_) {
      musicLabel.textContent = 'Música';
    }
  } else {
    music.pause();
    musicButton.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'Música';
  }
});

music.addEventListener('play', () => {
  musicButton.setAttribute('aria-pressed', 'true');
  musicLabel.textContent = 'Sonando';
});

music.addEventListener('pause', () => {
  musicButton.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'Música';
});
