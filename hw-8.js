function rockPaperScissors() {
    const arrTri = ['Камень', 'Ножницы', 'Бумага'];
    let round = 0;
    let userScore = 0;
    let compScore = 0;

    while (round < 3) {
        const randomComp = arrTri[Math.floor(Math.random() * arrTri.length)];
        let userInput = prompt(`Раунд ${round + 1} из 3\nВыберете:\n 1. Камень\n 2. Ножницы\n 3. Бумага`);

        if (userInput === null) {
            alert('Игра прервана');
            return;
        }

        const userChoice = Number(userInput);
        if (userInput.trim() === "" || isNaN(userChoice) || userChoice > 3 || userChoice < 1) {
            alert('Некорректный ввод! Введите число от 1 до 3')
            continue;
        }

        const userWord = arrTri[userChoice - 1];
    
        if (userWord === randomComp) {
            alert('Ничья!');
            round++;
        } else if (
        (userWord === 'Камень' && randomComp === 'Бумага') || 
        (userWord === 'Ножницы' && randomComp === 'Камень') || 
        (userWord === 'Бумага' && randomComp === 'Ножницы') 
        ){
            alert('Это проигрыш, чувак');
            round++;
            compScore++;
        } else if (
        (userWord === 'Камень' && randomComp === 'Ножницы') || 
        (userWord === 'Ножницы' && randomComp === 'Бумага') || 
        (userWord === 'Бумага' && randomComp === 'Камень') 
        ){
            alert('Поздравляю! Ты победил');
            round++;
            userScore++;
        }
    }
    alert(`Игра окончена! Счёт:\nВы: ${userScore}\nКомпьютер: ${compScore}`)
}

// Задание 1
const people = [
   { name: 'Глеб', age: 29 },
   { name: 'Анна', age: 17 },
   { name: 'Олег', age: 7 },
   { name: 'Оксана', age: 47 }
];

people.sort((a, b) => a.age - b.age);
console.log(people);

// Задание 2
function isPositive(num) {
    return num > 0;
}
function isMale(person) {
    return person.gender === 'male';
}
function filter(arr, ruleFunction) {
    const output = [];

    for (let i = 0; i < arr.length; i++) {
        if (ruleFunction(arr[i])) {
            output.push(arr[i]);
        }
    }
    return output;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleGender = [
   {name: 'Глеб', gender: 'male'},
   {name: 'Анна', gender: 'female'},
   {name: 'Олег', gender: 'male'},
   {name: 'Оксана', gender: 'female'}
];

console.log(filter(peopleGender, isMale));

// Задание 3
const timerId = setInterval(() => {
    let myDate = new Date;
    console.log(myDate);
}, 3000);
    
setTimeout(() => {
    clearInterval(timerId);
    console.log('30 секунд прошло');
}, 1000 * 30);

// Задание 4
function delayForSecond(callback) {
    setTimeout(() => {
    callback();
    }, 1000);
}

delayForSecond(function () {
   console.log('Привет, Глеб!');
})

// Задание 5
// Функция delayForSecond через 1 секунду пишет в консоль 
// «Прошла одна секунда», а затем вызывает переданный колбэк
function delayForSecond(cb) {
    setTimeout(() => {
        console.log('Прошла одна секунда');
        if(cb) {  cb(); }
    }, 1000)
}

// Функция sayHi выводит в консоль приветствие для указанного имени
function sayHi (name) {
    console.log(`Привет, ${name}!`);
}

// Код выше менять нельзя

// Нужно изменить код ниже:
delayForSecond(() => sayHi('Глеб'));
