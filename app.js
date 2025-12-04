function login() {
   var username = document.getElementById("name").value

localStorage.setItem("name",username)
window.location.href = "dashboard.html";
}
