/* ============ GAME DATA ============ */
const games = [
  { id: 'snake', title: 'Snake Classic', cat: 'arcade', icon: 'fa-snake', color: 'linear-gradient(135deg,#00f5a0,#00d4ff)', rating: 4.8, plays: '12.5K', tag: 'hot' },
  { id: 'tictactoe', title: 'Tic Tac Toe', cat: 'classic', icon: 'fa-times', color: 'linear-gradient(135deg,#ff006e,#ffbe0b)', rating: 4.5, plays: '8.2K', tag: 'top' },
  { id: 'memory', title: 'Memory Match', cat: 'puzzle', icon: 'fa-brain', color: 'linear-gradient(135deg,#6c5ce7,#a29bfe)', rating: 4.7, plays: '9.8K', tag: '' },
  { id: 'flappy', title: 'Flappy Bird', cat: 'arcade', icon: 'fa-dove', color: 'linear-gradient(135deg,#ffbe0b,#fb5607)', rating: 4.9, plays: '25.1K', tag: 'hot' },
  { id: 'breakout', title: 'Brick Breaker', cat: 'arcade', icon: 'fa-cubes', color: 'linear-gradient(135deg,#ff006e,#8338ec)', rating: 4.6, plays: '7.3K', tag: 'new' },
  { id: 'pong', title: 'Pong Master', cat: 'sports', icon: 'fa-table-tennis-paddle-ball', color: 'linear-gradient(135deg,#00d4ff,#0077b6)', rating: 4.4, plays: '5.1K', tag: '' },
  { id: 'racer', title: 'Speed Racer', cat: 'racing', icon: 'fa-car-side', color: 'linear-gradient(135deg,#fb5607,#ff006e)', rating: 4.8, plays: '18.7K', tag: 'hot' },
  { id: 'shooter', title: 'Space Shooter', cat: 'shooting', icon: 'fa-rocket', color: 'linear-gradient(135deg,#3a0ca3,#7209b7)', rating: 4.9, plays: '22.3K', tag: 'top' },
  { id: 'puzzle15', title: '15 Puzzle', cat: 'puzzle', icon: 'fa-th', color: 'linear-gradient(135deg,#06ffa5,#3a86ff)', rating: 4.3, plays: '4.6K', tag: 'new' },
  { id: 'rps', title: 'Rock Paper Scissors', cat: 'classic', icon: 'fa-hand-rock', color: 'linear-gradient(135deg,#f72585,#b5179e)', rating: 4.2, plays: '6.9K', tag: '' },
  { id: 'whack', title: 'Whack-a-Mole', cat: 'action', icon: 'fa-hammer', color: 'linear-gradient(135deg,#fb8500,#ffb703)', rating: 4.7, plays: '11.2K', tag: 'hot' },
  { id: '2048', title: '2048', cat: 'puzzle', icon: 'fa-calculator', color: 'linear-gradient(135deg,#ffbe0b,#fb5607)', rating: 4.9, plays: '30.1K', tag: 'top' }
];

/* ============ RENDER GAMES ============ */
function createGameCard(g) {
  const tagHTML = g.tag ? `<span class="game-tag tag-${g.tag}">${g.tag}</span>` : '';
  return `
    <div class="game-card" data-cat="${g.cat}" data-title="${g.title.toLowerCase()}" onclick="window.location.href='game.html?id=${g.id}'">
      ${tagHTML}
      <button class="fav-btn" onclick="event.stopPropagation();this.classList.toggle('active');this.innerHTML=this.classList.contains('active')?'<i class=\\'fas fa-heart\\'></i>':'<i class=\\'far fa-heart\\'></i>';">
        <i class="far fa-heart"></i>
      </button>
      <div class="game-thumb" style="background:${g.color}">
        <i class="fas ${g.icon}"></i>
        <div class="play-overlay">
          <div class="play-btn"><i class="fas fa-play"></i></div>
        </div>
      </div>
      <div class="game-info">
        <h3>${g.title}</h3>
        <div class="game-meta">
          <span class="rating"><i class="fas fa-star"></i> ${g.rating}</span>
          <span><i class="fas fa-user"></i> ${g.plays}</span>
        </div>
      </div>
    </div>
  `;
}

