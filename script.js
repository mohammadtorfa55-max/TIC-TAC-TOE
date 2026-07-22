const board = document.getElementById('board');
const statusText = document.getElementById('statusText');
const resetBtn = document.getElementById('resetBtn');
const cells = document.querySelectorAll(".cell");

let gameBoard = Array(9).fill('');
let gameOver = false;
let turn = 'X';


function createBoard() {
    board.innerHTML = '';
    gameBoard.forEach((text, index) =>{
        let box = document.createElement('div');
        box.classList.add('cell');
        if (text == 'X') {
            box.style.backgroundColor = 'Blue';
        } else if (text == 'O') {
            box.style.backgroundColor = 'Red';
        }

        box.innerText = text;
        box.addEventListener('click', () => start(index));

        board.appendChild(box);        
    });
}


function start(index) {

    if(gameBoard[index] != '' || gameOver == turn) return;
    gameBoard[index] = turn;
    createBoard();
    if (checkwinnig()) {
        statusText.innerText = '😎 🏆  Player  = ' + turn +' Is The Winner  😎  🏆'
        gameOver = turn;
        return;
    }
    if (turn == 'X'){
        turn = 'O'
    } else {
        turn = 'X'
    }
    statusText.innerText = 'Player Turn = ' + turn
}

function checkwinnig() {
    let winpatterns = [
        [0, 1, 2], [3, 4 ,5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ]
    return winpatterns.some(x => {
        let [a, b, c] = x
        return gameBoard[a] == gameBoard[b] &&
               gameBoard[b] == gameBoard[c] &&
               gameBoard[a] != '';
    })
}

function resetGame() {
    gameBoard = Array(9).fill('');
    gameOver = false;
    turn = 'X';
    statusText.innerText = 'Player Turn = ' + turn;
    createBoard();
}

resetBtn.addEventListener('click', resetGame);

createBoard();