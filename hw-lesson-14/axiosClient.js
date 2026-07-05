const axios = require("axios");

const api1 = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
});

api1.interceptors.request.use(config => {
    console.log("REQUEST:");
    console.log(config.method.toUpperCase(), config.url);

    return config;
});

api1.interceptors.response.use(response => {
    console.log("RESPONSE:");
    console.log(response.status, response.config.url);

    return response;
}, error => {
    console.error(error.message);

    return Promise.reject(error);
});

module.exports = api1;