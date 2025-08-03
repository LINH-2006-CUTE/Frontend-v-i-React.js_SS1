const createUser = (name, age, role) =>  {
    return {
        name: name,
        age: age,
        role: role,
    
}
};

const user1 = createUser("Dev");
const user2 = createUser("Nguyen Van B", 22, "Student");
console.log(user1);
console.log(user2);
