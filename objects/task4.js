// Завдання 4: об'єкт person (firstName, lastName, age),
// додати властивість email, видалити age, вивести оновлений об'єкт
const person = {
  firstName: "Andrii",
  lastName: "terzeman",
  age: 30,
};

person.email = "ya.terzeman@gmail.com"
delete person.age

console.log(person)
