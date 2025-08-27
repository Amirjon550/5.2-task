// 1. Phone
/**class Phone {
  constructor(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
  }
  getInfo() {
    return ${this.brand} ${this.model} - $${this.price};
  }
  applyDiscount(percent) {
    let discount = (this.price * percent) / 100;
    return this.price - discount;
  }
}
*/
// 2. Student
/**class Student {
  constructor(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;
  }
  introduce() {
    return My name is ${this.name}, I am ${this.age} years old, grade: ${this.grade};
  }
  getStatus() {
    return this.grade < "C" ? "Excellent" : "Needs Improvement";
  }
}
*/
// 3. Car
/**class Car {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }
  getInfo() {
    return ${this.brand} ${this.model} ${this.year};
  }
  getStatus() {
    return this.year < 2015 ? "Old car" : "Modern car";
  }
}
*/
// 4. Ticket
/**class Ticket {
  constructor(event, price, seat) {
    this.event = event;
    this.price = price;
    this.seat = seat;
  }
  getDetails() {
    return Concert: ${this.event}, Seat: ${this.seat}, Price: $${this.price};
  }
  upgradeSeat(newSeat) {
    this.seat = newSeat;
    return Seat upgraded to ${this.seat};
  }
}
*/
// 5. Book
/**class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }
  getSummary() {
    return Kitob: ${this.title}, Muallif: ${this.author}, Yil: ${this.year};
  }
  getType() {
    return this.year < 2000 ? "Classic book" : "Modern book";
  }
}

*/
// === TEST qilish ===

// 1. Phone
/**let phone = new Phone(
  prompt("Phone brand kiriting:"),
  prompt("Phone model kiriting:"),
  +prompt("Phone price kiriting:")
);
console.log(phone.getInfo());
console.log("After discount (10%): $" + phone.applyDiscount(10));
localStorage.setItem("phone", JSON.stringify(phone));

// 2. Student
let student = new Student(
  prompt("Talaba ismi:"),
  +prompt("Talaba yoshi:"),
  prompt("Talaba grade (A,B,C...):")
);
console.log(student.introduce());
console.log("Status:", student.getStatus());
localStorage.setItem("student", JSON.stringify(student));

// 3. Car
let car = new Car(
  prompt("Car brand:"),
  prompt("Car model:"),
  +prompt("Car year:")
);
console.log(car.getInfo());
console.log(car.getStatus());
localStorage.setItem("car", JSON.stringify(car));

// 4. Ticket
let ticket = new Ticket(
  prompt("Event nomi:"),
  +prompt("Ticket price:"),
  prompt("Seat:")
);
console.log(ticket.getDetails());
let newSeat = prompt("Yangi joy (upgrade)?");
if(newSeat){
  console.log(ticket.upgradeSeat(newSeat));
}
localStorage.setItem("ticket", JSON.stringify(ticket));

// 5. Book
let book = new Book(
  prompt("Book title:"),
  prompt("Book author:"),
  +prompt("Book year:")
);
console.log(book.getSummary());
console.log(book.getType());
localStorage.setItem("book", JSON.stringify(book));*/