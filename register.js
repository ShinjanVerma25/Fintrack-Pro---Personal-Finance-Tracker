let form = document.getElementById("registerForm");
let message = document.getElementById("message");

form.addEventListener("submit", function(event){
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(name == "" || email == "" || password == "" || confirmPassword == ""){
        message.innerHTML = "Please fill all fields.";
        message.style.color = "red";
        return;
    }
    if(password != confirmPassword){
        message.innerHTML = "Passwords do not match.";
        message.style.color = "red";
        return;
    }
    
    let users = localStorage.getItem("users");
    if(users == null){
        users = [];
    }
    else{
        users = JSON.parse(users);
    }
    for(let i=0;i<users.length;i++){
        if(users[i].email == email){
            message.innerHTML = "Email already registered.";
            message.style.color = "red";
            return;
        }
    }
    let user = {
        name:name,
        email:email,
        password:password
    };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    message.innerHTML = "Account Created Successfully.";
    message.style.color = "green";
    setTimeout(function(){
        window.location.href = "index.html";
    },1000);
});