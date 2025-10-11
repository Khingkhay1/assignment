/*Declare a variable named challenge and assign it to an initial value '30 Days Of JavaScript'.
Print the string on the browser console using console.log()
Print the length of the string on the browser console using console.log()
Change all the string characters to capital letters using toUpperCase() method
Change all the string characters to lowercase letters using toLowerCase() method
Cut (slice) out the first word of the string using substr() or substring() method
Slice out the phrase Days Of JavaScript from 30 Days Of JavaScript.
Check if the string contains a word Script using includes() method
Split the string into an array using split() method
Split the string 30 Days Of JavaScript at the space using split() method
'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon' split the string at the comma and change it to an array.
Change 30 Days Of JavaScript to 30 Days Of Python using replace() method.
What is character at index 15 in '30 Days Of JavaScript' string? Use charAt() method.
What is the character code of J in '30 Days Of JavaScript' string using charCodeAt()
Use indexOf to determine the position of the first occurrence of a in 30 Days Of JavaScript
Use lastIndexOf to determine the position of the last occurrence of a in 30 Days Of JavaScript.
Use indexOf to find the position of the first occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
Use lastIndexOf to find the position of the last occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
Use search to find the position of the first occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
Use trim() to remove any trailing whitespace at the beginning and the end of a string.E.g ' 30 Days Of JavaScript '.
Use startsWith() method with the string 30 Days Of JavaScript and make the result true
Use endsWith() method with the string 30 Days Of JavaScript and make the result true
Use match() method to find all the a’s in 30 Days Of JavaScript
Use concat() and merge '30 Days of' and 'JavaScript' to a single string, '30 Days Of JavaScript'
Use repeat() method to print 30 Days Of JavaScript 2 times
*/
let challenge = '30 Days Of JavaScript'
console.log(challenge)
console.log(challenge.length)
console.log(challenge.toUpperCase())
console.log(challenge.toLowerCase())
console.log(challenge.substring(0,2))
console.log(challenge.substring(3))
console.log(challenge.includes('Script'))
console.log(challenge.split())
console.log(challenge.split(' '))
console.log('Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon'.split(','))
console.log(challenge.replace('JavaScript', 'Python'))
console.log(challenge.charAt(15))
console.log(challenge.charCodeAt('J'))
console.log(challenge.indexOf('a'))
console.log(challenge.lastIndexOf('a'))
console.log('You cannot end a sentence with because because because is a conjunction'.indexOf('because'))
console.log('You cannot end a sentence with because because because is a conjunction'.lastIndexOf('because'))
console.log('You cannot end a sentence with because because because is a conjunction'.search('because'))
console.log(' 30 Days Of JavaScript '.trim())
console.log(challenge.startsWith('30'))
console.log(challenge.endsWith('JavaScript'))
console.log(challenge.match(/a/g))
console.log('30 Days of'.concat(' JavaScript'))
console.log(challenge.repeat(2))


/*Exercise: Level 2
Using console.log() print out the following statement:

The quote 'There is no exercise better for the heart than reaching down and lifting people up.' by John Holmes teaches us to help one another.
Using console.log() print out the following quote by Mother Teresa:

"Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead."
Check if typeof '10' is exactly equal to 10. If not make it exactly equal.

Check if parseFloat('9.8') is equal to 10 if not make it exactly equal with 10.

Check if 'on' is found in both python and jargon

I hope this course is not full of jargon. Check if jargon is in the sentence.

Generate a random number between 0 and 100 inclusively.

Generate a random number between 50 and 100 inclusively.

Generate a random number between 0 and 255 inclusively.

Access the 'JavaScript' string characters using a random number.

Use console.log() and escape characters to print the following pattern.

1 1 1 1 1
2 1 2 4 8
3 1 3 9 27
4 1 4 16 64
5 1 5 25 125
Use substr to slice out the phrase because because because from the following sentence:'You cannot end a sentence with because because because is a conjunction'

Exercises: Level 3
'Love is the best thing in this world. Some found their love and some are still looking for their love.' Count the number of word love in this sentence.

Use match() to count the number of all because in the following sentence:'You cannot end a sentence with because because because is a conjunction'

Clean the following text and find the most frequent word (hint, use replace and regular expressions).

    const sentence = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing; &as& mo@re rewarding as educa@ting &and& @emp%o@weri@ng peo@ple. ;I found tea@ching m%o@re interesting tha@n any ot#her %jo@bs. %Do@es thi%s mo@tiv#ate yo@u to be a tea@cher!? %Th#is 30#Days&OfJavaScript &is al@so $the $resu@lt of &love& of tea&ching'
Calculate the total annual income of the person by extracting the numbers from the following text. 'He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month.'
*/

