/*console.log('this is tic tac toe game!');
const cells = document.querySelectorAll(".cell");
console.log(cells);

const userMove = 'X';
const computerMove = 'O';

const turn={
    player: 1,
    symbol: 'X'

};
const winningpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
const board = [["","",""],
               ["","",""],
               ["","",""]];
function switchTurn(){
    if(turn.player === 1){
        turn.player = 2;
        turn.symbol = 'O';
    } else {
        turn.player = 1;
        turn.symbol = 'X';
    }
}

let isCLass = true;

isClass = ! isClass;

function clickHandler(e){
    let cellElement =  e.target;
    console.log(cellElement);   
    let idx = parseInt(cellElement.getAttribute('data-idx'));
    board[Math.floor(idx/3)][idx%3] = turn.symbol;
    cellElement.innerText = turn.symbol;
    switchTurn();
}

cells.forEach((cell) => {
    cell.addEventListener('click',clickHandler);
});*/

console.log("This is Tic Tac Toe game!");

const cells = document.querySelectorAll(".cell");

console.log(cells);

const userMove = "X";
const computerMove = "O";

const turn = {
    player: 1,
    symbol: "X"
};

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

function switchTurn() {
    if (turn.player === 1) {
        turn.player = 2;
        turn.symbol = "O";
    } else {
        turn.player = 1;
        turn.symbol = "X";
    }
}

function clickHandler(e) {
    const cellElement = e.target;

    console.log(cellElement);

    const idx = parseInt(cellElement.getAttribute("data-idx"));

    // Don't allow clicking an occupied cell
    if (cellElement.innerText !== "") {
        return;
    }

    board[Math.floor(idx / 3)][idx % 3] = turn.symbol;

    cellElement.innerText = turn.symbol;

    switchTurn();
}

cells.forEach((cell) => {
    cell.addEventListener("click", clickHandler);
});