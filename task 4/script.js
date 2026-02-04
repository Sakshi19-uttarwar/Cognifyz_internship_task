
function checkPassword(password) {
  const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
}


const form = document.getElementById("myForm");
const message = document.getElementById("message");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 

  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  
  if(username === "" || email === "" || password === "") {
    message.textContent = "Please fill all fields!";
    message.style.color = "red";
    return;
  }

  
  if(!checkPassword(password)) {
    message.textContent = "Password must be 8+ chars, 1 uppercase, 1 number";
    message.style.color = "red";
    return;
  }

  
  message.textContent = "Form submitted successfully!";
  message.style.color = "green";
});


passwordInput.addEventListener("input", function() {
  if(checkPassword(passwordInput.value)) {
    passwordInput.style.borderColor = "green";
  } else {
    passwordInput.style.borderColor = "red";
  }
});
