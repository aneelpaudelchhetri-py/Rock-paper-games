function playGame(userChoice) {

  const playerWinsElement = document.getElementById('player-wins');
  const computerWinsElement = document.getElementById('computer-wins');
  const drawsElement = document.getElementById('draws');

  // All possible choices
  const choices = ['Rock', 'Paper', 'Scissors'];

  // Random number from 0 to 2
  const randomNumber = Math.floor(Math.random() * 3);

  // Computer choice
  const computerChoice = choices[randomNumber];

  // Store result
  let result = '';

  // Draw condition
  if (userChoice === computerChoice) {
    result = 'It is a Draw!';
    drawsElement.innerText = Number(drawsElement.innerText) + 1;
  }

  // Winning conditions
  else if (
    (userChoice === 'Rock' && computerChoice === 'Scissors') ||
    (userChoice === 'Paper' && computerChoice === 'Rock') ||
    (userChoice === 'Scissors' && computerChoice === 'Paper')
  ) {
    result = 'You Win!';
    playerWinsElement.innerText = Number(playerWinsElement.innerText) + 1;
  }

  // Losing condition
  else {
    result = 'Computer Wins!';
    computerWinsElement.innerText = Number(computerWinsElement.innerText) + 1;
  }

  // Show result on screen
  document.getElementById('result').innerText = result;

  // Show computer choice
  document.getElementById('computer-choice').innerText =
    'Computer chose: ' + computerChoice;
}