// Завдання 2: створити вітання для двох осіб через конкатенацію рядків,
// а потім те саме вітання через шаблонний рядок
const firstPerson = "Andrii";
const secondPerson = "Olena";

const concatGreeting = "Hello, " + firstPerson + " and " + secondPerson + "!";
console.log(concatGreeting);

const templateGreeting = `Hello, ${firstPerson} and ${secondPerson}!`;
console.log(templateGreeting);
