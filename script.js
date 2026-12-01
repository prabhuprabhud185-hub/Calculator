const display = document.getElementById("display");

// Add a number/operator to the display
function append(value) {
  display.value += value;
}

// Clear everything
function clearDisplay() {
  display.value = "";
}

// Delete the last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Evaluate the expression
function calculate() {
  const expression = display.value;

  // Allow only digits, operators, dots
  if (!/^[0-9+\-*/.]+$/.test(expression)) {
    display.value = "Error";
    return;
  }

  try {
    const result = new Function("return " + expression)();
    display.value = Number.isFinite(result)
      ? parseFloat(result.toFixed(10))
      : "Error";          // e.g. division by zero
  } catch (e) {
    display.value = "Error";
  }
}