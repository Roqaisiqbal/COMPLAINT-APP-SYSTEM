import { db } from "./firebase.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ✅ SUBMIT FUNCTION
window.handleSubmitComplaint = async function(event) {
  event.preventDefault();

  const timestamp = Date.now().toString().slice(-10);
  const random = Math.random().toString(36).substr(2, 5).toUpperCase();
  const complaintId = `CC-${timestamp}${random}`;

  const data = {
    complaint_id: complaintId,
    name: document.getElementById('name').value,
    student_id: document.getElementById('studentId').value,
    email: document.getElementById('email').value,
    category: document.getElementById('category').value,
    priority: document.getElementById('priority').value,
    description: document.getElementById('description').value,
    location: document.getElementById('location').value,
    status: "Pending",
    created_at: new Date()
  };

  try {
    await addDoc(collection(db, "complaints"), data);

    alert("Complaint Submitted ✅\nID: " + complaintId);

    document.getElementById("complaintForm").reset();

  } catch (err) {
    alert("Error ❌ " + err.message);
  }
};

// ✅ PAGE SWITCH FUNCTION (OUTSIDE)
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
}

// ✅ MAKE IT GLOBAL
window.showPage = showPage;