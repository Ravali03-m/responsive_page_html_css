let num1=20;
let num2=10;
const add=(a,b)=>(a+b);
const sub=(a,b)=>(a-b);
function mul(a,b){
    return a*b;
}
const div=(a,b)=>{
    if(b===0){
        return "cannot divide by zero";
    }
    return a/b;
}
console.log(add(num1,num2));
console.log(sub(num1,num2));
console.log(mul(num1,num2));
console.log(div(num1,num2));
console.log(div(20,0));


// BMI Calculator

const bmicalculator=(height,weight)=>{
    let bmi=weight/(height**2);
    return bmi;
}
console.log(bmicalculator(56,5.2));
