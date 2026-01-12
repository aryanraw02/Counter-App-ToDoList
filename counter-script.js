let count = 0;

const countBox = document.getElementById("count");
const countValue = document.getElementById("count-value");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

const updateDisplay = () => {
  countValue.textContent = count;
  if (count < 0) {
    countBox.classList.add("negative");
  } else {
    countBox.classList.remove("negative");
  }
};

increaseBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
