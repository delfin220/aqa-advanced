// Завдання 2: за допомогою map створити новий масив,
// де кожен елемент = елемент вихідного масиву * його індекс
const initialArray = [1, 2, 3, 4, 5];

const squares = initialArray.map(function (element, index) {
    return element * index
})

console.log(squares)