//forEach — Есть массив имён ['Алина', 'Борис', 'Вера']. Выведи каждое имя в консоль с помощью forEach.
// const names = ['Алина', 'Борис', 'Вера'];
// names.forEach(name=> console.log(name));
// console.log(names)

//map — Есть массив чисел [1, 2, 3, 4, 5]. Создай новый массив, где каждое число умножено на 3.
// const num = [1 , 2 , 3]
// const newNum = num.map(num => num * 3)
// console.log(newNum)

//map — Есть массив объектов [{name: 'Али', age: 20}, {name: 'Бек', age: 25}]. Создай новый массив, содержащий только имена.
// const people = [{name: 'Али', age: 20}, {name: 'Бек', age: 25}]
// const namesOnly = people.map(person => person.name)
// console.log(namesOnly)

//filter — Есть массив [10, 25, 3, 47, 8, 60]. Отфильтруй только те числа, которые больше 20.

// const numbers = [10, 25, 3, 47, 8, 60]
// const filterNum = numbers.filter((num) =>{
//     return num > 20
// } )

//filter + map — Из массива товаров с ценами оставь только те, что дешевле 100, и верни их названия.

const products = [
    {name: 'Товар 1', price: 50},
    {name: 'Товар 2', price: 150},
    {name: 'Товар 3', price: 80},
    {name: 'Товар 4', price: 200}
]
const cheapProducts = products.filter(product => product.price < 100)
const cheapProductNames = cheapProducts.map(product => product.name)
console.log(cheapProductNames)

//reduce — Найди сумму всех элементов массива [5, 10, 15, 20, 25] с помощью reduce.

const n = [5, 10, 15, 20, 25]
const nRed = n.reduce((acc, cur) => acc + cur, 0)
console.log(nRed)

//some / every — Есть массив оценок [4, 5, 3, 5, 4]. Проверь: есть ли хоть одна пятёрка (some) и все ли оценки выше 2 (every).
const grades = [4, 5, 3, 5, 4]
const hasFive = grades.some(grade => grade ===5 )
const allAboveTwo= grades.every(grade => grade > 2)
console.log(hasFive)
console.log(allAboveTwo)

//sort — Отсортируй массив [40, 1, 5, 200, 13] по возрастанию. Затем по убыванию.

const arr = [40, 1, 5, 200, 13]
const sortedAsc = arr.slice().sort((a, b) => a - b)
const sortedDesc = arr.slice().sort((a, b) => b - a)
console.log(sortedAsc)
console.log(sortedDesc)


//

const fruits = ['яблоко', 'банан', 'киви']

const fruitsIn = fruits.includes('банан')
const fruitsIn2 = fruits.indexOf('банан') 
console.log(fruitsIn)
console.log(fruitsIn2)
