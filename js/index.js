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




const btn1 = document.getElementById("btn1");
btn1.addEventListener("click", function() {
  pressNumber(1);
});


const btn2 = document.getElementById("btn2");
btn2.addEventListener("click", function() {
  pressNumber(2);
});


const btn3 = document.getElementById("btn3");
btn3.addEventListener("click", function() {
  pressNumber(3);
});


const btn4 = document.getElementById("btn4");
btn4.addEventListener("click", function() {
  pressNumber(4);
});


const btn5 = document.getElementById("btn5");
btn5.addEventListener("click", function() {
  pressNumber(5);
});


const btn6 = document.getElementById("btn6");
btn6.addEventListener("click", function() {
  pressNumber(6);
});


const btn7 = document.getElementById("btn7");
btn7.addEventListener("click", function() {
  pressNumber(7);
});



const btn8 = document.getElementById("btn8");
btn8.addEventListener("click", function() {
  pressNumber(8);
});


const btn9 = document.getElementById("btn9");
btn9.addEventListener("click", function() {
  pressNumber(9);
});


const btn0 = document.getElementById("btn0");
btn0.addEventListener("click", function() {
  pressNumber(0);
});


const btnPlus = document.getElementById("btnPlus");
btnPlus.addEventListener("click", function() {
  pressOperator("+");
});


const btnMinus = document.getElementById("btnMinus");
btnMinus.addEventListener("click", function() {
  pressOperator("-");
});

const btnMultiply = document.getElementById("btnMultiply");
btnMultiply.addEventListener("click", function() {
  pressOperator("*");
});

const btnDivide = document.getElementById("btnDivide");
btnDivide.addEventListener("click", function() {
  pressOperator("/");
});


const btnEquals = document.getElementById("btnEqals");
btnEquals.addEventListener("click", function() {
  const result = calculate() ;
  screen.value = result;
  
});


const btnClear = document.getElementById("btnClear");
btnClear.addEventListener("click", function() {
  clearAll();
});


