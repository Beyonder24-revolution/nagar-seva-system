const API_BASE_URL = "http://localhost:5000/api";

/* Generic API request function */

async function apiRequest(endpoint, method = "GET", data = null, isForm = false) {

  const options = {
    method: method,
    headers: {}
  };

  const token = localStorage.getItem("token");

  if (token) {
    options.headers["Authorization"] = "Bearer " + token;
  }

  if (data) {

    if (isForm) {
      options.body = data; // FormData (for image upload)
    } 
    else {
      options.headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(data);
    }

  }

  try {

    const response = await fetch(API_BASE_URL + endpoint, options);

    return await response.json();

  } catch (error) {

    console.error("API Error:", error);

    return { error: true };

  }

}


/* -------- AUTH -------- */

function loginUser(email, password) {

  return apiRequest("/login", "POST", {
    email: email,
    password: password
  });

}

function registerUser(name, email, phone, password) {

  return apiRequest("/register", "POST", {
    name: name,
    email: email,
    phone: phone,
    password: password
  });

}


/* -------- COMPLAINTS -------- */

function submitComplaint(formData) {

  return apiRequest("/complaints", "POST", formData, true);

}

function getMyComplaints() {

  return apiRequest("/complaints/my");

}

function getAllComplaints() {

  return apiRequest("/admin/complaints");

}

function assignComplaint(id, department) {

  return apiRequest("/admin/assign", "POST", {
    complaint_id: id,
    department: department
  });

}


/* -------- CHATBOT -------- */

function sendChatMessage(message) {

  return apiRequest("/chatbot/message", "POST", {
    message: message
  });

}