import chalk from 'chalk';

let personOne = 'Vlad';
let personTwo = 'Yaroslav';

let greeting = "Congratulations " + personOne + " and " + personTwo + "!";

let invite = `We invite you to our restaurant ${personOne} and ${personTwo}!`;

console.log(chalk.yellow(greeting));
console.log(chalk.green(invite));
