let arr=[10,20,30,40,2,3];
let largest=0;
for(let i=0;i<arr.length;i++){
    if(largest<arr[i]){
        largest=arr[i];
    }
}
console.log("The largest no is:" + largest);