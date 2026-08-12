// Завдання 2: рекурсивна функція, яка виводить num у консоль
// і викликає себе зі зменшеним значенням, поки num не стане <= 0

function countdown(n) {
    if (n <= 0) {
        return;
    }
    console.log(n);
    countdown(n - 1);

}

countdown(3);