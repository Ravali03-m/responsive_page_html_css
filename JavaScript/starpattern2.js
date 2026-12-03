// * * * * *
// * * * *
// * * *
// * *
// *
let pattern="";
for(let i=5;i>=1;i--){
    for(let j=1;j<=i;j++){
        pattern+="*";
    }
    pattern+="\n"
}
console.log(pattern);
console.log("\n");

// 1
// 12
// 123
// 1234
// 12345


for(let i=1;i<=5;i++){
    for(let j=1;j<=i;j++){
        pattern+=j;
    }
    pattern+="\n";
}
console.log(pattern);
console.log("\n");


// 12345
// 1234
// 123
// 12
// 1

for(let i=5; i>=1;i--){
    for(let j=1; j<=i;j++){
        pattern+=j;
    }
    pattern+="\n";
}
console.log(pattern);
console.log("\n");

// multiplication table

console.log(pattern);


let number=5;
for(let i=1;i<=10;i++){
     console.log(`${number}*${i}=${number*i}`);
}