console.log("The quote 'There is no exercise better for the heart than reaching down and lifting people up.' by John Holmes teaches us to help one another.")
console.log('"Love is not patronizing and charity isn\'t about pity, it is about love. Charity and love are the same -- with charity you give love, so don\'t just give money but reach out your hand instead."')
console.log(typeof '10' == typeof 10)
console.log(parseFloat('9.8') == 10)
console.log('python'.includes('on') && 'jargon'.includes('on'))
console.log('I hope this course is not full of jargon.'.includes('jargon'))
console.log(Math.floor(Math.random() * 101))
console.log(Math.floor(Math.random() * 51) + 50)
console.log(Math.floor(Math.random() * 256))
let js = 'JavaScript'
console.log(js.charAt(Math.floor(Math.random() * js.length)))
console.log('1 1 1 1 1\n2 1 2 4 8\n3 1 3 9 27\n4 1 4 16 64\n5 1 5 25 125')
let because = 'You cannot end a sentence with because because because is a conjunction'
console.log(because.substr(because.indexOf('because'), 23))
console.log('Love is the best thing in this world. Some found their love and some are still looking for their love.'.match(/love/g).length)
console.log(because.match(/because/g).length)
const sentence = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing; &as& mo@re rewarding as educa@ting &and& @emp%o@weri@ng peo@ple. ;I found tea@ching m%o@re interesting tha@n any ot#her %jo@bs. %Do@es thi%s mo@tiv#ate yo@u to be a tea@cher!? %Th#is 30#Days&OfJavaScript &is al@so $the $resu@lt of &love& of tea&ching'
let cleaned = sentence.replace(/[%$@&#;]/g, '')
let words = cleaned.split(' ')
let wordCounts = {}
for (let word of words) {
    wordCounts[word] = (wordCounts[word] || 0) + 1
}
let mostFrequentWord = Object.keys(wordCounts).reduce((a, b) => wordCounts[a] > wordCounts[b] ? a : b)
console.log(mostFrequentWord)
let text = 'He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month.'
let numbers = text.match(/\d+/g).map(Number)
let totalIncome = numbers[0] * 12 + numbers[1] + numbers[2] * 12
console.log(totalIncome)

/* day 3 assignment
Exercises: Level 1
Declare firstName, lastName, country, city, age, isMarried, year variable and assign value to it and use the typeof operator to check different data types.

Check if type of '10' is equal to 10

Check if parseInt('9.8') is equal to 10

Boolean value is either true or false.

Write three JavaScript statement which provide truthy value.
Write three JavaScript statement which provide falsy value.
Figure out the result of the following comparison expression first without using console.log(). After you decide the result confirm it using console.log()

4 > 3
4 >= 3
4 < 3
4 <= 3
4 == 4
4 === 4
4 != 4
4 !== 4
4 != '4'
4 == '4'
4 === '4'
Find the length of python and jargon and make a falsy comparison statement.
Figure out the result of the following expressions first without using console.log(). After you decide the result confirm it by using console.log()

4 > 3 && 10 < 12
4 > 3 && 10 > 12
4 > 3 || 10 < 12
4 > 3 || 10 > 12
!(4 > 3)
!(4 < 3)
!(false)
!(4 > 3 && 10 < 12)
!(4 > 3 && 10 > 12)
!(4 === '4')
There is no 'on' in both dragon and python
Use the Date object to do the following activities

What is the year today?
What is the month today as a number?
What is the date today?
What is the day today as a number?
What is the hours now?
What is the minutes now?
Find out the numbers of seconds elapsed from January 1, 1970 to now.
*/

let firstName = 'John'
let lastName = 'Doe'
let country = 'USA'
let city = 'New York'
let age = 30
let isMarried = false
let year = new Date().getFullYear()
console.log(typeof firstName)
console.log(typeof lastName)
console.log(typeof country)
console.log(typeof city)
console.log(typeof age)
console.log(typeof isMarried)
console.log(typeof year)
console.log(typeof '10' == typeof 10)
console.log(parseInt('9.8') == 10)
console.log(3 < 5)
console.log('hello'.length > 0)
console.log(true)
console.log(3 > 5)
console.log(''.length == 0)
console.log(false)
console.log(4 > 3) // true
console.log(4 >= 3) // true
console.log(4 < 3) // false
console.log(4 <= 3) // false
console.log(4 == 4) // true
console.log(4 === 4) // true
console.log(4 != 4) // false
console.log(4 !== 4) // false
console.log(4 != '4') // false
console.log(4 == '4') // true
console.log(4 === '4') // false
console.log('python'.length != 'jargon'.length) // true
console.log(4 > 3 && 10 < 12) // true
console.log(4 > 3 && 10 > 12) // false
console.log(4 > 3 || 10 < 12) // true
console.log(4 > 3 || 10 > 12) // true
console.log(!(4 > 3)) // false
console.log(!(4 < 3)) // true
console.log(!false) // true
console.log(!(4 > 3 && 10 < 12)) // false
console.log(!(4 > 3 && 10 > 12)) // true
console.log(!(4 === '4')) // true
console.log('python'.includes('on')) // true
console.log('dragon'.includes('on')) // true
console.log(!('python'.includes('on') && 'dragon'.includes('on'))) // false
let now = new Date()
console.log(now.getFullYear())
console.log(now.getMonth() + 1) // Months are zero-based
console.log(now.getDate())
console.log(now.getDay()) // 0 is Sunday, 1 is Monday, etc.
console.log(now.getHours())
console.log(now.getMinutes())
console.log(Math.floor(now.getTime() / 1000)) // Convert milliseconds to seconds
for(let i = 0; i <= 5; i ++){
    
    console.log(`${i} x ${i} = ${i * i}`)
}


/*Exercises: Level 2
Write a script that prompt the user to enter base and height of the triangle and calculate an area of a triangle (area = 0.5 x b x h).

Enter base: 20
Enter height: 10
The area of the triangle is 100
Write a script that prompt the user to enter side a, side b, and side c of the triangle and and calculate the perimeter of triangle (perimeter = a + b + c)

Enter side a: 5
Enter side b: 4
Enter side c: 3
The perimeter of the triangle is 12
Get length and width using prompt and calculate an area of rectangle (area = length x width and the perimeter of rectangle (perimeter = 2 x (length + width))

Get radius using prompt and calculate the area of a circle (area = pi x r x r) and circumference of a circle(c = 2 x pi x r) where pi = 3.14.

Calculate the slope, x-intercept and y-intercept of y = 2x -2

Slope is m = (y2-y1)/(x2-x1). Find the slope between point (2, 2) and point(6,10)

Compare the slope of above two questions.

Calculate the value of y (y = x2 + 6x + 9). Try to use different x values and figure out at what x value y is 0.

Writ a script that prompt a user to enter hours and rate per hour. Calculate pay of the person?

Enter hours: 40
Enter rate per hour: 28
Your weekly earning is 1120
If the length of your name is greater than 7 say, your name is long else say your name is short.

Compare your first name length and your family name length and you should get this output.

let firstName = 'Asabeneh'
let lastName = 'Yetayeh'
Your first name, Asabeneh is longer than your family name, Yetayeh
Declare two variables myAge and yourAge and assign them initial values and myAge and yourAge.

let myAge = 250
let yourAge = 25
I am 225 years older than you.
Using prompt get the year the user was born and if the user is 18 or above allow the user to drive if not tell the user to wait a certain amount of years.

Enter birth year: 1995
You are 25. You are old enough to drive

Enter birth year: 2005
You are 15. You will be allowed to drive after 3 years.
Write a script that prompt the user to enter number of years. Calculate the number of seconds a person can live. Assume some one lives just hundred years

Enter number of years you live: 100
You lived 3153600000 seconds.
Create a human readable time format using the Date time object

YYYY-MM-DD HH:mm
DD-MM-YYYY HH:mm
DD/MM/YYYY HH:mm
*/
let base = parseFloat(prompt('Enter base: '))
let height = parseFloat(prompt('Enter height: '))
console.log(`The area of the triangle is ${0.5 * base * height}`)
let sideA = parseFloat(prompt('Enter side a: '))
let sideB = parseFloat(prompt('Enter side b: '))
let sideC = parseFloat(prompt('Enter side c: '))
console.log(`The perimeter of the triangle is ${sideA + sideB + sideC}`)
let length = parseFloat(prompt('Enter length: '))
let width = parseFloat(prompt('Enter width: '))
console.log(`The area of the rectangle is ${length * width}`)
console.log(`The perimeter of the rectangle is ${2 * (length + width)}`)
let radius = parseFloat(prompt('Enter radius: '))

// Calculate the slope, x-intercept and y-intercept of y = 2x - 2
// Slope (m) is 2, x-intercept is when y=0: 0 = 2x-2 => x=1, y-intercept is when x=0: y=-2
let slope1 = 2;
let xIntercept = 1;
let yIntercept = -2;
console.log(`Slope: ${slope1}, x-intercept: ${xIntercept}, y-intercept: ${yIntercept}`);

// Slope between (2,2) and (6,10)
let x1 = 2, y1 = 2, x2 = 6, y2 = 10;
let slope2 = (y2 - y1) / (x2 - x1);
console.log(`Slope between (2,2) and (6,10): ${slope2}`);

// Compare the slopes
console.log(`Are the slopes equal? ${slope1 === slope2}`);

// Calculate y = x^2 + 6x + 9 for different x, find x where y=0
for (let x = -10; x <= 2; x++) {
    let y = x * x + 6 * x + 9;
    if (y === 0) {
        console.log(`y is 0 when x = ${x}`);
    }
}

// Prompt user for hours and rate per hour, calculate pay
let hours = parseFloat(prompt('Enter hours: '));
let rate = parseFloat(prompt('Enter rate per hour: '));
console.log(`Your weekly earning is ${hours * rate}`);

// If the length of your name is greater than 7 say, your name is long else say your name is short.
let yourName = prompt('Enter your name: ');
if (yourName.length > 7) {
    console.log('Your name is long');
} else {
    console.log('Your name is short');
}

// Compare your first name length and your family name length
firstName = prompt('Enter your first name: ');
lastName = prompt('Enter your family name: ');
if (firstName.length > lastName.length) {
    console.log(`Your first name, ${firstName} is longer than your family name, ${lastName}`);
} else if (firstName.length < lastName.length) {
    console.log(`Your family name, ${lastName} is longer than your first name, ${firstName}`);
} else {
    console.log(`Your first name, ${firstName} and family name, ${lastName} are of equal length`);
}

// Declare two variables myAge and yourAge and assign them initial values
let myAge = 250;
let yourAge2 = 25;
console.log(`I am ${myAge - yourAge2} years older than you.`);

// Using prompt get the year the user was born and check driving eligibility
let birthYear = parseInt(prompt('Enter birth year: '));
let currentYear = new Date().getFullYear();
let userAge = currentYear - birthYear;
if (userAge >= 18) {
    console.log(`You are ${userAge}. You are old enough to drive`);
} else {
    console.log(`You are ${userAge}. You will be allowed to drive after ${18 - userAge} years.`);
}

// Prompt user to enter number of years, calculate seconds lived (assume 100 years)
let yearsLived = parseInt(prompt('Enter number of years you live: '));
let secondsLived = yearsLived * 365 * 24 * 60 * 60;
console.log(`You lived ${secondsLived} seconds.`);

// Create a human readable time format using the Date time object
// Use the existing 'now' variable from earlier
yyyy = now.getFullYear();
mm = String(now.getMonth() + 1).padStart(2, '0');
dd = String(now.getDate()).padStart(2, '0');
hh = String(now.getHours()).padStart(2, '0');
min = String(now.getMinutes()).padStart(2, '0');
console.log(`${yyyy}-${mm}-${dd} ${hh}:${min}`);
console.log(`${dd}-${mm}-${yyyy} ${hh}:${min}`);
console.log(`${dd}/${mm}/${yyyy} ${hh}:${min}`);


/*Create a human readable time format using the Date time object. The hour and the minute should be all the time two digits(7 hours should be 07 and 5 minutes should be 05 )
YYY-MM-DD HH:mm eg. 20120-01-02 07:05
*/
let date = new Date();
let year2 = date.getFullYear();
let month = String(date.getMonth() + 1).padStart(2, '0');
let day = String(date.getDate()).padStart(2, '0');
let hoursStr = String(date.getHours()).padStart(2, '0');
let minutes = String(date.getMinutes()).padStart(2, '0');


k
