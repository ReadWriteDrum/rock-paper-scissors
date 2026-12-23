let computerScore = 0;
let humanScore = 0;

function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber === 0) {
    return "rock"; 
  } else if (randomNumber === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

const computerSelection = getComputerChoice();
console.log(computerSelection);

function getHumanChoice() {
  const userInput = prompt("Choose rock, paper, or scissors: ");
  if (userInput === "rock") {
    return "rock"; 
  } else if (userInput === "paper") {
    return "paper";
  } else if (userInput === "scissors") {
    return "scissors";
  } else {
    return "That is not a valid selection";
  } 
}

const humanSelection = getHumanChoice();
console.log(humanSelection);