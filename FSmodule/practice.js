// let text = "Hello World";

// let position = text.indexOf("World");

// console.log(position);

// Original string
// let str = 'Departed Train';

// // Finding index of occurrence of 'Train'
// let index = str.indexOf('Train');
// console.log(index);

// JavaScript to illustrate indexOf() method

// Original string
// let str = 'Departed Train';

// // Finding index of occurrence of 'Train'
// let index = str.indexOf('ed Tr');

// console.log(index);

// Original string
// let str = 'Departed Train';

// // Finding index of occurrence of 'Train'
// let index = str.indexOf('train');

// console.log(index);

// let url = "https://www.geeksforgeeks.org/javascript";
// let domain = url.substring(8, 29); // Extract the domain
// let path = url.substring(29);      // Extract the path

// console.log(domain);
// console.log(path);

// let email = "user@example.com";
// let domain = email.substring(email.indexOf('@') + 1);

// console.log(domain);

// let fName = "report.pdf";
// let ext = fName.substring(fName.lastIndexOf('.') + 1);

// console.log(ext);

// const student="Sourav Halder";
// const greet="hello"

// console.log({student,greet});
// const obj={
//     name:"Sourav Halder",
//     greet:function(a,b){
//     return a+b
//     },
//     greet1:(a,b)=>{
//         return a+b;
//     }
// }
// for(let key in obj){
//     console.log(obj[key]);
    
// }

// let obj1={name:"Sourav"}
// let obj2={age:"23"}

// let obj={...obj1,...obj2}
// console.log(obj);


// let obj = { name: "Sourav", age: 23 };
// console.log(Object.values(obj));

// Creating function name func1
// function func1() {
// }
// // Creating function name func2
// function func2(a, b) {
// }
// console.log("Name of the function func1 is: "
//     , func1.name)
// console.log("Name of the function func2 is: "
//     , func2.name)

// // Logging return type to console
// console.log("Type of func.name is: "
//     , typeof (func2.name))

let obj = {
    function1: function functionName1() { },

    function2: () => {
        console.log("function2 is running")
    },
    function3: () => {
        obj.function2();
    },
}
obj.function3()
// Calling object function1 but function 
// name is functionName1
console.log("Name of the function function1 is: "
    , obj.function1.name)
console.log("Name of the function function3 is: "
    , obj.function3.name)




