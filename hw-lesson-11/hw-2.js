function getTodo(todoId){
    return fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`)
}

getTodo(1).then(response => response.json()).then(body => console.log(body)).catch(error => console.log("Error"))


function getUser(userId){
    return fetch(`https://jsonplaceholder.typicode.com/todos/${userId}`)
}

getUser(1).then(response => response.json()).then(body => console.log(body)).catch(error => console.log("Error"))

const allPromises = Promise.all([
    getTodo(),
    getUser()
]);

allPromises
    .then(data => {
        console.log("Promise.all:")
        console.log(data)
    })
    .catch(error => {
        console.error(error)
    });

    const racePromises = Promise.race([
    getTodo(),
    getUser()
]);

racePromises
    .then(data => {
        console.log("Promise.race:")
        console.log(data)
    })
    .catch(error => {
        console.error(error)
    })