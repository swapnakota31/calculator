function add(value) {
  document.getElementById("display").value += value;
}

function backspace() {
  let display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  let exp = document.getElementById("display").value;

  exp = exp.replace(/#/g, '+')
           .replace(/@/g, '-')
           .replace(/!/g, '%')
           .replace(/\$/g, '/')
           .replace(/&/g, '*');

  try {
    document.getElementById("display").value = eval(exp);
  } catch {
    document.getElementById("display").value = "Error";
  }
}
