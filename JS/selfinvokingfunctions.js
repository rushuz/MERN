// for cookies popus or templates 
//IIFE Immediately Invoked Function Expression
(function (){
    console.log("IIFE");
})();

(()=>{
    console.log("IIFE");
})();

((name)=>{
    console.log("My name is "+name);
})("Rushabh");