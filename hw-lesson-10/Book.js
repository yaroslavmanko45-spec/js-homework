export class Book {
    constructor(title, author, yearOfManufacture){
        this.title = title
        this.author = author
        this.yearOfManufacture = yearOfManufacture
    }

    get title(){
        return this._title
    }

    get author(){
        return this._author
    }

    get yearOfManufacture(){
        return this._yearOfManufacture
    }

    set title(value){
        if(typeof value !== "string" || value === "integer")
           throw new Error("Title") 
        this._title = value
    }

    set author(value){
        if(typeof value !== "string" || value === "integer")
           throw new Error("Author") 
        this._author = value
    }

    set yearOfManufacture(value){
         if (!Number.isInteger(value) || value <= 0) {
            throw new Error("Year must be a positive integer");
        }
        this._yearOfManufacture = value
    }

    printInfo(){
        console.log(`${this.title}, ${this.author}, ${this.yearOfManufacture}`)
    }

    static findOldestBook(books) {
        return books.reduce((oldest, current) =>
            current.yearOfManufacture < oldest.yearOfManufacture
                ? current
                : oldest
        )
    }
}



