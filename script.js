function playGame(userChoice) {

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
  }

  // Winning conditions
  else if (
    (userChoice === 'Rock' && computerChoice === 'Scissors') ||
    (userChoice === 'Paper' && computerChoice === 'Rock') ||
    (userChoice === 'Scissors' && computerChoice === 'Paper')
  ) {
    result = 'You Win!';
  }

  // Losing condition
  else {
    result = 'Computer Wins!';
  }

  // Show result on screen
  document.getElementById('result').innerText = result;

  // Show computer choice
  document.getElementById('computer-choice').innerText =
    'Computer chose: ' + computerChoice;
}