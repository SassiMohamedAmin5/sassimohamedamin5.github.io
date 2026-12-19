// Personalize the message in index.html before sharing.
const screens = [...document.querySelectorAll('.screen')];
const showScreen = id => {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const envelope = document.getElementById('envelope');
const openBtn = document.getElementById('openBtn');
function openSurprise() {
  envelope.classList.add('open');
  setTimeout(() => showScreen('game'), 550);
}
openBtn.addEventListener('click', openSurprise);
envelope.addEventListener('click', openSurprise);
envelope.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') openSurprise();
});

const gameArea = document.getElementById('gameArea');
const gameStart = document.getElementById('gameStart');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const gameMessage = document.getElementById('gameMessage');
let score = 0, timeLeft = 30, spawnLoop = null, clockLoop = null, playing = false;

document.getElementById('startGame').addEventListener('click', startGame);
function startGame() {
  if (playing) return;
  score = 0; timeLeft = 30; playing = true;
  scoreEl.textContent = score; timerEl.textContent = timeLeft;
  gameMessage.textContent = '';
  gameStart.style.display = 'none';
  spawnLoop = setInterval(spawnHeart, 620);
  clockLoop = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
  for (let i = 0; i < 4; i++) setTimeout(spawnHeart, i * 180);
}
function spawnHeart() {
  if (!playing) return;
  const heart = document.createElement('button');
  heart.className = 'falling-heart';
  heart.type = 'button';
  heart.textContent = ['♥', '♡', '💗'][Math.floor(Math.random() * 3)];
  heart.setAttribute('aria-label', 'Catch heart');
  const size = 24 + Math.random() * 18;
  heart.style.left = `${Math.random() * Math.max(5, gameArea.clientWidth - 55)}px`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${2.7 + Math.random() * 1.2}s`;
  heart.addEventListener('click', () => {
    if (!playing || heart.dataset.caught) return;
    heart.dataset.caught = 'yes';
    score++;
    scoreEl.textContent = score;
    heart.textContent = '✨';
    heart.style.pointerEvents = 'none';
    heart.style.animationPlayState = 'paused';
    heart.style.transform = 'scale(1.7)';
    heart.style.opacity = '0';
    setTimeout(() => heart.remove(), 180);
    if (score >= 10) finishGame(true);
  });
  gameArea.appendChild(heart);
  setTimeout(() => heart.remove(), 4300);
}
function endGame() {
  if (score >= 10) return finishGame(true);
  finishGame(false);
}
function finishGame(won) {
  playing = false;
  clearInterval(spawnLoop); clearInterval(clockLoop);
  gameArea.querySelectorAll('.falling-heart').forEach(h => h.remove());
  if (won) {
    gameMessage.textContent = 'You caught them all… and they are all yours. ❤️';
    setTimeout(() => showScreen('letter'), 1500);
  } else {
    gameMessage.textContent = 'So close! Every heart is still yours. Try again?';
    gameStart.style.display = 'flex';
    document.getElementById('startGame').textContent = 'Play again';
  }
}

document.getElementById('memoriesBtn').addEventListener('click', () => showScreen('final'));
document.getElementById('againBtn').addEventListener('click', () => {
  score = 0; timeLeft = 30; scoreEl.textContent = '0'; timerEl.textContent = '30';
  gameStart.style.display = 'flex';
  document.getElementById('startGame').textContent = "Let's play";
  showScreen('welcome');
});

const toast = document.getElementById('toast');
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 1800);
}

// A few gentle floating hearts in the background.
function ambientHeart() {
  const heart = document.createElement('span');
  heart.textContent = Math.random() > .5 ? '♡' : '♥';
  heart.style.cssText = `position:fixed;left:${Math.random()*100}vw;bottom:-30px;color:#ff9cbd;opacity:.35;font-size:${12+Math.random()*18}px;pointer-events:none;z-index:0;animation:ambientRise ${7+Math.random()*5}s linear forwards`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}
const ambientStyle = document.createElement('style');
ambientStyle.textContent = '@keyframes ambientRise{to{transform:translateY(-110vh) rotate(35deg);opacity:0}}';
document.head.appendChild(ambientStyle);
setInterval(ambientHeart, 900);
