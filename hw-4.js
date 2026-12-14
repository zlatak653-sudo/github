// Задание 1
for (let index = 0; index < 2; index++) {
    console.log ('Привет');
}

// Задание 2
for (let index = 1; index <= 5; index++) {
    console.log(index);
}

// Задание 3
for (let index = 7; index <= 22; index++) {
    console.log(index);
}

// Задание 4
const obj = {Коля: `200$`, Вася: `300$`, Петя: `400$`}

for (const key in obj) {
    console.log(key, obj[key]);
}

//Задание 5
let n = 1000;
let num = 0;

while (n >= 50) {
    n /= 2;
    num++;
}
console.log(n);
console.log(num);
     
//Задание 6

for (let a = 6; a <= 31; a += 7) {
    console.log(`Сегодня пятница, ${a}-е число. Необходимо подготовить отчет.`);
}

// Доп задание 1 
let k = 100;
let iterations = 0;

while (k >= 0) {
    k -= 7;
    iterations++;
}

console.log(k);
console.log(iterations);

// Доп задание 2
const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"]

for (let i = 0; i < months.length; i++) {
    console.log(`${months[i]} - ${i + 1} месяц в году!`);
}