// Завдання 6: скопіювати масив і відсортувати копію за зростанням,
// вивести в консоль обидва масиви (оригінал і відсортовану копію)
const numbersList = [1, 10, 14, 2, 4, 5, 43, 34];

const sortedCopy = [...numbersList].sort((a, b) => a - b);

console.log(numbersList)
console.log(sortedCopy)
