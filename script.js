let realPassword = "";
let timer;
const CORRECT_PIN = "1402";

function add(num) {
    if (realPassword.length >= 4) return;
    realPassword += num;
    updateDisplay(num);
    clearTimeout(timer);
    timer = setTimeout(maskAll, 500);
    if (realPassword.length === 4) {
        setTimeout(checkPassword, 500);
      }
}

function updateDisplay(last) {
    document.getElementById("display").value =
    "❤".repeat(realPassword.length - 1) + last;  
}

function maskAll() {
    document.getElementById("display").value =
    "❤".repeat(realPassword.length);  

}

// function backspace() {
//     realPassword = realPassword.slice(0, -1);
//     maskAll();
// }

function checkPassword() {
    if (realPassword === CORRECT_PIN) {
        window.location.href = "next.html";
    } else {
      document.getElementById("msg").style.color = "red";
      document.getElementById("msg").innerText = "ทำไมใส่ผิดดด เราเส้านะ";
  
      realPassword = "";
      document.getElementById("display").value = "";
    }
}


