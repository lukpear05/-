// const gift = document.getElementById("gift");

// gift.addEventListener("click", () => {
//   gift.classList.add("open");

//   setTimeout(() => {
//     window.location.href = "passwd.html";
//   }, 800);
// });

const gift = document.getElementById('gift');
const instruction = document.getElementById('instruction');

gift.addEventListener('click', () => {
  gift.classList.toggle('open');
  
  if(gift.classList.contains('open')) {
    instruction.innerText = "You're my best gift! ✨";
  } else {
    instruction.innerText = "Click to Open!";
  }
  setTimeout(() => {
    window.location.href = "passwd.html";
  }, 1500);
});

