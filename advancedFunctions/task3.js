// Завдання 3: функція divide(numerator, denominator) з валідацією
// (кидає помилку, якщо denominator === 0 або аргумент не число),
// виклики огорнуті в try/catch/finally

function divide(numerator, denominator) {
  if (typeof numerator !== "number" || typeof denominator !== "number") {
    throw new Error("Both arguments must be numbers");
  }

  if (denominator === 0) {
    throw new Error("Denominator cannot be zero");
  }

  return numerator / denominator;
}

try {
  console.log(divide(10, 2));
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Робота завершена");
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Робота завершена");
}

try {
  console.log(divide(10, "abc"));
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Робота завершена");
}
