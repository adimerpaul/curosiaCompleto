const layout = [
  "###################",
  "#........#........#",
  "#.###.##.#.##.###.#",
  "#o###.##.#.##.###o#",
  "#.................#",
  "#.###.#.###.#.###.#",
  "#.....#...#.#.....#",
  "#####.### # ###.###",
  "    #.#   G   #.#  ",
  "#####.# ## ## #.###",
  "#.........P.......#",
  "#.###.##.###.##.#.#",
  "#o..#........#..o.#",
  "###.#.#.###.#.#.###",
  "#.....#..G#.#.....#",
  "#.#######.#.#######",
  "#.................#",
  "###################"
];

const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const messageEl = document.getElementById("message");
const restartBtn = document.getElementById("restart");

const width = layout[0].length;
const height = layout.length;

let cells = [];
let dotsLeft = 0;
let score = 0;
let lives = 3;
let gameOver = false;
let player = { x: 0, y: 0, dir: { x: 0, y: 0 } };
let ghosts = [];
let moveTimer;

function buildBoard() {
  board.innerHTML = "";
  cells = [];
  dotsLeft = 0;
  ghosts = [];

  layout.forEach((row, y) => {
    row.split("").forEach((tile, x) => {
      const cell = document.createElement("div");
      cell.className = "cell";

      if (tile === "#") {
        cell.classList.add("wall");
      } else if (tile === ".") {
        cell.classList.add("dot");
        dotsLeft += 1;
      } else if (tile === "o") {
        cell.classList.add("power");
        dotsLeft += 1;
      } else if (tile === "P") {
        player.x = x;
        player.y = y;
      } else if (tile === "G") {
        ghosts.push({
          x,
          y,
          startX: x,
          startY: y,
          color: ghosts.length === 0 ? "red" : "pink"
        });
      }

      board.appendChild(cell);
      cells.push(cell);
    });
  });

  drawEntities();
}

function index(x, y) {
  return y * width + x;
}

function isWall(x, y) {
  if (x < 0 || x >= width || y < 0 || y >= height) return true;
  return layout[y][x] === "#";
}

function clearEntities() {
  cells.forEach((cell) => {
    cell.classList.remove("pacman", "ghost", "red", "pink");
  });
}

function drawEntities() {
  clearEntities();
  cells[index(player.x, player.y)].classList.add("pacman");

  ghosts.forEach((ghost) => {
    const cell = cells[index(ghost.x, ghost.y)];
    cell.classList.add("ghost", ghost.color);
  });
}

function collectDot() {
  const cell = cells[index(player.x, player.y)];
  if (cell.classList.contains("dot") || cell.classList.contains("power")) {
    cell.classList.remove("dot", "power");
    dotsLeft -= 1;
    score += 10;
    scoreEl.textContent = score;

    if (dotsLeft === 0) {
      finishGame("Ganaste. Limpiastes el tablero.");
    }
  }
}

function resetPositions() {
  const playerRow = layout.findIndex((row) => row.includes("P"));
  player.x = layout[playerRow].indexOf("P");
  player.y = playerRow;
  player.dir = { x: 0, y: 0 };

  ghosts.forEach((ghost) => {
    ghost.x = ghost.startX;
    ghost.y = ghost.startY;
  });
}

function loseLife() {
  lives -= 1;
  livesEl.textContent = lives;

  if (lives <= 0) {
    finishGame("Perdiste. Reinicia para volver a jugar.");
    return;
  }

  messageEl.textContent = "Te atraparon. Reposicionando...";
  resetPositions();
  drawEntities();
}

function finishGame(text) {
  gameOver = true;
  clearInterval(moveTimer);
  messageEl.textContent = text;
}

function movePlayer() {
  if (gameOver) return;

  const nextX = player.x + player.dir.x;
  const nextY = player.y + player.dir.y;

  if (!isWall(nextX, nextY)) {
    player.x = nextX;
    player.y = nextY;
    collectDot();
  }
}

function randomStep() {
  return [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 }
  ].sort(() => Math.random() - 0.5);
}

function moveGhosts() {
  ghosts.forEach((ghost) => {
    const options = randomStep();
    const better = options.sort((a, b) => {
      const distA = Math.abs(player.x - (ghost.x + a.x)) + Math.abs(player.y - (ghost.y + a.y));
      const distB = Math.abs(player.x - (ghost.x + b.x)) + Math.abs(player.y - (ghost.y + b.y));
      return distA - distB;
    });

    const next = better.find((step) => !isWall(ghost.x + step.x, ghost.y + step.y));
    if (next) {
      ghost.x += next.x;
      ghost.y += next.y;
    }
  });
}

function checkCollision() {
  if (ghosts.some((ghost) => ghost.x === player.x && ghost.y === player.y)) {
    loseLife();
  }
}

function tick() {
  movePlayer();
  moveGhosts();
  checkCollision();
  drawEntities();
}

function startGame() {
  score = 0;
  lives = 3;
  gameOver = false;
  player.dir = { x: 0, y: 0 };
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  messageEl.textContent = "Come todos los puntos y evita a los fantasmas.";
  buildBoard();
  collectDot();
  clearInterval(moveTimer);
  moveTimer = setInterval(tick, 220);
}

document.addEventListener("keydown", (event) => {
  const keyMap = {
    ArrowUp: { x: 0, y: -1 },
    w: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    s: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    a: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    d: { x: 1, y: 0 }
  };

  const nextDir = keyMap[event.key];
  if (!nextDir || gameOver) return;

  player.dir = nextDir;
});

restartBtn.addEventListener("click", startGame);

startGame();
