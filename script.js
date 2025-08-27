document.getElementById("convertBtn").addEventListener("click", function() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const fromUnit = document.getElementById("unitSelect").value;
  const toUnit = document.getElementById("convertTo").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(temp)) {
    resultDiv.textContent = "❌ Please enter a valid number!";
    return;
  }

  let converted;

  // Convert to Celsius first
  let celsius;
  if (fromUnit === "C") celsius = temp;
  else if (fromUnit === "F") celsius = (temp - 32) * 5/9;
  else if (fromUnit === "K") celsius = temp - 273.15;

  // Convert from Celsius to target
  if (toUnit === "C") converted = celsius;
  else if (toUnit === "F") converted = (celsius * 9/5) + 32;
  else if (toUnit === "K") converted = celsius + 273.15;

  resultDiv.textContent = 🌡 ${converted.toFixed(2)} °${toUnit};
});