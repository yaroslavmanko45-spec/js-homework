import chalk from 'chalk';

function sdsd(age){
    if (age >= 18) {
    console.log(chalk.green(`Я вже дорослий. Мені вже ${age}`));
    } else if (age < 18) {
        console.log(chalk.red(`Мені ще немає 18. Мені тільки ${age}`));
    }
}

sdsd(25)
sdsd(15)