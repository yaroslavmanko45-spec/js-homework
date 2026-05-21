import chalk from 'chalk';

let yaroslav = 17;
let vlad = 29;
let nikita = 18;
let maria = 27;

let isThere18 = yaroslav >= 18; 
let isThere18_1 = vlad <= 18;
let isThere18_2 = nikita === 18;
let isThere18_3 = maria != 18;

console.log(chalk.green(isThere18)); // false
console.log(chalk.red(isThere18_1)); // false
console.log(chalk.yellow(isThere18_2)); // true
console.log(chalk.blue(isThere18_3)); // true