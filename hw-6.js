const quiz = [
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
/*const numbs = [1, 5, 4, 10, 0, 3];

for (let num of numbs) {
    console.log(num);
    if (num === 10) {
        break;
    }
}

// Задание 2
const index = numbs.indexOf(4);
console.log(index);

// Задание 3 
const arr = [1, 3, 5, 10, 20];
const result = arr.join(' ');
console.log(result);

// Задание 4
const muchArr = [];

for (let i = 0; i < 3; i++) {
    const element = [];
    for (let f = 0; f < 3; f++) {
        element.push(1);
    }
    muchArr.push(element)
}

console.log(muchArr);

// Задание 5 
const arrPlus = [1, 1, 1];
arrPlus.push(2, 2, 2);

console.log(arrPlus);

// Задание 6
const arrSort = [9, 8, 7, 'a', 6, 5];
arrSort.sort();
arrSort.pop();

console.log(arrSort);

// Задание 7
const guessNumber = [9, 8, 7, 6, 5];
let answerNum = Number(prompt(`Угадайте число`));
let checkNumber = guessNumber.includes(answerNum);

if (checkNumber == true) {
    alert(`Угадал!`);
} else {
    alert(`Не угадал`);
}

// Задание 8
const reversNum = 'abcdef';
let strNum = reversNum.split('');
let revNum = strNum.reverse('');
let endRevNum = revNum.join('');

console.log(endRevNum);

// Задание 9
const doubleArray = [[1, 2, 3],[4, 5, 6]];
let merger = doubleArray.flat();

console.log(merger);

// Задание 10
const sumNum = [1, 5, 7, 8, 9];
for (let index = 0; index < sumNum.length - 1; index ++) {
    console.log(sumNum[index] + sumNum[index + 1]);
}

// Задание 11
function cvadNum(arrCvad) {
    return arrCvad.map(num => num ** 2);
}

console.log(cvadNum([1, 2, 3, 4, 5]));

// Задание 12
function funString(arrString) {
    return arrString.map(word => word.length);
}
const words = ['гидроэлектростанция', 'кошка', 'длинношеее'];
console.log(funString(words));

// Задание 13
function negativeNum(arrNegative) {
    return arrNegative.filter(num => num < 0);
}

const numbers = [1, -1, -7, 3, -9, 8];
console.log(negativeNum(numbers));

// Задание 14
const evenNumber = [];
for (let i = 0; i < 10; i++) {
    const randomNum = Math.floor(Math.random() * 10);
    evenNumber.push(randomNum);
}
const evenNumberEnd = evenNumber.filter(num => num % 2 === 0);

console.log('Исходный массив:', evenNumber);
console.log('Чётные числа:', evenNumberEnd);

// Задание 15
const arrMult = [];
for (let i = 0; i < 6; i++) {
    const randomNum = Math.floor(Math.random() * 10);
    arrMult.push(randomNum);
}
let sumNumber = arrMult.reduce((intermediate, value) => intermediate + value);
const average = sumNumber / arrMult.length;

console.log('Массив:', arrMult);
console.log('Среднее арифметическое:', average);*/