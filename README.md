# Ex.06 Design of a Standard Calculator
## Date: 06-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
edf.html

<html>
<head>
  <title>Simple Calculator</title>
  <link rel="stylesheet" href="web.css">
</head>
<body>
  <div class="cal">
    <div class="sn">
      <div id="h" class="hi"></div>
      <div id="d" class="di"></div>
    </div>
    <div class="bs">
      <button class="btn" id="clear" onclick="clearAll()">C</button>
      <button class="btn" id="delete" onclick="deleteLast()">DEL</button>
      <button class="btn" id="operator" onclick="chooseOperator('/')">%</button>
      <button class="btn" id="operator" onclick="chooseOperator('*')">x</button>
      <button class="btn" onclick="appendNumber('7')">7</button>
      <button class="btn" onclick="appendNumber('8')">8</button>
      <button class="btn" onclick="appendNumber('9')">9</button>
      <button class="btn" id="operator" onclick="chooseOperator('-')">-</button>
      <button class="btn" onclick="appendNumber('4')">4</button>
      <button class="btn" onclick="appendNumber('5')">5</button>
      <button class="btn" onclick="appendNumber('6')">6</button>
      <button class="btn" id="operator" onclick="chooseOperator('+')">+</button>
      <button class="btn" onclick="appendNumber('1')">1</button>
      <button class="btn" onclick="appendNumber('2')">2</button>
      <button class="btn" onclick="appendNumber('3')">3</button>
      <button class="btn" id="equals" onclick="calculate()">=</button>
      <button class="btn zero" onclick="appendNumber('0')">0</button>
      <button class="btn" onclick="appendDecimal()">.</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>

web.css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}
body {
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg,rgba(200, 184, 184, 0), rgba(255, 255, 255, 0)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FsY3VsYXRvcnxlbnwwfHwwfHx8&w=1000&q=80') no-repeat center center/cover;
}
.cal {
  width: 320px;
  padding: 20px;
  background: rgba(198, 184, 184, 0);
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}
.sn {
  background: rgba(58, 54, 54, 0.2);
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 20px;
  text-align: right;
  overflow: hidden;
}
.hi {
  color: #a0a0c0;
  font-size: 16px;
  height: 30px;
}
.di {
  color: #ffffff;
  font-size: 40px;
  font-weight: bold;
  margin-top: 8px;
}
.bs {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}
.bs .btn {
    width: calc(25% - 9px);
}
.btn {
  padding: 18px 0;
  font-size: 20px;
  border: none;
  border-radius: 12px;
  background: #3a3a55;
  color: #ffffff;
  cursor: pointer;
  transition: 0.15s;
}
.btn:hover {
  background: #4d4d70;
}
.btn:active {
  transform: scale(0.95);
}
#operator {
  background: #ff9f43;
}
#operator:hover {
  background: #ffb066;
}
#clear {
  background: #ff6b6b;
}
#clear:hover {
  background: #ff8e8e;
}
#delete {
  background: #ee5253;
}
#delete:hover {
  background: #ff6b6b;
}
#equals {
  background: #10ac84;
}
#equals:hover {
  background: #1dd1a1;
}

scripts.js

const display = document.getElementById("d");
const history = document.getElementById("h");
let num1 = "";
let operator = "";
function appendNumber(num) {
    display.innerText += num;
}
function chooseOperator(op) {
    num1 = display.innerText;
    operator = op;
    display.innerText = "";
}
function calculate() {
    let num2 = display.innerText;
    let result;
    if (operator === "+") {
        result = Number(num1) + Number(num2);
    }
    else if (operator === "-") {
        result = Number(num1) - Number(num2);
    }
    else if (operator === "*") {
        result = Number(num1) * Number(num2);
    }
    else if (operator === "/") {
        result = Number(num1) / Number(num2);
    }
    history.innerText = num1 + " " + operator + " " + num2 + " =";
    display.innerText = result;
    num1 = "";
    operator = "";
}
function clearAll() {
    display.innerText = "";
    history.innerText = "";
    num1 = "";
    operator = "";
}
function deleteLast() {
    display.innerText = display.innerText.slice(0, -1);
}


```

## OUTPUT:
Web Page :

![alt text](<Screenshot (37).png>)
<br>
Server Side :

![alt text](<Screenshot (38).png>)
<br>
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
