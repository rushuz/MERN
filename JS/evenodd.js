// // simple function
// function check(num){
//     if(num % 2 == 0){
//         console.log("Number is even");
//     }
//     else{
//         console.log("Number is odd");
//     }
// }
// check(25);

// // function expression
// const evenodd = function(num){
//     if(num % 2 == 0){
//         console.log("Number is even");
//     }
//     else{
//         console.log("Number is odd");
//     }
// }
// evenodd(4);

// // arrow fuction
// const evenodd = (num) => {
//     if(num % 2 == 0){
//         console.log("Number is even");
//     }
//     else{
//         console.log("Number is odd");
//     }
// }
// evenodd(11);

//selfinvokingfunction
((num)=>{
    if(num % 2 == 0){
        console.log("Number is even");
    }
    else{
        console.log("Number is odd");
    }
})(5);
