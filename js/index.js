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


function calculate () {
    let num1 = Number(firstNumber) ;
    let num2 = Number(currentInput)
    let result ;

    if (operator === "+") {
        
        result = num1 + num2 ;
    }



    else if (operator === "-") {
        result = num1 - num2 ;
    }


      else if (operator === "*") {
        result = num1 * num2 ;
    }


      else if (operator === "/") {

         if (num2=== 0) {
            result = "error"
        }

        else {
            result = num1 / num2 ;
        }

       }

       else {
        result = "no operator selected"
       }

        
    }
       


     screen.value = result;


}


function clearAll() {

    currentInput = "";
    firstNumber = "";
    operator = "";
    screen.value = "";

}

