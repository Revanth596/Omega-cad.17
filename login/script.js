const USERS = {
  "Chandrukar Reddy":"Chandrukar@7",
  "Revanth Reddy":"Revanth@10",
  "Prasad":"Lovecivil"
  
};

function togglePassword(){
  const passInput = document.getElementById("pass");
  const eyeToggle = document.querySelector(".eye-toggle");
  
  if(passInput.type === "password"){
    passInput.type = "text";
    eyeToggle.textContent = "🙈";
  } else {
    passInput.type = "password";
    eyeToggle.textContent = "👁️";
  }
}

function login(){
  const u = document.getElementById("user").value.trim();
  const p = document.getElementById("pass").value.trim();
  const err = document.getElementById("err");

  if(USERS[u] === p){
    localStorage.setItem("rcLogin","yes");
    // ✅ auto logout after 30 minutes
    localStorage.setItem("rcLoginExpiry", String(Date.now() + 30 * 60 * 1000));
    // redirect to main project index if present
    window.location.href = "../index.html";
  } else {
    err.textContent = "Invalid username or password!";
  }
}

// ✅ If already logged in and not expired, go to main page
(function(){
  try{
    const ok = localStorage.getItem('rcLogin') === 'yes';
    const exp = parseInt(localStorage.getItem('rcLoginExpiry') || '0',10);
    const now = Date.now();
    if (exp && now > exp){
      localStorage.removeItem('rcLogin');
      localStorage.removeItem('rcLoginExpiry');
      return;
    }
    if (ok) window.location.href = "../index.html";
  }catch(e){}
})();
