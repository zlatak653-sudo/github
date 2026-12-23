function randomNumber() { // Угадай число
    const num = Math.floor(Math.random() * 100) + 1;
    console.log(num);

    while (true){

    let userInput = prompt('Угадайте случайное число от 1 до 100');
        if (userInput === null) {
            alert('Игра прервана');
            return;
        }

        const userGuess = Number(userInput);

        if (userInput.trim() === '' || isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
            alert(`Некорректный ввод! Введите число от 1 до 100`);
        continue;
        }

        if (userGuess === num) {
            alert('Верно! Молодец!');
            break;
        } else if (userGuess < num) {
            alert('Загаданное число больше');
        } else {
            alert('Загаданное число меньше');
        }
    }
}

function simplExamples() { // Простые примеры
    const num = Math.floor(Math.random() * 100) + 1;
    const num1 = Math.floor(Math.random() * 100) + 1;
    const sumAnswer = num + num1;
    
    while (true) {

    let userInput = prompt(`Решите задачу\n${num} + ${num1}`);

        if (userInput === null) {
            alert('Игра прервана')
            return
        }

        const userGuess = Number(userInput);

        if (userInput.trim() === '' || isNaN(userGuess)) {
            alert(`Некорректный ввод!`);
        continue;
        }

        if (userGuess === sumAnswer) {
            alert('Ответ верный')
            break;
        } else {
            alert('Неправильно, подумай получше')
        }
        
    }

    const subAnswer = num - num1;

    while (true) {

    let userInput = prompt(`Решите задачу\n${num} - ${num1}`);

        if (userInput === null) {
            alert('Игра прервана')
            return
        }

        const userGuess = Number(userInput);

        if (userInput.trim() === '' || isNaN(userGuess)) {
            alert(`Некорректный ввод!`);
        continue;
        }

        if (userGuess === subAnswer) {
            alert('Ответ верный')
            break;
        } else {
            alert('Неправильно, подумай получше')
        }
        
    }

    const multAnswer = num * num1;

    while (true) {

    let userInput = prompt(`Решите задачу\n${num} * ${num1}`);

        if (userInput === null) {
            alert('Игра прервана')
            return
        }

        const userGuess = Number(userInput);

        if (userInput.trim() === '' || isNaN(userGuess)) {
            alert(`Некорректный ввод!`);
        continue;
        }

        if (userGuess === multAnswer) {
            alert('Ответ верный')
            break;
        } else {
            alert('Неправильно, подумай получше')
        }
        
    }

    const divAnswer = num / num1;

    while (true) {

    let userInput = prompt(`Решите задачу\n${num} / ${num1}`);

        if (userInput === null) {
            alert('Игра прервана')
            return
        }

        const userGuess = Number(userInput);

        if (userInput.trim() === '' || isNaN(userGuess)) {
            alert(`Некорректный ввод!`);
        continue;
        }

        if (userGuess === divAnswer) {
            alert('Ответ верный')
            break;
        } else {
            alert('Неправильно, подумай получше')
        }
    }
    
}

function reversText() { // Переверни текст
    const text = prompt('Введите текст, который хотите перевернуть:');
    let strText = text.split('');
    let revText = strText.reverse('');
    let endRevText = revText.join('');

    alert(endRevText)
}

const quiz = [ // Викторина
    {
        question: "Какой цвет небо?",
        options: ["1. Красный", "2. Синий", "3. Зеленый"],
        correctAnswer: 2
    },
    {
        question: "Сколько дней в неделе?",
        options: ["1. Шесть", "2. Семь", "3. Восемь"],
        correctAnswer: 2
    },
    {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["1. Четыре", "2. Пять", "3. Шесть"],
        correctAnswer: 2
    }
];

function startQuiz() {
    let score = 0;

    for (let i = 0; i < quiz.length; i++) {
        while (true) {
            let questionQuiz = `${quiz[i].question}\n${quiz[i].options.join('\n')}`;
            let userInput = prompt(questionQuiz);
            if (userInput === null) {
                alert('Игра прервана');
                return;
            }

            let userAnswer = Number(userInput);
            if (
                userInput.trim() === '' || 
                isNaN(userAnswer) ||
                userAnswer < 1 ||
                userAnswer > quiz[i].options.length
            ) {
                alert(`Некорректный ввод! Введите число от 1 до ${quiz[i].options.length}.`);
            } else {
                if (userAnswer === quiz[i].correctAnswer) {
                    score++;
                    alert('Верно!');
                } else {
                    alert('Неверно!');
                }
                break;
            }
        }
    }

    alert(`Вы ответили правильно на ${score} вопроса!`);
}






// Задание 1
let js = 'js';
let upJs = js.toUpperCase();

console.log(upJs);

// Задание 2
function arrString(arr, str) { 
    return arr.filter((item) => item.toLowerCase().startsWith(str.toLowerCase()));
}

const arrAnimal = ['Кошка', 'динозавр', 'канарейка', 'котёнок', 'Слон', 'колибри'];
const search = 'ко';

console.log(arrString(arrAnimal, search));

// Задание 3
function round() {
    const num = 32.58884;

    let lessNum = Math.floor(num);
    let moreNum = Math.ceil(num);
    let nearNum = Math.round(num);

    console.log(lessNum, moreNum, nearNum);
}

round();

// Задание 4
function  minMax() {
    const num = [52, 53, 49, 77, 21, 32];

    let lessNum = Math.min(...num);
    let moreNum = Math.max(...num);

    console.log(lessNum, moreNum);
}

minMax();

// Задание 5
function random() {
    const num = Math.floor(Math.random() * 10) + 1;
    console.log(num);
}

random();

// Задание 6
function randomNum(num) {
    const result = [];
    const length = Math.floor(num / 2);

    for (let i = 0; i < length; i++) {
        result.push(Math.floor(Math.random() * (num + 1)));
    }
    return result;
}

console.log(randomNum(15));
console.log(randomNum(10));

// Задание 7
function middle(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(middle(52, 67));

// Задание 8
let myDate = new Date();
console.log(myDate);

// Задание 9
let currentDate = new Date();

let day73 = 73 * 24 * 60 * 60 * 1000;
let searchDate = currentDate - day73;
let daysAgo73 = new Date(searchDate);

console.log(daysAgo73);

// Задание 10
function nowDate(date) {
    const days = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];

    const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const dayOfWeek = days[date.getDay()];

  
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `Дата: ${day} ${month} ${year} — это ${dayOfWeek}.\nВремя: ${hours}:${minutes}:${seconds}`;
}

const currentDat = new Date();
console.log(nowDate(currentDat));
