// Завдання 5: масив об'єктів users, перебрати через for...of
// з деструктуризацією прямо в циклі, вивести значення в консоль
const users = [
  { name: "Adult1", email: "adult@gmail.com", age: 33 },
  { name: "adult2", email: "test@gmail.com", age: 44 },
];

for (const{name,email, age} of users){
    console.log(name);
    console.log(email);
    console.log(age);
}
