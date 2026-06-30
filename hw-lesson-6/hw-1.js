import chalk from 'chalk';

function getArea(height, weight){
    console.log(`${height} * ${weight} = ${height * weight}`);
    console.log(`Площа прямокутника дорівнює ${height * weight}`);
}
console.log(chalk.green("Відповідь на перший варіант завдання"));
getArea(5, 10)
console.log(chalk.green("Відповідь на перший варіант завдання"));
getArea(2, 60)


const getArea2 = function(height, weight) {
    console.log(chalk.yellow("Відповідь на другий варіант завдання"));
    console.log(`${height} * ${weight} = ${height * weight}`);
    console.log(`Площа прямокутника дорівнює ${height * weight}`);
}

getArea2(50, 40)

const getArea3 = function(height, weight) {
    console.log(chalk.yellow("Відповідь на другий варіант завдання"));
    console.log(`${height} * ${weight} = ${height * weight}`);
    console.log(`Площа прямокутника дорівнює ${height * weight}`);
}

getArea3(150, 80)


const getArea4 = (height, weight) => {
    return height * weight;
}
console.log(chalk.blue("Відповідь на третій варіант завдання"));
console.log(("Площа прямокутника дорівнює " + (getArea4(120, 500))));