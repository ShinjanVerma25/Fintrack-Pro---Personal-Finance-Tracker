let form = document.getElementById("loginForm");
let message = document.getElementById("message");

if(localStorage.getItem("currentUser")){
    window.location.href = "dashboard.html";
}

form.addEventListener("submit", function(event){
    event.preventDefault();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let users = localStorage.getItem("users");

    if(users == null){
        message.innerHTML = "Please register first.";
        message.style.color = "red";
        return;
    }
    
    users = JSON.parse(users);
    let found = false;
    for(let i=0;i<users.length;i++){
        if(users[i].email == email && users[i].password == password){
            localStorage.setItem("currentUser",JSON.stringify(users[i]));
            found = true;
            break;
        }
    }
    if(found){
        window.location.href="dashboard.html";
    }
    else{
        message.innerHTML="Invalid Email or Password";
        message.style.color="red";
    }
});