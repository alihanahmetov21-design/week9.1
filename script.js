//Задание 1: Создание массива
/*
let fruits = ["Яблоко", "Банан", "Апельсин"]
console.log(fruits);
*/

//Задание 2: Доступ к элементам массива
/*
let fruits = ["Яблоко", "Банан", "Апельсин"]

console.log(fruits[0]);
console.log(fruits[2]);

fruits.push("груша")
console.log(fruits)

*/

//Задание 3: Удаление элементов из массива
/*
let fruits = ["Яблоко", "Банан", "Апельсин"];
fruits.shift();
fruits.pop();


console.log(fruits);
*/

//Задание 4: Метод `forEach`
//бұл кодты ии алдым, бұл туралы презентте жоқ! меет сұрармын.
/*let fruits = ["Яблоко", "Банан", "Апельсин", "Груша"];

fruits.forEach(function(fruit) {
  console.log(fruit);
});
*/
//Задание 5: Метод `map`
/*
let fruits = ["Яблоко", "Банан", "Апельсин", "Груша"];
let lengths = fruits.map(fruit => fruit.length);

console.log(lengths);

*/

//Задание 6: Метод `filter`
/*
let numbers = [1,2,3,4,5,6,7,8,9,10];
let evenNumbers = numbers.filter(num => num % 2 ===0);
console.log(evenNumbers);
*/

//Задание 7: Метод `reduce`
/*
let numbers = [1,2,3,4,5,6,7,8,9,10];
let sum = numbers.reduce((acc, num) => acc + num,0);
console.log(sum)
*/

//Задание 8: Метод `find` / бұл туралыда прзенттен байқамадым!
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let five = numbers.find(num => num > 5);
console.log(five);

//
//Задание 9: Соединение массивов
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = arr1.concat(arr2);
console.log(arr3);


//Задание 10: Проверка существования элемента (метод `includes`)
/*
let fruits = ["Apple", "Banana", "Cherry"];
let fruitBanana = fruits.includes("Banana");
console.log(fruitBanana); 
*/
//Задание 11: Обратный порядок массива

let fruits = ["Apple", "Banana", "Cherry"]; 
fruits.reverse();
console.log(fruits);