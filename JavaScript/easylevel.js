// Write a program to reverse a string.

let str="Hello";
let reverse="";
for(let i=str.length-1 ; i>=0; i--){
    reverse+=str[i];
}
console.log("The reverse of String " + str + " is :" + reverse);
console.log("\n");


// Write a program to print a multiplication table.

let number=5;
for(let i=1; i<=10; i++){
    console.log(`${number} * ${i} = ${number*i}`);
}
console.log("\n");

// * Write a function to add two numbers.

// * Write a function to find the square of a number.

function add(a,b){
    return a+b;
}
function square(a){
    return a**2;
}
console.log(add(4,5));
console.log(square(4));

console.log("\n");

// Write a program to find the sum of array elements.

let array=[1,2,3,4,5];
let sum=0;
for(let i=0;i<=array.length-1;i++){
sum += array[i];
}
console.log("The sum of array elements is: " + sum);

console.log("\n");

// * Write a program to count vowels in a string.


let string="Ravali";
let count=0;
for(let i=0;i<=string.length-1;i++){
 if(string[i]==='a'||string[i]==='e'||string[i]==='i'|| string[i]==='o'||string[i]==='u'){
    count++;
 }
}
console.log("The number of Vowles in the string is: " + count);

console.log("\n");

// * Write a program to check whether a number is positive, negative or zero.

let number1=[10,-20,0,30,-50];
for(let i=0; i<number1.length; i++){
    if(number1[i]>0){
        console.log(number1[i] + " is a postive number");
    }
    else if(number1[i]<0){
        console.log(number1[i] + "is a negative number");
    }
    else{
        console.log(number1[i] + " is zero");
    }
}
console.log("\n");


// Write a program to find the length of a string without using the length property.

let string1="ravali";
let counter=0;
for(let i=0; string1[i]!==undefined; i++){
 counter++;
}
console.log("The length of a String is: "+ counter);
console.log("\n");

// Write a program to find the largest of three numbers.

let number2=[1,10,20];
  let largest=number2[0];
for(let i=1;i<number2.length;i++){
    if(largest<number2[i]){
        largest=number2[i];
    }
}
console.log("The largest of three numbers is:", largest);
console.log("\n");

// Write a program to check whether a number is even or odd.

let number3=45;
if(number3 %2 ===0){
    console.log("Even number");
}
else{
    console.log("Odd number")
}
console.log("\n");