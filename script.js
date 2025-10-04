const cells = document.querySelectorAll('.cell');
const statusDiv = document.getElementById('status');
const resetBtn = document.getElementById('reset');
let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const winConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function handleCellClick(e) {
  const i = parseInt(e.target.dataset.index);
  if (board[i] || !gameActive) return;

  board[i] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());

  checkResult();
}

function checkResult() {
  let roundWon = false;
  let winCombo = [];

  for (const cond of winConditions) {
    const [a, b, c] = cond;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      roundWon = true;
      winCombo = cond;
      break;
    }
  }
  if (roundWon) {
    winCombo.forEach(idx => {
      cells[idx].classList.add('WIN');
    });
    statusDiv.textContent = `🎉 PLAYER ${currentPlayer} WINS!`;
    gameActive = false;
    return;
  }
  if (!board.includes("")) {
    statusDiv.textContent = "🤝 DAMN ITS A DRAW";
    gameActive = false;
    return;
  }
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusDiv.textContent = `PLAYER ${currentPlayer}'s TURN`;
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove('x', 'o', 'win');
  });
  statusDiv.textContent = `PLAYER ${currentPlayer}'s TURN`;
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);

resetGame();
