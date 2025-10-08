//let's write a rock paper scissors game
let userChoice = 'rock'
let computerChoice = 'scissors'
if (userChoice === computerChoice) {
    console.log('It is a tie')
}
else if (userChoice === 'rock') {
    if (computerChoice === 'scissors') {
        console.log('You win')
    } else {
        console.log('You lose')
    }
} else if (userChoice === 'paper') {
    if (computerChoice === 'rock') {
        console.log('You win')
    } else {
        console.log('You lose')
    }
} else if (userChoice === 'scissors') {
    if (computerChoice === 'paper') {
        console.log('You win')
    } else {
        console.log('You lose')
    }
} else {
    console.log('Invalid choice')
}
//ternary operator
//condition ? true : false
let isRaining = true
isRaining ? console.log('Take an umbrella') : console.log('No need for an umbrella')
let age = 18
age >= 18 ? console.log('You are an adult') : console.log('You are a minor')
//switch statement
let day = 'Monday'
switch (day) {
    case 'Monday':
        console.log('Today is Monday')
        break
    case 'Tuesday':
        console.log('Today is Tuesday')
        break
    case 'Wednesday':
        console.log('Today is Wednesday')
        break
    case 'Thursday':
        console.log('Today is Thursday')
        break
    case 'Friday':
        console.log('Today is Friday')
        break
    case 'Saturday':
        console.log('Today is Saturday')
        break
    case 'Sunday':
        console.log('Today is Sunday')
        break
    default:
        console.log('Invalid day');
//rock beats scissors
//scissors beat paper
//paper beats rock

}