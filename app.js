const formSteps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");
const progressSteps = document.querySelectorAll(".step");

let formStepIndex = 0;

nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    changeStep(1);
  });
});

prevBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    changeStep(-1);
  });
});

function changeStep(direction) {
  formSteps[formStepIndex].classList.remove("active");
  formStepIndex += direction;
  formSteps[formStepIndex].classList.add("active");

  updateProgress();
}

function updateProgress() {
  progressSteps.forEach((step, index) => {
    if (index <= formStepIndex) step.classList.add("active");
    else step.classList.remove("active");
  });
}

document.getElementById("multiForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Form submitted successfully!");
});