
// 1 задание 

const user = {
  name: "Aibek",
  age: 19,
  isStudent: true,
  hasSubscription: false
};

if (user.age < 18) {
  console.log("Доступ запрещён");
}
if (user.age >= 18) {
  if (user.hasSubscription) {
    console.log("Полный доступ");
  } else if (user.isStudent) {
    console.log("Пробный доступ");
  } else {
    console.log("Доступ запрещён");
  }
}

// -----------------------------------------------------------------------------------------------------------------

// 2 задание

const numbers = [4, -2, 7, 0, -9, 3, 12, -5];

let positive = 0;
let negative = 0;
let zero = 0;
let sum = 0;
let min = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    positive++;
    sum += numbers[i];
  } else if (numbers[i] < 0) {
    negative++;
  } else {
    zero++;
  }

  if (numbers[i] < min) {
    min = numbers[i];
  }
}

console.log("Положительные числа:", positive);
console.log("Отрицательные числа:", negative);
console.log("Нули:", zero);
console.log("Сумма положительных чисел:", sum);
console.log("Минимальное число:", min);

// -----------------------------------------------------------------------------------------------------------

// 3 задание

const tasks = [
  { id: 1, title: "Learn JS", completed: true },
  { id: 2, title: "Learn CSS", completed: false },
  { id: 3, title: "Learn HTML", completed: true },
  { id: 4, title: "Learn React", completed: false },
];

const completed = tasks.filter(task => task.completed);
const titles = completed.map(task => task.title);

console.log(titles);

