// Клас EBook успадковує Book і додає властивість "формат файлу" (fileFormat)

import Book from "./Book.js";

class EBook extends Book {
  constructor(title, author, year, fileFormat) {
    super(title, author, year); // викликає конструктор Book

    this._fileFormat = fileFormat;
  }

  get fileFormat() {
    return this._fileFormat;
  }

  set fileFormat(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("File format must be a non-empty string");
    }
    this._fileFormat = value;
  }

  printInfo() {
    super.printInfo();
    console.log(`Format: ${this.fileFormat}`);
  }

  // статичний метод, який приймає (bookInstance, fileFormat)
  // і повертає новий екземпляр EBook, зібраний на основі даних bookInstance
  static fromBook(bookInstance, fileFormat) {
    return new EBook(bookInstance.title, bookInstance.author, bookInstance.year, fileFormat);
  }
}

export default EBook;
