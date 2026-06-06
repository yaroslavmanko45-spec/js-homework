const massive = [1, 5, 0, 0, -2, -5, 10, -70];

let positiveCount = 0;
let negativeCount = 0;
let zeroCount = 0;


for (const num of massive) {
    if (num > 0){
        positiveCount++;
    }
}

for (const num of massive) {
    if (num < 0){
        negativeCount++;
    }
}

for (const num of massive) {
    if(num == 0){
        zeroCount++;
    }
}
console.log(`Кількість позитивних чисел: ${positiveCount}`);
console.log(`Кількість негативних чисел: ${negativeCount}`);
console.log(`Кількість нульових чисел: ${zeroCount}`);