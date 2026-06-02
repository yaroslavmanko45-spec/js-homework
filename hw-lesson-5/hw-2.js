let averageGrade = 45;

switch (true){
    case averageGrade > 0 && averageGrade <= 20:
        console.log("Не погано")
        break;

    case averageGrade > 20 && averageGrade <= 40:
        console.log("Вже краще")
        break;
    
    case averageGrade > 40 && averageGrade <= 60:
        console.log("Майже відмінно")
        break;
    
    case averageGrade > 60 && averageGrade  <= 80:
        console.log("Відмінно")
        break;
}