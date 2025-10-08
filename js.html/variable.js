//what is a variable 
//variable is storage that stores data that may be used later
//var, let, const are used to declare a variable
//var is globally scoped
//let and const are block scoped
//const is a constant variable that cannot be reassigned 
// we can use _ and $ with our variable names
//variable names cannot start with a number
//variable names cannot contain spaces
//variable names cannot be a reserved keyword
// arithemetic operations: +, -, *, /, %, **
//assignment operators: =, +=, -=, *=, /=, %=, **=
//comparison operators: ==, ===, !=, !==, >, <, >=, <=
//logical operators: &&, ||, ! 
let a=3
let b=2
let sum=a+b
let diff=a-b
let sub=a-b
let prod=a*b
let div=a/b
let remainder=a%b
let exponential=a**b


let currentYear=2021
let firstName='Omokolade'
let lastName='Lawal'
let space=' '
let fullName=firstName+space+lastName



console.log('the sum is',sum)
console.log('the sub is',sub)
console.log('the diff is',diff)
console.log('the product is',prod)
console.log('the division is',div)
console.log('the remainder is',remainder)


//find area of a circle
//area=pi*r*r
//constant pi=3.142


let r=10
const pi=Math.pi
let area=pi*r**2
console.log('the area of the circle is',area)

//find the area of a rectangle with length 10 and width 20 
//perimeter=2*(length+width)
//area=length*width


let length=10
let width=20
let areaOfRectangle=length*width
let perimeter=2*(length+width)
console.log('the perimeter of the rectangle is',perimeter)
console.log('the area of the rectangle is',areaOfRectangle)


//calculate the weight of an object on planet earth, gravity is 9.81 m/s2 and  mass is 75kg

const gravity=9.81
let mass=75
let weight=mass*gravity
console.log('the weight of the object is',weight,'N')

//what punctuation mark do we use to make a string
//single quote, double quote, backtick

let letter = 'a'
let para = `i love javascript`
console.log(letter.length)
console.log(para.length)
console.log(para.toUpperCase())
console.log(para.toLowerCase())
console.log(para.includes('love'))
console.log(para.includes('Love'))
console.log(para.endsWith('script'))
console.log(para.split(' '))
console.log(para.split(''))
console.log(para.trim())
console.log(para)

//value that can be  true or false (boolean value)

console.log(3>2) //true
console.log(3<2) //false
console.log(3>=2) //true
console.log(3<=2) //false
console.log(3==2) //false
console.log(3!=2) //true
console.log(3=='3') //true
console.log(3==3)//true
console.log(3==='3') //false
console.log(3===3) //true 
console.log(3!==2) //true

//Data types: string, number, boolean, null, undefined, object, symbol


//number: int, float, double, decimal
let num1=3
let num2=4
let pi2=3.14
//builtin function
console.log(typeof(3.14))
console.log(typeof('omokolade'))
console.log(Math.round(pi2))
console.log(Math.random()*11)
let randvalue = Math.floor(Math.random()*11)
console.log(randvalue)
console.log(Math.sqrt(4))
console.log(Math.sqrt(9))
console.log(Math.sqrt(2))

console.log(new Date())
let now = new Date()
console.log(now)
console.log(now.getFullYear())
console.log(now.getMonth())
console.log(now.getDate())
console.log(now.getDay())
console.log(now.getHours())
console.log(now.getMinutes())
console.log(now.getSeconds())



let value = null

let country = undefined
console.log(country)
country = 'Japan'
console.log(country)


// array, object, function

console.log(typeof([1,2,3,4]))



//today's class
// logical operators: &&, ||, !
// &&(and) operator: all conditions must be true
// ||(or) operator: at least one condition must be true
// !(not) operator: negates the condition
console.log('We are learning logical operators')

// &&(and) operator: all conditions must be true
console.log(2 > 1 && 4 < 5)
console.log(2 > 1 && 4 > 5)
console.log(2 < 1 && 4 < 5)

// ||(or) operator: at least one condition must be true
console.log(2 > 1 || 4 < 5)
console.log(2 > 1 || 4 > 5)
console.log(2 < 1 || 4 > 5)

// !(not) operator: negates the condition
console.log(!(2 > 1))
console.log(!(2 < 1))

//CONDITIONS
//if, else if, else

    // let a = 5  // Removed to prevent redeclaration error
    let x = 5


