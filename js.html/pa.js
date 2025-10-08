function playGame(userChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById('user-choice').textContent = userChoice;
  document.getElementById('computer-choice').textContent = computerChoice;

  let result = '';

  if (userChoice === computerChoice) {
    result = "It's a tie 🤝";
  } else if (userChoice === 'rock') {
    result = (computerChoice === 'scissors') ? "You win 🎉" : "You lose 😢";
  } else if (userChoice === 'paper') {
    result = (computerChoice === 'rock') ? "You win 🎉" : "You lose 😢";
  } else if (userChoice === 'scissors') {
    result = (computerChoice === 'paper') ? "You win 🎉" : "You lose 😢";
  }

  document.getElementById('result').textContent = result;
}
document.getElementById('rock').onclick = () => playGame('rock');
document.getElementById('paper').onclick = () => playGame('paper');
document.getElementById('scissors').onclick = () => playGame('scissors');