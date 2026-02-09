const form = document.getElementById("bmiForm");
const result = document.getElementById("result");
const bmiValue = document.getElementById("bmiValue");
const bmiCategory = document.getElementById("bmiCategory");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const weightInput = document.getElementById("weight").value;
  const heightInput = document.getElementById("height").value;

  const weight = parseFloat(weightInput);
  const heightCm = parseFloat(heightInput);

  // Validate input
  if (
    isNaN(weight) ||
    isNaN(heightCm) ||
    weight <= 0 ||
    heightCm <= 0
  ) {
    alert("Please enter valid height and weight.");
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const roundedBmi = bmi.toFixed(1);

  let category = "";
  let categoryClass = "";

  if (bmi < 18.5) {
    category = "Underweight";
    categoryClass = "underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
    categoryClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    categoryClass = "overweight";
  } else {
    category = "Obese";
    categoryClass = "obese";
  }

  bmiValue.textContent = roundedBmi;
  bmiCategory.textContent = category;

  bmiValue.className = categoryClass;
  bmiCategory.className = categoryClass;

  result.classList.remove("hidden");
});
