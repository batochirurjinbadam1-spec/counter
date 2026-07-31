const button1=document.querySelector(".plus");
const button2=document.querySelector(".minus");
const button3=document.querySelector(".refresh");
const result=document.querySelector(".result")
let count=0
const inscrease= button1.addEventListener("click", function(){
    count++
  result.textContent=count
})
const  refre=button3.addEventListener("click",function(){
    result.textContent=0
})
const down=button2.addEventListener("click",function(){
    count--
    result.textContent=count
})