function renderGames(filter = 'all') {
  const grid = document.getElementById('gamesGrid');
  const newGrid = document.getElementById('newGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? games : games.filter(g => g.cat === filter);
  grid.innerHTML = filtered.map(createGameCard).join('');
  if (newGrid) {
    newGrid.innerHTML = games.slice(-6).reverse().map(createGameCard).join('');
  }
}

/* ============ LOADER ============ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }, 1200);
});

/* ============ THEME TOGGLE ============ */
const themeBtn = document.getElementById('themeToggle');
if (themeBtn) {
  if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');
  updateThemeIcon();
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
    updateThemeIcon();
  });
}
function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.innerHTML = document.body.classList.contains('light') ?
    '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

/* ============ SIDEBAR TOGGLE ============ */
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

/* ============ CATEGORY FILTER ============ */
document.querySelectorAll('.sidebar li[data-cat]').forEach(li => {
  li.addEventListener('click', () => {
    document.querySelectorAll('.sidebar li').forEach(x => x.classList.remove('active'));
    li.classList.add('active');
    renderGames(li.dataset.cat);
    document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelectorAll('.cat-item').forEach(item => {
  item.addEventListener('click', () => {
    renderGames(item.dataset.cat);
    document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ============ SEARCH ============ */
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.game-card').forEach(card => {
      const match = card.dataset.title.includes(q);
      card.style.display = match ? '' : 'none';
    });
  });
}

/* ============ INIT ============ */
renderGames();

/* ============ GAME PLAYER (game.html) ============ */
function initPlayer() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'snake';
  const game = games.find(g => g.id === id) || games[0];

  const titleEl = document.getElementById('playerTitle');
  const iframeEl = document.getElementById('gameFrame');
  const descEl = document.getElementById('playerDesc');
  const relatedEl = document.getElementById('relatedGames');

  if (titleEl) titleEl.textContent = game.title;
  if (iframeEl) iframeEl.src = `games/${game.id}.html`;
  if (descEl) descEl.textContent = `Play ${game.title} for free online at GameHub Pro. ${game.title} is a popular ${game.cat} game with ${game.plays} plays and a ${game.rating}/5 rating. Use your keyboard or mouse to play!`;

  if (relatedEl) {
    const related = games.filter(g => g.id !== id && g.cat === game.cat).slice(0, 4);
    const pool = related.length ? related : games.filter(g => g.id !== id).slice(0, 4);
    relatedEl.innerHTML = pool.map(g => `
      <div class="related-game" onclick="window.location.href='game.html?id=${g.id}'">
        <div class="related-thumb" style="background:${g.color}"><i class="fas ${g.icon}"></i></div>
        <div class="related-info">
          <h4>${g.title}</h4>
          <p><i class="fas fa-star" style="color:#ffbe0b"></i> ${g.rating} • ${g.plays}</p>
        </div>
      </div>
    `).join('');
  }

  const fsBtn = document.getElementById('fullscreenBtn');
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      const el = document.getElementById('playerScreen');
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    });
  }
  const reloadBtn = document.getElementById('reloadBtn');
  if (reloadBtn) reloadBtn.addEventListener('click', () => { iframeEl.src = iframeEl.src; });
}
if (document.getElementById('gameFrame')) initPlayer();

/* ============ LOGIN TABS ============ */
document.querySelectorAll('.auth-tabs button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.auth-tabs button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const isLogin = btn.dataset.tab === 'login';
    document.getElementById('authTitle').textContent = isLogin ? 'Welcome Back!' : 'Create Account';
    document.getElementById('authSub').textContent = isLogin ? 'Login to continue your gaming journey' : 'Join the GameHub Pro community';
    document.getElementById('confirmField').style.display = isLogin ? 'none' : 'block';
    document.getElementById('nameField').style.display = isLogin ? 'none' : 'block';
    document.getElementById('submitBtn').innerHTML = isLogin ? '<i class="fas fa-sign-in-alt"></i> Login' : '<i class="fas fa-user-plus"></i> Sign Up';
  });
});
