import Book from "./Book.js";
import EBook from "./EBook.js";

// 1. створіть кілька екземплярів Book і викличте printInfo() для кожного
const book1 = new Book("1984", "George Orwell", 1949);
const book2 = new Book("Dune", "Frank Herbert", 1965);

book1.printInfo();
book2.printInfo();

// 2. створіть екземпляр EBook і викличте printInfo()
const ebook1 = new EBook("Clean Code", "Robert Martin", 2008, "PDF");
ebook1.printInfo();

// 3. скористайтесь геттерами/сеттерами — наприклад, змініть якусь
// властивість через сеттер і виведіть її через геттер
book1.title = "1984 (updated edition)";
console.log(book1.title);

// 4. Book.findOldest(...) — передайте масив з екземплярів
// і Book, і EBook, виведіть результат у консоль
const allBooks = [book1, book2, ebook1];
const oldestBook = Book.findOldest(allBooks);
console.log("Oldest book:");
oldestBook.printInfo();

// 5. EBook.fromBook(...) — передайте екземпляр Book і рядок формату,
// виведіть отриманий EBook у консоль
const digitalDune = EBook.fromBook(book2, "EPUB");
digitalDune.printInfo();
