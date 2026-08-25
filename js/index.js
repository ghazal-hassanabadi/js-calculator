let currentInput ="";
let firstNumber = "";
let operator = "";

function pressNumber(num) {
    
    currentInput += num
    
    document.getElementById("screen").value = firstNumber + operator + currentInput;
}


function pressOperator(op) {

    firstNumber = currentInput
    operator = op;
    currentInput = "";
    console.log("firstNumber:", firstNumber, "operator:", operator);
    document.getElementById("screen").value = firstNumber + operator;
}


function calculate () {
    let num1 = Number(firstNumber) ;
    let num2 = Number(currentInput)
    let result ;

    if (operator === "+") {
        result = num1 + num2 ;
    }



    if (operator === "-") {
        result = num1 - num2 ;
    }


      if (operator === "*") {
        result = num1 * num2 ;
    }


      if (operator === "/") {
        result = num1 / num2 ;
    }


     document.getElementById("screen").value = result;


}


function clearAll() {

    currentInput = "";
    firstNumber = "";
    operator = "";
    document.getElementById("screen").value = "";

}


/*
let total = 0;

function addToTotal(x){

    total += x 
    console.log(total)

}*/