const axios = require("axios");
const {
    getWrongUrl,
    getPosts,
    getTodo,
} = require("../hw-lesson-15/hw.api");

jest.mock("axios");

describe("Axios Homework", () => {

    // ============================
    // Завдання 1
    // ============================

    test("Should handle wrong URL", async () => {

        axios.get.mockRejectedValue({
            response: {
                status: 404,
            },
        });

        await expect(getWrongUrl()).rejects.toThrow(
            "Request failed: 404"
        );
    });

    // ============================
    // Завдання 2
    // ============================

    test("Should send custom headers and params", async () => {

        axios.get.mockResolvedValue({
            status: 200,
            data: [],
        });

        await getPosts();

        expect(axios.get).toHaveBeenCalledWith(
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
    });

    // ============================
    // Завдання 3 (Success)
    // ============================

    test("Should return mocked todo", async () => {

        axios.get.mockResolvedValue({
            data: {
                id: 1,
                title: "Test Todo",
                completed: false,
            },
        });

        const result = await getTodo();

        expect(result).toEqual({
            id: 1,
            title: "Test Todo",
            completed: false,
        });
    });

    // ============================
    // Завдання 3 (Error)
    // ============================

    test("Should handle mocked error", async () => {

        axios.get.mockRejectedValue(
            new Error("Network Error")
        );

        await expect(getTodo()).rejects.toThrow(
            "Network Error"
        );
    });

});