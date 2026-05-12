function time(){
   for(let i=1;i<=5;i++){
      setTimeout(function (){
         console.log(`Time ${i}`);
         
      },5000)
   }
}
time()