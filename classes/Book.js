// Клас Book: властивості title (назва), author (автор), year (рік видання)

class Book {
  constructor(title, author, year) {
    this._title = title
    this._author = author
    this._year = year

  }

get title() {
  return this._title
}

set title(value) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error("Title must be a non-empty string");
  }
  this._title = value;
}

get author() {
  return this._author
}

set author(value) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error("Author must be a non-empty string");
  }
  this._author = value;
}

get year() {
  return this._year
}

set year(value) {
  if (typeof value !== "number" || value <= 0) {
    throw new Error("Year must be a positive number");
  }
  this._year = value;
}

  printInfo() {
    console.log(`${this.title} by ${this.author}, ${this.year}`)
  }

  static findOldest(books) {
    let oldest = books[0]
    for (const book of books){
      if (book.year < oldest.year) {
        oldest = book
      }
    }
    return oldest
  }
}

export default Book;
