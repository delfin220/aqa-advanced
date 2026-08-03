// Завдання 1: обчислити площу прямокутника (width * height)
// трьома способами — function declaration, function expression, arrow function

function getAreaDeclaration(width, height) {
  return width * height;
}

const getAreaExpression = function (width, height) {
  return width * height;
};

const getAreaArrow = (width, height) => width * height;

console.log(getAreaDeclaration(5, 10));
console.log(getAreaExpression(5, 10));
console.log(getAreaArrow(5, 10));
