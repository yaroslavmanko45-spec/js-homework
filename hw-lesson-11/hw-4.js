class TodoService {
    async getTodo() {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos/1"
        );

        return await response.json()
    }
}

class UserService {
    async getUser() {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        return await response.json()
    }
}

const todoService = new TodoService()
const userService = new UserService()

Promise.all([
    todoService.getTodo(),
    userService.getUser()
])
    .then(data => console.log(data))
    .catch(error => console.error(error))