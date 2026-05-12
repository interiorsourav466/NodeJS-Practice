
function sum(){
    let s=0
    for(let num in arguments){
        s+=num
    }
    console.log(s);
    
}
sum(1,2,3,4)

