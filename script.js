

let input=document.querySelector(".input");
let btn=document.querySelectorAll("button");

let string="";

let arr=Array.from(btn);

arr.forEach(btn =>{
    btn.addEventListener("click",()=>{
        const value = btn.textContent;
        if(value==="AC"){
            string="";
            input.value=string;
        }else if(value==="DEL"){
            string=string.slice(0,-1);
            input.value=string;
        }else if(value==="="){
            try{
                string=eval(string).toString();
                input.value=string;
            }catch{
                input.value="Error";
            }
        }else{
            string+=value;
            input.value=string;
        }
    });
});

