import './style.css'

// Récupérer le prénom depuis l'URL (ex: ?name=Marie)
const urlParams = new URLSearchParams(window.location.search);
const name = urlParams.get('name') || 'toi';

// État de l'application
let noButtonEscapeCount = 0;
let hasAnswered = false;

// Créer l'interface principale
function createApp() {
  const app = document.getElementById('app')!;
  
  app.innerHTML = `
    <div class="valentine-card">
      <div class="envelope">
        <div class="heart-icon">💕</div>
        <h1 class="title">Hey ${name}...</h1>
        <p class="question">Veux-tu être ma Valentine ?</p>
        <div class="hearts-decoration">
          <span>💗</span><span>💖</span><span>💗</span>
        </div>
        <div class="buttons">
          <button id="yes-btn" class="btn btn-yes">
            <span class="btn-text">Oui ! 💝</span>
            <span class="btn-hearts">❤️❤️❤️</span>
          </button>
          <button id="no-btn" class="btn btn-no">Non 😢</button>
        </div>
        <p class="hint" id="hint"></p>
      </div>
    </div>
    <div id="response-screen" class="response-screen hidden">
      <div class="response-content">
        <div class="big-heart">💖</div>
        <h1 class="response-title">Yaaay ! 🎉</h1>
        <p class="response-text">Je suis tellement heureux(se) !</p>
        <p class="response-text">On va passer une super Saint-Valentin ensemble ! 💕</p>
        <div class="hearts-explosion">
          ${Array(20).fill('<span class="explosion-heart">❤️</span>').join('')}
        </div>
      </div>
    </div>
  `;

  setupEventListeners();
  startFloatingHearts();
}

// Configuration des événements
function setupEventListeners() {
  const yesBtn = document.getElementById('yes-btn')!;
  const noBtn = document.getElementById('no-btn')!;
  const hint = document.getElementById('hint')!;

  // Bouton Oui
  yesBtn.addEventListener('click', () => {
    if (hasAnswered) return;
    hasAnswered = true;
    showYesResponse();
  });

  // Bouton Non qui s'échappe
  noBtn.addEventListener('mouseenter', () => {
    if (hasAnswered) return;
    escapeButton(noBtn);
    noButtonEscapeCount++;
    updateHint(hint);
  });

  noBtn.addEventListener('click', () => {
    if (hasAnswered) return;
    escapeButton(noBtn);
    noButtonEscapeCount++;
    updateHint(hint);
  });

  // Support tactile
  noBtn.addEventListener('touchstart', (e) => {
    if (hasAnswered) return;
    e.preventDefault();
    escapeButton(noBtn);
    noButtonEscapeCount++;
    updateHint(hint);
  }, { passive: false });
}

// Faire échapper le bouton Non
function escapeButton(btn: HTMLElement) {
  const card = document.querySelector('.valentine-card')!;
  const cardRect = card.getBoundingClientRect();
  
  const maxX = cardRect.width - btn.offsetWidth - 40;
  const maxY = cardRect.height - btn.offsetHeight - 40;
  
  const randomX = Math.random() * maxX - maxX / 2;
  const randomY = Math.random() * maxY - maxY / 2;
  
  btn.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 20 - 10}deg)`;
  
  // Faire grossir le bouton Oui à chaque fois
  const yesBtn = document.getElementById('yes-btn')!;
  const currentScale = 1 + (noButtonEscapeCount * 0.1);
  yesBtn.style.transform = `scale(${Math.min(currentScale, 1.8)})`;
}

// Mettre à jour les indices humoristiques
function updateHint(hint: HTMLElement) {
  const hints = [
    "Hmm, ce bouton semble avoir des problèmes... 🤔",
    "Tu es sûr(e) de vouloir appuyer là ? 😏",
    "Le bouton Oui est plus joli, non ? 💕",
    "Ce bouton est timide apparemment... 🙈",
    "Allez, dis oui ! 🥺",
    "Je crois que c'est un signe ! ✨",
    "Le bouton Non ne veut pas de toi 😂",
    "Regarde comme le Oui est beau ! 💝"
  ];
  
  hint.textContent = hints[Math.min(noButtonEscapeCount - 1, hints.length - 1)];
  hint.classList.add('show');
}

// Afficher la réponse positive
function showYesResponse() {
  const card = document.querySelector('.valentine-card')!;
  const responseScreen = document.getElementById('response-screen')!;
  
  card.classList.add('fade-out');
  
  setTimeout(() => {
    responseScreen.classList.remove('hidden');
    responseScreen.classList.add('show');
    launchConfetti();
    startHeartExplosion();
  }, 500);
}

// Animation des cœurs flottants en arrière-plan
function startFloatingHearts() {
  const container = document.getElementById('hearts-container')!;
  const hearts = ['❤️', '💕', '💗', '💖', '💝', '💘', '💓', '💞'];
  
  setInterval(() => {
    if (document.querySelectorAll('.floating-heart').length > 30) return;
    
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.opacity = (Math.random() * 0.5 + 0.3).toString();
    
    container.appendChild(heart);
    
    setTimeout(() => heart.remove(), 7000);
  }, 300);
}

// Lancer les confettis
function launchConfetti() {
  const container = document.getElementById('confetti-container')!;
  const colors = ['#ff6b6b', '#ff8787', '#ffa8a8', '#ffc9c9', '#ffe3e3', '#ff69b4', '#ff1493'];
  
  for (let i = 0; i < 150; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      
      // Forme aléatoire
      if (Math.random() > 0.5) {
        confetti.style.borderRadius = '50%';
      }
      
      container.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 5000);
    }, i * 20);
  }
}

// Animation explosion de cœurs
function startHeartExplosion() {
  const hearts = document.querySelectorAll('.explosion-heart');
  hearts.forEach((heart, i) => {
    const el = heart as HTMLElement;
    const angle = (i / hearts.length) * 360;
    const distance = 100 + Math.random() * 100;
    const x = Math.cos(angle * Math.PI / 180) * distance;
    const y = Math.sin(angle * Math.PI / 180) * distance;
    
    el.style.setProperty('--x', x + 'px');
    el.style.setProperty('--y', y + 'px');
    el.style.animationDelay = (i * 0.05) + 's';
  });
}

// Démarrer l'application
createApp();

