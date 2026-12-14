// Задание 1
function seekSmaller(a, b) {
    if (a < b) {
        return (a);
    } else if (b < a) {
        return (b);
    } else if (b == a) {
        return (b);
    }
}

console.log(seekSmaller(8, 4));
console.log(seekSmaller(6, 6));

// Задание 2
function determinesParity(a) {
    if (a % 2 === 0) {
        return (`Число четное`);
    } else if (a % 2 !== 0) {
        return (`Число нечетное`);
    }
}

console.log(determinesParity(5));
console.log(determinesParity(10));
console.log(determinesParity(13));

// Задание 3
function calculateSquare(a) {
    return a * a;
}

console.log(calculateSquare(3));
console.log(calculateSquare(666));

// Задание 4
function correctAge(a) {
    if (a < 0) {
        return (`Вы ввели неправильное значение`);
    } else if (a >= 0 && a <= 12) {
        return (`Привет, друг!`);
    } else if (a >= 13) {
        return ('Добро пожаловать!');
    }
}

alert(correctAge(prompt("Сколько вам лет?")))

// Задание 5
function multiplyNumbers(a, b) {
    if (isNaN(Number(a)) || isNaN(Number(b))) {
        return (`Одно или оба значения не являются числом`);
    } else {
       return a * b; 
    }
}

console.log(multiplyNumbers(8, 10));
console.log(multiplyNumbers('3', 5));
console.log(multiplyNumbers(8, 'проверка'));

// Задание 6
function calculateCube() {
    let n = prompt('Введите число')

    if (isNaN(Number(n))) {
        return ('Переданный параметр не является числом');
    } else {
        let result = n ** 3;
        return `${n} в кубе равняется ${result}`; 
    }
}

console.log(calculateCube());

// Задание 7
const circle1 = {
  radius: 5,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  }
};

const circle2 = {
  radius: 10,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  }
};

console.log(circle1.getArea());
console.log(circle1.getPerimeter());

console.log(circle2.getArea());
console.log(circle2.getPerimeter());