const axios = require("axios");

// Завдання 1
async function getWrongUrl() {
    try {
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/wrong-url"
        );

        return response.data;
    } catch (error) {
        throw new Error(`Request failed: ${error.response.status}`);
    }
}

// Завдання 2
async function getPosts() {
    return axios.get(
        "https://jsonplaceholder.typicode.com/posts",
        {
            headers: {
                Authorization: "Bearer token123",
                "Custom-Header": "QA-Test",
            },
            params: {
                userId: 1,
            },
        }
    );
}

// Завдання 3
async function getTodo() {
    const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos/1"
    );

    return response.data;
}

module.exports = {
    getWrongUrl,
    getPosts,
    getTodo,
};