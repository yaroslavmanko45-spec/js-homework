async function getTodoAsync() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos/1"
    );

    return await response.json()
}

async function getUserAsync() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    return await response.json()
}

async function getAllData() {
    try {
        const result = await Promise.all([
            getTodoAsync(),
            getUserAsync()
        ]);

        console.log("Promise.all:")
        console.log(result)
    } catch (error) {
        console.error(error)
    }
}

getAllData()

async function getRaceData() {
    try {
        const result = await Promise.race([
            getTodoAsync(),
            getUserAsync()
        ]);

        console.log("Promise.race:")
        console.log(result)
    } catch (error) {
        console.error(error)
    }
}

getRaceData()