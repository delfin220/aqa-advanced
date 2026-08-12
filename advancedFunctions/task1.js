// Завдання 1: функція handleNum(num, handleEven, handleOdd) —
// приймає число і два колбеки, викликає потрібний залежно від парності числа
function handleNum(num, handleEven, handleOdd) {
  if (num % 2 === 0) {
    handleEven();
  } else {
    handleOdd();
  }
}

function handleEven() {
  console.log("number is even");
}

function handleOdd() {
  console.log("number is odd");
}

handleNum(4, handleEven, handleOdd);
handleNum(7, handleEven, handleOdd);
