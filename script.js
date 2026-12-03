
// Get all game cells
const cells = document.querySelectorAll(".cell");

// Get status message
const statusText = document.getElementById("status");

// Get restart button
const restartBtn = document.getElementById("restartBtn");

// Store the game values
let board = ["", "", "", "", "", "", "", "", ""];

// First player is X
let currentPlayer = "X";

// Check whether game is finished
let gameActive = true;


// All possible winning combinations
const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// Handle player moves
function handleMove(event) {

    // Find the clicked cell
    const clickedCell = event.target;

    // Find its position
    const index = Array.from(cells).indexOf(clickedCell);

    // Stop if cell is occupied or game is over
    if (board[index] !== "" || !gameActive) {
        return;
    }

    // Add X or O to the board
    board[index] = currentPlayer;

    clickedCell.textContent = currentPlayer;

    // Add different styles for X and O
    clickedCell.classList.add(currentPlayer.toLowerCase());

    // Check for a winner
    if (checkWinner()) {

        statusText.textContent =
            "Player " + currentPlayer + " Wins! 🎉";

        gameActive = false;

        return;
    }

    // Check for a draw
    if (!board.includes("")) {

        statusText.textContent = "It's a Draw! 🤝";

        gameActive = false;

        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    // Display next player's turn
    statusText.textContent =
        "Player " + currentPlayer + "'s turn";

}


// Check winning combinations
function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        // Check whether three cells have the same value
        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            // Highlight winning cells
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            return true;
        }
    }

    return false;
}


// Restart the game
function restartGame() {

    // Clear the board
    board = ["", "", "", "", "", "", "", "", ""];

    // Set first player to X
    currentPlayer = "X";

    // Activate the game
    gameActive = true;

    // Clear all cells and styles
    cells.forEach(function(cell) {

        cell.textContent = "";

        cell.classList.remove("x", "o", "winner");

    });

    // Update status
    statusText.textContent = "Player X's turn";

}


// Add click events to all cells
cells.forEach(function(cell) {

    cell.addEventListener("click", handleMove);

});


// Add click event to restart button
restartBtn.addEventListener("click", restartGame);
