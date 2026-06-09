const car1 = {
    brand: "Ford",
    model: "X/2",
    year: 2045
}

const car2 = {
    ...car1,
    owner: "Vlad"
}

const car3 = {
    ...car2,
}

console.log(car3)