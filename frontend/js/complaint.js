document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("complaintForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let title = document.getElementById("title").value;
let category = document.getElementById("category").value;
let location = document.getElementById("location").value;
let description = document.getElementById("description").value;
let image = document.getElementById("image").files[0];

const formData = new FormData();

formData.append("title", title);
formData.append("category", category);
formData.append("location", location);
formData.append("description", description);

if(image){
formData.append("image", image);
}

fetch("http://localhost:5000/api/complaints", {

method: "POST",

headers:{
"Authorization": "Bearer " + localStorage.getItem("token")
},

body: formData

})

.then(res => res.json())

.then(data => {

alert("Complaint Submitted Successfully!");

form.reset();

window.location.href = "dashboard.html";

})

.catch(error => {

console.log(error);
alert("Error submitting complaint");

});

});

}

});