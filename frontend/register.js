const form = document.getElementById("register-form");
const message = document.getElementById("message");

form.addEventListener("submit",async function(event){

    event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if(password !== confirmPassword){
        message.textContent = "Passwords Do Not Match!";
        return;
    }

    const data = {
        username,
        password
    };

    const response = await fetch("/api/v1/register",{
        method : "POST",
        headers :  {"Content-Type":"application/json"},
        body : JSON.stringify(data)
    });

    if(response.ok){
        message.textContent = "Registered succesfully";
        setTimeout(() => {window.location.href = "/upload"},1500);
    }
});