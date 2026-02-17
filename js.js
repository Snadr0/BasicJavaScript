let counter = 0;

function tickUp() {
    let tickUp = document.getElementById("counter");

    counter++;
    tickUp.textContent = counter;
}

function tickDown() {
    let tickDown = document.getElementById("counter");

    counter--;
    tickDown.textContent = counter;
}

function runForLoop() {
    let text = " ";
    let loopNumber = document.getElementById("forLoopResult");

    for (let i = 0; i <= counter; i++) {
        text = text + i + " ";
    }

    loopNumber.textContent = text;
}

function showOddNumbers() {
    let textLoopOdd = " ";
    let loopOddNumber = document.getElementById("oddNumberResult");

    for (let i = 0; i <= counter; i++) {
        if (i % 2 == 1) {
            textLoopOdd = textLoopOdd + i + " ";
        }
    }

    loopOddNumber.textContent = textLoopOdd;
}

function addMultiplesToArray() {
    let array = [];
    let j = counter;

    if (j > 5) {
        for (let i = j; i >= 5; i--) {
            if (i % 5 == 0) {
                array.push(i);
            }
        }
    }

    console.log(array); 
}

function Car(type, mpg, color) {
    this.cType = type;
    this.cMPG = mpg;
    this.cColor = color;
}

function printCarObject () {
    let carsType = document.getElementById("carType");
    let carMPG = document.getElementById("carMPG");
    let carColor = document.getElementById("carColor");

    let newCar = {
        cType: carsType.value,
        cMPG: carMPG.value,
        cColor: carColor.value
    };
    
    console.log(newCar); 
}

function loadCar (loadCarButton) {
    let carsType = document.getElementById("carType");
    let carMPG = document.getElementById("carMPG");
    let carColor = document.getElementById("carColor");

    if (loadCarButton == 1) {
        carsType.value = carObject1.cType; 
        carMPG.value = carObject1.cMPG;
        carColor.value = carObject1.cColor;
    } 
    
    if (loadCarButton == 2) {
        carsType.value = carObject2.cType; 
        carMPG.value = carObject2.cMPG;
        carColor.value = carObject2.cColor;
    } 
    
    if (loadCarButton == 3) {
        carsType.value = carObject3.cType; 
        carMPG.value = carObject3.cMPG;
        carColor.value = carObject3.cColor;
    }
}

function changeColor (color) {
    let style = document.getElementById("styleParagraph");
    
    if (color == 1) {
        style.style.color = "red";
    } 
    
    if (color == 2) {
        style.style.color = "green";
    } 
    
    if (color == 3) {
        style.style.color = "blue";
    } 
}