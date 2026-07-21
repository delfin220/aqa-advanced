// Завдання 4: обчислення площі кола, площі прямокутника та об'єму циліндра,
// результати округлені до 2 знаків після крапки

// 4.1 — площа кола: π * radius^2
const circleRadius = 5;
const circleArea = (Math.PI * circleRadius ** 2).toFixed(2);
console.log(circleArea);

// 4.2 — площа прямокутника: length * width
const length = 8;
const width = 4;
const rectangleArea = (length * width).toFixed(2);
console.log(rectangleArea);

// 4.3 — об'єм циліндра: π * radius^2 * height
const cylinderRadius = 3;
const height = 10;
const cylinderVolume = (Math.PI * cylinderRadius ** 2 * height).toFixed(2);
console.log(cylinderVolume);
