function LoginUser(){
    const username =
    document.getElementById("username").value.trim();
    const password =
    document.getElementById("password").value.trim();
    const message =
    document.getElementById("login-message");

// userdetails 
const validUsername = "admin";
const validPassword = "123456";


if(username === validUsername && password===validPassword){
message.style.color = "green"
message.innerText = "Login successful";
// show success 
setTimeout(()=> {
window.location.href = 
"home.html";// Replace with real page
},1500);
}else{
    message.style.color ="red";
    message.innerText = "invalid username or password.";

}

}