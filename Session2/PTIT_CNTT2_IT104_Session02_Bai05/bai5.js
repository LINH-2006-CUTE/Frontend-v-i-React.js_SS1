let phoneBooks = [];
function addContact(name, phone, email) {
  const contact = {
    name: name,
    phone: phone,
    email: email,
  };
  phoneBooks.push(contact);
}
function contact() {
  console.log("Danh bạ:");
  for (let i = 0; i < phoneBooks.length; i++) {
    const phone = phoneBooks[i];
    phoneonsole.log(`${i + 1}. Tên: ${phone.name}, SĐT: ${phone.phone}, Email:${phone.email}`);
  }
}

addContact("Linh","0901234567","linh@gmail.com");
addContact("Phanh","016584565","phanh@gmail.com");

contact();
