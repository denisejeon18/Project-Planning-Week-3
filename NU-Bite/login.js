function loginUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "student" && password === "1234") {
    window.location.href = "student.html";
  } 
  else if (username === "admin" && password === "1234") {
    window.location.href = "admin.html";
  } 
  else {
    alert("Invalid username or password!");
  }
}

function continueAsGuest() {
  window.location.href = "guest.html";
}