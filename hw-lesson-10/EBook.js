import { Book } from "./Book.js"

export class EBook extends Book {
    constructor(title, author, yearOfManufacture, fileFormat) {
        super(title, author, yearOfManufacture)
        this.fileFormat = fileFormat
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

    printInfo(){
        console.log(`${this.title}, ${this.author}, ${this.yearOfManufacture}, ${this.fileFormat}`)
    }

        static createFromBook(book, fileFormat) {
        return new EBook(
            book.title,
            book.author,
            book.yearOfManufacture,
            fileFormat
        )
    }
}

