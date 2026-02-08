const taskBar = document.getElementsByClassName("taskBar")[0];
const startMenu = document.getElementsByClassName("startMenu")[0];

taskBar.addEventListener("click",()=>{
    console.log("hello")
   if(startMenu.style.bottom === '-605px'){
    startMenu.style.bottom = "58px";
   }
   else{
    startMenu.style.bottom = "-605px";
   }
});