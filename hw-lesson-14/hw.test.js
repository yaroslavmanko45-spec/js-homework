const api1 = require("./axiosClient");

const axios = require("axios");

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
});

describe("JSONPlaceholder API", () => {

    test("GET /posts/1", async () => {
        const response = await api.get("/posts/1");

        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
        expect(response.data.userId).toBe(1);
    });

    test("GET /users/1", async () => {
        const response = await api.get("/users/1");

        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
        expect(response.data.username).toBe("Bret");
    });

    test("GET /todos/1", async () => {
        const response = await api.get("/todos/1");

        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
        expect(response.data.completed).toBe(false);
    });

    test("POST /posts", async () => {
        const body = {
            title: "Its a book",
            body: "Book book",
            userId: 1
        };

        const response = await api.post("/posts", body);

        expect(response.status).toBe(201);
        expect(response.data.title).toBe(body.title);
        expect(response.data.body).toBe(body.body);
        expect(response.data.userId).toBe(body.userId);
    });

    test("POST /comments", async () => {
        const body = {
            postId: 1,
            name: "Yaroslav",
            email: "yaroslavmanko45@gmail.com",
            body: "Hello!"
        };

        const response = await api.post("/comments", body);

        expect(response.status).toBe(201);
        expect(response.data.postId).toBe(1);
        expect(response.data.email).toBe("yaroslavmanko45@gmail.com");
    });

});

