// Завдання 3: об'єкти car1 (brand, model, year) і car2 (brand, model, owner),
// через spread зібрати їх властивості в car3, вивести car3 в консоль
const car1 = {
  brand: "BMW",
  model: "i5",
  year: 2022,
};

const car2 = {
  brand: "Mersedes",
  model: "amg221",
  owner: 4,
};

const car3 = {...car1, ...car2}
console.log(car3)