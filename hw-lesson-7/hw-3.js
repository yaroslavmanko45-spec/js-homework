function divide(numerator, denominator) {
    if (typeof numerator !== "number" || typeof denominator !== "number") {
        throw new Error("Обидва аргументи повинні бути числами");
    }

    if (denominator === 0) {
        throw new Error("Ділення на нуль неможливе");
    }

    return numerator / denominator;
}

// Успішний виклик
try {
    console.log(divide(10, 2));
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Робота завершена");
}

// Ділення на нуль
try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Робота завершена");
}

// Один з аргументів не число
try {
    console.log(divide("10", 2));
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Робота завершена");
}