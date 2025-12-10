var btnChange = document.querySelectorAll(".change-btn");
var sections = document.querySelectorAll("section");
var index = 0;

let x;

var random = Math.floor(Math.random() * sections.length);
sections[random].classList.replace("d-none", "active");

btnChange.forEach((element) => {
  element.addEventListener("click", function () {
    x = Math.floor(Math.random() * sections.length);
    while (x === random) {
      x = Math.floor(Math.random() * sections.length);
    }
    sections[random].classList.replace("active", "d-none");
    sections[x].classList.replace("d-none", "active");
    random = x;
    console.log("change" + x);
  });
});
