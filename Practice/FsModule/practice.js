// const obj={
//     name:"Sourav",
//     address:{
//         state:"WB",
//         city:"Kolkata",
//         locality:"Karanjali",
//     },
//     course:["html",'css','java']
// }

// let{name:userName}=obj

// const entries=Object.entries(obj)
// // console.log(entries);

// const key=Object.keys(obj);
// // console.log(key);
// const value=Object.values(obj);
// console.log(value);

// function displayName(){
//     console.log(this);

// }
// const obj={
//     name:"Sourav",
//     showname:function(){
//         console.log(this);

//     }
// }
// obj.showname()

// let sum=5
// function add(){
//     sum++;
//     return sum;
// }

// console.log(add());
// console.log(add());
// console.log(add());

// let greet = {};
// let preet = new Object();
// greet.name = "Sourav";
// greet.title = "Halder";
// greet.age=23
// greet.Ph = 7718625824;
// // console.log(greet);

// function update(){
//     return function(){
//     console.log("Welcome to Travel Group");
    
//     }    
    
// }
// function hello(fn){
//     console.log(update(),"Sourav");
    
// }
// // console.log(update(26));
// const res=update()
// res()

let arr=[1,2,3,4,5,6,7,8,9,10]
const square=(num)=>{
    return num **2
}
const cube=(num)=>{
    return num **3
}
const finalResult=(arrow,arr)=>{
    emptyArr=[]
    for(let number of arr){
        emptyArr.push(arrow(number))
    }
    return emptyArr
}
const result=finalResult(cube,arr)
console.log(result);





