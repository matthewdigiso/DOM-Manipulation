let secret = document.getElementById("secretText991");
secret.style.visibility = "visible";
secret.textContent = "You found me using the DOM!";

let patch = document.querySelector(".colorPatch-z9");
let btn = document.getElementById("weirdButtonX");
let clickCount = 0;
btn.addEventListener("click", function () {
  clickCount++;
  patch.style.backgroundColor = "lightgreen";
  btn.textContent = clickCount;
});

let box = document.getElementById("box7");
let big = false; 
box.addEventListener("mouseenter", function () {
  box.style.borderRadius = "50%";
});
box.addEventListener("mouseleave", function () {
  box.style.borderRadius = "0";
});
box.addEventListener("dblclick", function () {
  if (big) {
    box.style.width = "100px";
    box.style.height = "100px";
  } else {
    box.style.width = "200px";
    box.style.height = "200px";
  }
  big = !big; 
});

let input = document.getElementById("decoderInput");
let output = document.getElementById("decodedOutput");
input.addEventListener("input", function () {
  let value = input.value.toLowerCase();
  if (value.includes("x")) {
    output.textContent = "Forbidden letter detected.";
  } else {
    output.textContent = value;
  }
});

let list = document.getElementById("mysteryList");
let items = list.querySelectorAll("li");
items.forEach(li => {
  li.addEventListener("click", function () {
 items.forEach(item => {
      item.classList.remove("highlight1", "highlight-l", "highlightI");
    });
   this.classList.add("highlight1");
    let pattern = ["highlight-l", "highlightI"]; 
    let index = 0;
    items.forEach(item => {
      if (item !== this) {  
        item.classList.add(pattern[index % 2]);
        index++;
      }
    });
  });
});

let header = document.getElementById("glitchTitle");
setTimeout(function () {
  header.textContent = "DOM Restored!";
  header.style.color = "limegreen";  
  header.style.fontSize = "40px";
}, 3000);