// lets write a js script that checks if a number is positive, negative or zero
let condition = x > 0
console.log(condition)

if(condition){
    //this  ia a block code area
    // this block code will run if the condition is true
    console.log('I am positive')
} else if(x ==0) {
    console.log('the number is zero')
} else if(x < 0){
    console.log('I am negative')
}
else {
    console.log('Uknown')
}

// more if else, switch case, ternary operator

/*let month = prompt('Enter month: ',
    'Enter some text here.').toLowerCase()


if(weather == 'rainy'){
    console.log('yes, it is rainy')
} else if(weather == 'sunny'){
    console.log('it is such a shiny day,just go out freely')
} else if(weather == 'foggy'){
    console.log('it is just foggy, gloomy and cloudy day')
} else if(weather == 'snowy'){
    console.log('it might be too cold.')
}
else {
    console.log('unknown weather type')
}*/

//switch case

/*switch(weather){
    case 'rainy':
        console.log('yes, it is rainy')
        break
    case 'sunny':
        console.log('it is such a shiny day,just go out freely')
        break
    case 'foggy':
        console.log('it is just foggy, gloomy and cloudy day')
        break
    case 'snowy':
        console.log('it might be too cold.')
        break
    default:
        console.log('unknown weather type')        
}

// write a program which tells you the number of days in a month 

switch(month){
    case 'january':
    case 'march':
    case 'may':
    case 'july':
    case 'august':
    case 'october':
    case 'december':
        console.log('31 days')
        break
    case 'april':
    case 'june':
    case 'september':
    case 'november':
        console.log('30 days')
        break
    case 'february':
        console.log('28 days')
        break
    default:
        console.log('unknown month')
}

// write a program which tells you the number of days in a month using if else

if(month == 'january' || month == 'march' || month == 'may' || month == 'july' || month == 'august' || month == 'october' || month == 'december'){
    console.log('31 days')
}
else if(month == 'april' || month == 'june' || month == 'september' || month == 'november'){
    console.log('30 days')
}
else if(month == 'february'){
    console.log('28 days')
}
else {
    console.log('unknown month')
}

// write a program which can give the grades to students according to their scores
// 80-100: A
// 70-89: B
// 60-69: C
// 50-59: D
// 0-49: F

let score = prompt('Enter your score: ',
    'Enter some text here.')

score = Number(score)

if(score >= 80 && score <= 100){
    console.log('A')
} else if(score >= 70 && score <= 79){
    console.log('B')
} else if(score >= 60 && score <= 69){
    console.log('C')
} else if(score >= 50 && score <= 59){
    console.log('D')
}
else if(score >= 0 && score <= 49){
    console.log('F')
}
else {
    console.log('Invalid score')
}

// write a program which can give the grades to students according to their scores
// 80-100: A
// 70-89: B
// 60-69: C
// 50-59: D
// 0-49: F
// using switch case

switch(true){
    case (score >= 80 && score <= 100):
        console.log('A')
        break
    case (score >= 70 && score <= 79):
        console.log('B')
        break
    case (score >= 60 && score <= 69):
        console.log('C')
        break
    case (score >= 50 && score <= 59):
        console.log('D')
        break
    case (score >= 0 && score <= 49):
        console.log('F')
        break
    default:
        console.log('Invalid score')
}*/
//ternary operator

// let b = 10 // Removed duplicate declaration to prevent redeclaration error
let c = -10

c > 0 ? console.log('i am positive') :console.log('i am negative')

let firstname = 'omokolade'
let value2 = firstname.length > 5 ? 'long name' : 'short name'
console.log()
console.log(value2)


// array.js
// what is an array
// array is a collection of items
// array is a data structure that can hold more than one value at a time
// array is a list of items
// array is a list of items that can be of different data types
// array is a list of items that are ordered
// array is a list of items that are mutable
// array is a list of items that are indexed
// array is a list of items that are zero indexed

let nums = [1, 2, 3, 'food', true, null, undefined, 10]
//accessing array items using index
console.log(nums)
console.log(nums[0])
console.log(nums[1])
console.log(nums[2])
console.log(nums.length)

let lastIndex = nums.length - 1
console.log(nums[lastIndex])
//modifying array items in an array

