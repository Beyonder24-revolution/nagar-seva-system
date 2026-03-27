function logout(){
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

/* ---------------- Citizen Dashboard ---------------- */

const complaintTable = document.getElementById("complaintTable");

if (complaintTable) {

  fetch("http://localhost:5000/api/complaints/my", {
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("token")
    }
  })

  .then(res => res.json())

  .then(data => {

    if(!Array.isArray(data)) return;

    document.getElementById("totalComplaints").innerText = data.length;

    let pending = data.filter(c => c.status === "pending").length;
    let resolved = data.filter(c => c.status === "resolved").length;

    document.getElementById("pendingComplaints").innerText = pending;
    document.getElementById("resolvedComplaints").innerText = resolved;

    data.forEach(c => {

      let statusBadge = "";

      if (c.status === "pending") {
        statusBadge = '<span class="badge bg-warning">Pending</span>';
      }
      else if (c.status === "resolved") {
        statusBadge = '<span class="badge bg-success">Resolved</span>';
      }
      else {
        statusBadge = '<span class="badge bg-info">In Progress</span>';
      }

      let row = `
        <tr>
          <td>${c._id || c.id}</td>
          <td>${c.title}</td>
          <td>${statusBadge}</td>
          <td>${new Date(c.created_at || c.createdAt).toLocaleDateString()}</td>
        </tr>
      `;

      complaintTable.innerHTML += row;

    });

  })

  .catch(err => {
    console.log("Citizen dashboard backend error:", err);
  });
}

/* ---------------- Admin Dashboard ---------------- */

const adminTable = document.getElementById("adminComplaintTable");

if (adminTable) {

  fetch("http://localhost:5000/api/admin/complaints", {
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("token")
    }
  })

  .then(res => res.json())

  .then(data => {

    if(!Array.isArray(data)) return;

    document.getElementById("adminTotalComplaints").innerText = data.length;

    let pending = data.filter(c => c.status === "pending").length;
    let resolved = data.filter(c => c.status === "resolved").length;

    document.getElementById("adminPendingComplaints").innerText = pending;
    document.getElementById("adminResolvedComplaints").innerText = resolved;

    data.forEach(c => {

      let statusBadge = "";

      if (c.status === "pending") {
        statusBadge = '<span class="badge bg-warning">Pending</span>';
      }
      else if (c.status === "resolved") {
        statusBadge = '<span class="badge bg-success">Resolved</span>';
      }
      else {
        statusBadge = '<span class="badge bg-info">In Progress</span>';
      }

      let row = `
        <tr>
          <td>${c._id || c.id}</td>
          <td>${c.title}</td>
          <td>${c.category}</td>
          <td>${statusBadge}</td>
          <td>
            <select class="form-select" onchange="assignComplaint('${c._id || c.id}', this.value)">
              <option value="">Select</option>
              <option value="sanitation">Sanitation</option>
              <option value="roads">Road Department</option>
              <option value="electric">Electric Department</option>
              <option value="water">Water Department</option>
            </select>
          </td>
        </tr>
      `;

      adminTable.innerHTML += row;

    });

  })

  .catch(err => {
    console.log("Admin dashboard backend error:", err);
  });
}

/* ---------------- Assign Complaint ---------------- */

function assignComplaint(id, department){

  if (!department) return;

  fetch("http://localhost:5000/api/admin/assign", {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },

    body: JSON.stringify({
      complaint_id: id,
      department: department
    })

  })

  .then(res => res.json())

  .then(() => {
    alert("Complaint Assigned Successfully");
  })

  .catch(err => {
    console.log(err);
    alert("Backend error while assigning complaint");
  });

}