let currentInput ="";
let firstNumber = "";
let operator = "";

const screen = document.getElementById("screen");

function pressNumber(num) {
    
    currentInput += num
    
    screen.value = firstNumber + operator + currentInput ;
}


function pressOperator(op) {

    firstNumber = currentInput
    operator = op;
    currentInput = "";
    
    screen.value = firstNumber + operator;
}






function getResult(num1, num2, operator) {

  if (operator === "+") {
    return num1 + num2;

  }
   else if (operator === "-") {
    return num1 - num2;
  }
   else if (operator === "*") {
    return num1 * num2;
  } 
  else if (operator === "/") {

    if (num2 === 0) {
      return "Error: Division by zero";
    }
     else {
      return num1 / num2;
    }
  }
   else {
    return "Error: No operator selected";
  }
}





function calculate () {
    let num1 = Number(firstNumber) ;
    let num2 = Number(currentInput)
    let result = getResult(num1, num2 , operator) ;



      return result;


}


function clearAll() {

    currentInput = "";
    firstNumber = "";
    operator = "";
    screen.value = "";

}




const buttons = document.querySelector(".buttons");

buttons.addEventListener("click", function(event){

  const value = event.target.dataset.val;

  if (value !== undefined && !isNaN(value)) {
    pressNumber(value);
}

else if (
    value === "+" ||
    value === "-" ||
    value === "*" ||
    value === "/"
) {
    pressOperator(value);
}


else if (value === "=") {
    const result = calculate();
    screen.value = result;
     firstNumber = result;
    currentInput = "";
}


else if (value === "clear") {
    clearAll();
}

});

