function checkCredentials() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;

  if(username == "gabriel" && password == "admin"){
    alert("Accesso effettuato! " + "Benvenuto " + username + " nel CRM di Betacom");
    
  }
  else {
    alert("Credenziali errate!");
  }
}

var inputUsername = document.getElementById("username");
var inputPassword = document.getElementById("password");
var loginButton = document.querySelector("button.loginBtn");

inputUsername.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    loginButton.click();
  }
});
inputPassword.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    loginButton.click();
  }
});

function showTime() {
const time = new Date();
let hours = time.getHours();
let minutes = time.getMinutes();
let seconds = time.getSeconds();

hours = hours < 10 ? "0" + hours : hours;
minutes = minutes < 10 ? "0" + minutes : minutes;
seconds = seconds < 10 ? "0" + seconds : seconds;

const currentTime = `${hours}:${minutes}:${seconds}`;
document.getElementById("clock").textContent = currentTime;
}
setInterval(showTime, 1000);
showTime();