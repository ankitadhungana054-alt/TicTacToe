let board = Array(9).fill(null);
let turn = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function checkWinner(b) {
  for (const [a,bc,c] of winPatterns) {
    if (b[a] && b[a] === b[bc] && b[a] === b[c]) return { winner: b[a], line: [a,bc,c] };
  }
  return null;
}

function handleClick(index) {
  if (gameOver || board[index]) return;

  board[index] = turn;
  const result = checkWinner(board);

  if (result) {
    gameOver = true;
    scores[result.winner]++;
    render(result.line);
    document.getElementById('status').textContent = `Player ${result.winner} wins!`;
    return;
  }

  if (board.every(c => c !== null)) {
    gameOver = true;
    scores.draw++;
    render();
    document.getElementById('status').textContent = "It's a draw!";
    return;
  }

  turn = turn === 'X' ? 'O' : 'X';
  document.getElementById('status').textContent = `Player ${turn}'s turn`;
  render();
}

function resetGame() {
  board = Array(9).fill(null);
  turn = 'X';
  gameOver = false;
  document.getElementById('status').textContent = "Player X's turn";
  render();
}

function render(winLine) {
  const boardEl = document.getElementById('board');
  boardEl.innerHTML = '';

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    if (board[i]) cell.classList.add(board[i].toLowerCase());
    if (winLine && winLine.includes(i)) cell.classList.add('win');
    cell.textContent = board[i] || '';
    cell.addEventListener('click', () => handleClick(i));
    boardEl.appendChild(cell);
  }

  document.getElementById('score-x').textContent = scores.X;
  document.getElementById('score-o').textContent = scores.O;
  document.getElementById('score-draw').textContent = scores.draw;
}

document.getElementById('reset-btn').addEventListener('click', resetGame);
resetGame();
