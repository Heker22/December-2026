/*1
const height = 15;
const width = 32; 

const area = height * width;

console.log(`area: ${area}cm`);

/*2

const floatNumber = 12.78;
const roundedDown = Math.floor(floatNumber)

console.log(roundedDown);


/*3

const array = ['Apple', 'Orange', 'Lemon'];
array.pop();

console.log(array);

const arrayTwo = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const arrayThree = arrayTwo.slice(0, 5);

console.log(arrayThree)

/*4

function logItems(items){
    for(let i = 0; i < items.length; i++){
        console.log(items[i])
    }
}

logItems(['Mango', 'Kiwi', 'Poly', 'Ajax']);

/*5

const students = [
    {
        name: 'Poly',
        age: 14,
        gender: 'boy',
        grade: 8
    },
    {
        name: 'Alan',
        age: 15,
        gender: 'boy',
        grade: 6
    },
    {
        name: 'Bella',
        age: 13,
        gender: 'girl',
        grade: 7
    },
    {
        name: 'Sophie',
        age: 16,
        gender: 'girl',
        grade: 9
    }]

function getAverage(students){
    let average = 0;

    for(const student of students){
        average += student.grade;
    }

    return average / students.length;
}

console.log(getAverage(students))


const student = {
    name: 'Bruce',
    surname: 'Lee',
    grades: [4, 5, 3]
  };
 


function calculateAverageGrade ({grades}){
    const sum = grades.reduce((total, grade) => total + grade, 0)
    return sum / grades.length
}

  console.log(calculateAverageGrade(student));*/


/*ДЗ для 22/12/26


const user = {
    name: "Ivan",
    years: 30,
};

const {name, years: age, isAdmin= false } = user;

console.log(name)
console.log(age)
console.log(isAdmin)


/*2 da finire
Scrivi un codice per cercare un login
 - Se il login non esiste, mostra il messaggio 'Utente [login] non trovato.'
 - Se il login è trovato, mostra il messaggio 'Utente [login] trovato.'

const logins = ['m4ngoDoge', 'k1widab3st', 'poly1scute', 'aj4xth3m4n'];
const loginToFind = 'aj4xth3m4n';

if (logins.includes(loginToFind)) {
    console.log(`Utente ${loginToFind} trovato`)
} else {
    console.log(`Utente ${loginToFind} non trovato`)
}


/*3 da finire
Scrivi la funzione 
findSmallesNumber(numbers) per trovare il numero 
più piccolo in un array, a condizione che i numeri siano unici (non si ripetono).


function findSmallesNumber(numbers) {
    let smallest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < smallest) {
            smallest = numbers[i];
        }
    }

    return smallest
}

console.log(findSmallesNumber([3, 8, 12, -2, 15])); // -2
console.log(findSmallesNumber([100, 54, 8, 12, 47])); // 8
console.log(findSmallesNumber([7, 21, 84, 15, 4])); // 4*/

/*finish*/

/*practice*/
/*1
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function findNum(array){
    return array.filter(number => number % 2 === 1)
}

console.log(findNum(array))


const people = [
    { name: 'John', age: 32, occupation: 'programmer' },
    { name: 'Jane', age: 26, occupation: 'teacher' },
    { name: 'Mike', age: 42, occupation: 'engineer' },
    { name: 'Emily', age: 17, occupation: 'designer' }
];

function findName(people) {
    return people.filter(person => person.age > 18).map(person => person.name)
}

console.log(findName(people))


const button = document.getElementById('btn');
const textInput = document.getElementById('input');


button.addEventListener('click', () => {
    button.textContent = textInput.value;
})*/

const title = document.createElement('h1');

title.textContent = 'Merry Christmas';
title.classList.add('main-title')

document.body.prepend(title)

const style = document.createElement('style');
style.textContent = `
.main-title {
color: red;
font-size: 24px;
text-align: center;
}`
document.head.append(style)