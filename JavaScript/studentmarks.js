// You have an array of student marks. How will you find students who scored more than 70?

let students = [
    { name: "Ravali", marks: 85 },
    { name: "Rahul", marks: 45 },
    { name: "Priya", marks: 90 },
    { name: "Arun", marks: 65 },
    { name: "Sneha", marks: 75 },
    { name: "Kiran", marks: 55 }
];

let result = students.filter(function(student) {
    return student.marks > 70;
});

console.log(result);


// You have a shopping cart with product prices. How will you calculate the total price?

let prices = [100, 200, 300, 400];

let total = prices.reduce(function(sum, price) {
    return sum + price;
}, 0);

console.log(total);

// You want to show an error message when a user enters an invalid age. How will you implement this using conditional statements?

let age = 15;

if (age < 18 || age > 100) {
    console.log("Invalid age");
} else {
    console.log("Valid age");
}