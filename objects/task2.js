// Завдання 2: об'єкт book (title, author, year), деструктуризувати
// title та author з book і вивести ці змінні в консоль
const book = {
  title: "Testing book",
  author: "Andrii",
  year: "1994",
};

const {title, author} = book;

console.log(title);
console.log(book);
console.log(author);

