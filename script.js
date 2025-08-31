const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;

function renderBoard() {
  boardEl.innerHTML = '';
  board.forEach((cell, idx) => {
    const btn = document.createElement('button');
    btn.className = 'cell';
    btn.textContent = cell ? cell : '';
    btn.disabled = !!cell || gameOver;
    btn.onclick = () => handleMove(idx);
    boardEl.appendChild(btn);
  });
}

function renderStatus(msg) {
  statusEl.textContent = msg;
}

function handleMove(idx) {
  if (board[idx] || gameOver) return;
  board[idx] = currentPlayer;
  if (checkWin(currentPlayer)) {
    renderBoard();
    renderStatus(`Player ${currentPlayer} wins!`);
    gameOver = true;
    return;
  }
  if (board.every(cell => cell)) {
    renderBoard();
    renderStatus('It\'s a draw!');
    gameOver = true;
    return;
  }
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  renderBoard();
  renderStatus(`Player ${currentPlayer}'s turn`);
}

function checkWin(player) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diags
  ];
  return wins.some(pattern => pattern.every(idx => board[idx] === player));
}

resetBtn.onclick = function() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  renderBoard();
  renderStatus(`Player ${currentPlayer}'s turn`);
};

// Initial render
renderBoard();
renderStatus(`Player ${currentPlayer}'s turn`);
