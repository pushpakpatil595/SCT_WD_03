function check() {
  let pass = document.getElementById("pass").value;
  let fill = document.getElementById("fill");
  let text = document.getElementById("text");

  if (pass.length < 6) {
    fill.style.width = "30%";
    fill.style.background = "red";
    text.innerText = "Weak";
  } 
  else if (pass.match(/[A-Z]/) && pass.match(/[0-9]/)) {
    fill.style.width = "100%";
    fill.style.background = "green";
    text.innerText = "Strong";
  } 
  else {
    fill.style.width = "60%";
    fill.style.background = "orange";
    text.innerText = "Medium";
  }
}