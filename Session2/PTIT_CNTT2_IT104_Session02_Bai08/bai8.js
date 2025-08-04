function displayUserInfo(user) {
    const name = user.name;
    const age = user.age;
    const city = user.location.city;
    const country = user.location.country;
    let jobTitle = "unknown";
    let company = "unknown";

    if (user.job) {
        jobTitle = user.job.title;
        company = user.job.company;
    }
    let email = "unknown";
    let phone = "unknown";
    if (user.contact) {
        email = user.contact.email;
        phone = user.contact.phone;
    }
    const result = name +"is"+age +"years old,lives in"+ city + ","+country +
        ",works as" + jobTitle + "at "+company + "and can be contacted via " +
        email + "or" + phone;

    return result;
}

console.log(displayUserInfo({
    name: "Anna",
    age: 30,
    location: { city:"Da Nang",country:"Vietnam"}
}));

console.log(displayUserInfo({
    name: "John",
    age: 25,
    location: { city:"Hanoi",country:"Vietnam"},
    contact: { email:"john@example.com", phone: "0123456789"},
    job: { title: "Developer",company:"Tech Corp"}
}));

