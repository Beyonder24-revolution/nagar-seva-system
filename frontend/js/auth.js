/* ---------------- LOGIN ---------------- */

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", function(e){

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

fetch("http://localhost:5000/api/login", {

method: "POST",

headers:{
"Content-Type": "application/json"
},

body: JSON.stringify({
email: email,
password: password
})

})

.then(response => response.json())

.then(data => {

if(data.token){

localStorage.setItem("token", data.token);

alert("Login Successful");

window.location.href = "dashboard.html";

}else{

alert("Login Failed");

}

})

.catch(error => {

console.error(error);

alert("Server error during login");

});

});

}


/* ---------------- REGISTER ---------------- */

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const phone = document.getElementById("phone").value;
const password = document.getElementById("password").value;

fetch("http://localhost:5000/api/register", {

method: "POST",

headers:{
"Content-Type": "application/json"
},

body: JSON.stringify({
name: name,
email: email,
phone: phone,
password: password
})

})

.then(response => response.json())

.then(data => {

alert("Registration Successful");

window.location.href = "login.html";

})

.catch(error => {

console.error(error);

alert("Server error during registration");

});

});

}