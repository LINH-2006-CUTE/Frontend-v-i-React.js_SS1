const response = {
                data: {
                    id: 1,
                    title: "Destructuring in JavaScript",
                    author: {
                        name: "Dev",
                        email: "Dev@gmail.com",
                    },
                },
            };

console.log(`Title: ${response.data.title}`);
console.log(`Author: ${response.data.author.name}`);
console.log(`Email: ${response.data.author.email}`);

