setTimeout(function(){
    console.log("timer expired");
}, 5000);
function x(y){
    console.log("x");
    y();
}
x(function y(){
    console.log("y");
});