nums[0] = -5
console.log(nums)
nums[1] = 'potato'
console.log(nums)
nums[lastIndex] = 'last item '
console.log(nums)

// push, pop, shift, unshift, splice, slice, indexOf, includes, reverse, sort, concat

nums.push(4)
console.log(nums)
nums.unshift(-10)
console.log(nums)
nums.pop()
console.log(nums)
nums.shift()
console.log(nums)

let digit = [1, 2, 3]

//digit.splice(1, 2,'add something')
//console.log(digit)
console.log(digit)
console.log(digit.slice())
console.log(digit.slice(0, 2))
let digit_copy = digit.slice()


// string data

let firstName2 = 'Omokolade'
let lastName2 = 'Lawal'
let fullName2 = firstName2 + ' ' + lastName2
let coubntry2 = 'Nigeria'
let city2 = 'Lagos'
let age = 17

//omokolade lawal lives in lagos, nigeria. he is 17 years old.

let about = fullName2 + ' lives in ' + city2 + ', ' + coubntry2 + '. He is ' + age + ' years old.'
console.log(about)

//string interpolation

let about2 = `${fullName2} lives in ${city2}, ${coubntry2}. He is ${age} years old.`
console.log(about2)

//what are loops?
//why need them?
//to repeat
console.log('Hello World')
/*
for (initialization; condition; increment/decrement){ 

}
*/



for(let i=0; i<=3; i++){
    console.log('Hello World', i)
}

for(let i=0; i<=10; i++){
    console.log(`${i} x ${i} = ${i * i}`)
} 

for(let i = 5; i >= 0; i --){
    console.log(`${i} , ${i} * ${2} = ${i , i * i}`)
}

let count = 1
while (count <= 3){
    console.log('count:', count)
    count++
}
let k = 0
do{
    console.log('k', k)
    k++
} while(k <= 3)


const shoppingcount = ['mango', 'milk', 'honey', 'sugar', 'coffee', 'meat']


const newproducts = []



for(let i = 0; i < shoppingcount.length; i++){
    if (shoppingcount[i].length === 4) {
        newproducts.push(shoppingcount[i])
    }
}
console.log(newproducts)
 

// why need functions
// what is a function
// function is a block of code that performs a specific task
// function is a reusable code
































// function is a block of code that can be called multiple times
// function is a block of code that can take input and return output
// function is a block of code that can be defined once and called multiple times
// function is a block of code that can be defined once and called multiple times with different input
// function is a block of code that can be defined once and called multiple times with different input and return different output  



function doSomeThing ()  {
    return 'i am teaching'
}

console.log(doSomeThing())

const doSomeThing2 = function() {
    return 'i am sleeping'
}
console.log(doSomeThing2())

const doSomeThing3 = () => {
    return 'i am eating'
}
console.log(doSomeThing3())


function addTwoNumber(a,b) {
    let sum = a + b
    return sum
}

console.log(addTwoNumber(1,4))
console.log(addTwoNumber(1,99))
console.log(addTwoNumber(3,17))

function addTwoNumber2() {
    let a = 18
    let b = 20
    let sum = a + b
    return sum
}
console.log(addTwoNumber2())

const addTwoNumber3 = (a, b) => a + b

console.log(addTwoNumber3(10, 20))
console.log(addTwoNumber3(1, 2))
console.log(addTwoNumber3(100, 200))

function squareNumber(n) {
    return n * n
}
console.log(squareNumber(2))
console.log(squareNumber(3))
console.log(squareNumber(4))

const squareNumber2 = function(n) {
    return n * n
}
console.log(squareNumber2(5))
console.log(squareNumber2(6))

const squareNumber3 = n => n * n
console.log(squareNumber3(7))
console.log(squareNumber3(8))


//revision
let y = -5
if (y > 0) {
    console.log('i am positive')   
} else if (y == 0) {
    console.log('the number is zero')
} else if (y < 0) {
    console.log('i am negative')
} else {
    console.log('unknown')
}


let weather = 'rainy'
if (weather == 'rainy') {
    console.log('take your umbrella')
} else if (weather == 'sunny') {
    console.log('go out and play')
} else if (weather == 'foggy') {
    console.log('it is just foggy, gloomy and cloudy day')
} else if (weather == 'snowy') {
    console.log('it might be too cold.')
} else {
    console.log('unknown weather type')
}



    



