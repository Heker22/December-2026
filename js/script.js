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


/*ДЗ для 22/12/26*/

/*1
const user = {
    name: "Ivan",
    years: 30,
};

const name1 = user.name;
const age = user.years;

const isAdmin = false;
*/

/*2 da finire
Scrivi un codice per cercare un login
 - Se il login non esiste, mostra il messaggio 'Utente [login] non trovato.'
 - Se il login è trovato, mostra il messaggio 'Utente [login] trovato.'*/
const logins = ['m4ngoDoge', 'k1widab3st', 'poly1scute', 'aj4xth3m4n'];
const loginToFind = 'aj4xth3m4n';


/*3 da finire
Scrivi la funzione 
findSmallesNumber(numbers) per trovare il numero 
più piccolo in un array, a condizione che i numeri siano unici (non si ripetono).*/



function findSmallesNumber(numbers){
    
}

console.log(findSmallesNumber([3, 8, 12, -2, 15])); // -2
console.log(findSmallesNumber([100, 54, 8, 12, 47])); // 8
console.log(findSmallesNumber([7, 21, 84, 15, 4])); // 4