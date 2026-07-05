import { Book } from "./Book.js";
import { EBook } from "./EBook.js";

const harryPotter = new Book("Гаррі Поттер і філософський камінь", "Дж.К. Ролінґ", 1997)
const quietPlace = new Book("Тихе місце", "Джон Красінські", 2018)

harryPotter.printInfo()
quietPlace.printInfo()

const book3 = new EBook("Гаррі Поттер і філософський камінь", "Дж.К. Ролінґ", 2001, "EPUB")

book3.printInfo()

const oldestBook = Book.findOldestBook([harryPotter, quietPlace, book3,])

console.log("Oldest book:")
oldestBook.printInfo()

const ebook = EBook.createFromBook(
    harryPotter,
    "PDF"
);

ebook.printInfo();