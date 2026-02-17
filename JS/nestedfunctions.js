// function mainFunction(){
//     function posts(){
//         console.log("Posts function");
//     }
//     function videos(){
//         console.log("Videos functions")
//     }

//     posts();
//     videos();
// }

// mainFunction();

function function1(num1){       //step3
    function function2(num2){
        return num1+num2;   //step4
    }
    return function2;   //step5
}

function myFunction(){
    console.log(function1(10)(20)) //step3
}
myFunction(); //step 1