const users = [
    {
        name: "Yaroslav",
        email: "yaroslav@gmail.com",
        age: 25
    },
    {
        name: "Anna",
        email: "anna@gmail.com",
        age: 22
    },
    {
        name: "Ivan",
        email: "ivan@gmail.com",
        age: 30
    }
];

for (const { name, email, age } of users) {
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Age: ${age}`);
}