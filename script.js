// Д. Фленаган - JavaScript

// Тип данных — способ хранения информации и операции,
// которые можно применять к этой информации.

// Змінна — іменована ділянка пам'яті,
// в якій можна зберігати дані.

// Типизация
// Строгая: C++, C#, Java
// int age = 13;  // 4B

// Динамическая: Python, JavaScript
// age = 13;

/*
    Number      157, 3.14
    String      'Boob'   "Boob"
    Boolean     true, false
    Null
    Undefined
    Array
    Object, Class
*/

let age;             // undefined
age = age + 5;       // NaN

var name = "Boob";
const SIZE = 33;

/*
   +, -, *, /, %
*/

console.log(15 + 3);
console.log(13 / 0);
console.log(65 * 9);
console.log(9 - 65);
console.log(5 % 2);     // 1
console.log(24 % 7);    // 3

age = 15;

age = age + 1;
age += 1;
// += -= /= **=

/*
   >  <  >=  <=  ==  !=  ===  !==
*/

console.log(5 > 3);         // true
console.log(5 > 15);        // false
console.log(5 > '5');       // false
console.log(7 <= 13);       // true
console.log(13 <= 13);     // true
console.log(5 === 5);       // true
console.log(5 === '5');     // false

let userName = 'Boob';

let min = 0;
let max = 125;

let userAge = Math.floor(min + Math.random() * (max - min)); // 0 - 124

console.log(userAge);
console.log("Vasya")
if (userAge < 18) {
    console.log("drink only juice");
} else if (userAge < 21) {
    console.log("drink juice,beer ");
} else {
    console.log("drink: tequila , absolute, rada");
}

// Двузначное число

let number = 159;

let tens = Math.floor(number / 10) % 10; // Число десятков
let units = number % 10;                 // Число единиц
let hundreds = Math.floor(number / 100);
console.log("сотни:", hundreds);
console.log("Десятки:", tens);
console.log("Единицы:", units);
console.log("Сумма цифр:", tens + units);
console.log("Произведение цифр:", tens * units);


// Логические условия

let A = 120;
let B = 45;
let C = -15;

// а) Каждое из чисел A и B больше 100
console.log(A > 100 && B > 100);

// б) Только одно из чисел A и B парное
console.log(
    (A % 2 === 0 && B % 2 !== 0) ||
    (A % 2 !== 0 && B % 2 === 0)
);

// в) Хотя бы одно из чисел A и B положительное
console.log(A > 0 || B > 0);

// г) Каждое из чисел A, B, C кратно трём
console.log(A % 3 === 0 && B % 3 === 0 && C % 3 === 0);

// д) Только одно из чисел A, B, C меньше 50
console.log(
    (A < 50 && B >= 50 && C >= 50) ||
    (A >= 50 && B < 50 && C >= 50) ||
    (A >= 50 && B >= 50 && C < 50)
);

// е) Хотя бы одно из чисел A, B, C отрицательное
console.log(A < 0 || B < 0 || C < 0);
