# 🎮 GameHub Pro - Professional Online Gaming Website

A complete Poki/CrazyGames-inspired browser gaming portal built with pure HTML/CSS/JavaScript. No frameworks, no build tools — just open `index.html` and play!

## ✨ Features

### 🎨 UI / UX
- **Premium dark gaming design** with animated gradients
- **Light/Dark theme toggle** (saved in localStorage)
- **Fully responsive** — works on mobile, tablet & desktop
- **Animated loading screen**
- **Smooth hover & transition effects**
- **Sticky glassmorphism navbar**
- **Floating animated hero illustrations**

### 🧭 Navigation
- Sidebar with categories (Action, Arcade, Puzzle, Racing, Shooting, Sports, Classic)
- Horizontal category strip
- Live search bar (filters games instantly)
- Breadcrumb navigation on game pages
- Related games sidebar

### 🎯 Game Player
- Embedded iframe player
- **Fullscreen button**
- Reload, Like & Share controls
- Game description
- Related games sidebar (smart category-based recommendations)

### 👤 Authentication UI
- Login / Sign-Up tabs
- Social login buttons (Google, Facebook)
- Animated input fields
- Demo-only (frontend) — easy to connect to a backend

### 🎮 12 Playable Games Included
1. **Snake Classic** — keyboard controls, high-score saved
2. **Tic Tac Toe** — local 2-player with score tracking
3. **Memory Match** — flip cards, timer & move counter
4. **Flappy Bird** — pipes, gravity, persistent best score
5. **Brick Breaker** — lives, score, mouse + keyboard
6. **Pong Master** — vs CPU, first to 7
7. **Speed Racer** — endless dodge, increasing difficulty
8. **Space Shooter** — bullets, enemies, lives system
9. **15 Puzzle** — slide tiles to solve
10. **Rock Paper Scissors** — CPU opponent + scoring
11. **Whack-a-Mole** — 30-sec timed challenge
12. **2048** — classic merge puzzle with best-score

## 📂 Project Structure
```
gamehub_pro/
├── index.html        # Homepage
├── game.html         # Game player page
├── login.html        # Login / Sign-up
├── style.css         # Full premium styling
├── script.js         # All interactions
├── games/
│   ├── snake.html
│   ├── tictactoe.html
│   ├── memory.html
│   ├── flappy.html
│   ├── breakout.html
│   ├── pong.html
│   ├── racer.html
│   ├── shooter.html
│   ├── puzzle15.html
│   ├── rps.html
│   ├── whack.html
│   └── 2048.html
└── README.md
```

## 🚀 How to Run
1. Extract the ZIP
2. Open `index.html` in any modern browser (Chrome / Firefox / Edge / Safari)
3. That's it! Start playing 🎉

> **Tip:** For best results, run via a local server:
> `python -m http.server 8000` then visit `http://localhost:8000`

## 🛠️ How to Add More Games
1. Drop a new self-contained HTML game inside the `/games/` folder
2. Edit `script.js` and add an entry to the `games` array:
```js
{ id: 'mygame', title: 'My Game', cat: 'arcade',
  icon: 'fa-star', color: 'linear-gradient(135deg,#ff006e,#ffbe0b)',
  rating: 4.5, plays: '1K', tag: 'new' }
```
3. Done! It will automatically show up on the homepage and have its own player page.

## 🎨 Customization
- **Colors:** Change the `:root` CSS variables in `style.css`
- **Logo / Branding:** Edit the `.logo` element in all HTML files
- **Categories:** Update both the sidebar in `index.html` and game entries in `script.js`

## 💰 Monetization Options
- Google AdSense banners
- Game sponsorships
- Premium membership (remove ads)
- Affiliate links

## 📜 License
Free for personal & commercial use. Built with ❤️ for the gaming community.
