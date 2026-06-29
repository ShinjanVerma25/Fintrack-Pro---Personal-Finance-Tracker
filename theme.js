let themeBtn = document.getElementById("themeBtn");
let body = document.body;
let theme = localStorage.getItem("theme");

if(theme=="dark"){
    body.classList.add("dark");
    themeBtn.innerHTML="☀️";
}

themeBtn.addEventListener("click",function(){
    body.classList.toggle("dark");
    
    if(body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML="☀️";
    }
    else{
        localStorage.setItem("theme","light");
        themeBtn.innerHTML="🌙";
    }
});