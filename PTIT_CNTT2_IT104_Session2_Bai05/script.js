
function addContact(phoneBooks, name, phoneNumber, email) {
    const contact = {
        name: name,
        phoneNumber: phoneNumber,
        email: email
    };
    phoneBooks.push(contact);
}
function displayContact(phoneBooks) {
    phoneBooks.forEach(contact => {
        console.log(`Tên: ${contact.name}, Số Điện Thoại: ${contact.phoneNumber}, Email: ${contact.email}`);
    });
}
let phoneBooks = [];
addContact(phoneBooks, "Nguyen Van A", "0123456789", "abcd@gmail.com")
displayContact(phoneBooks);