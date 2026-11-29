let a = Number(prompt("Mời nhập số a: "));
let b = Number(prompt("Mời nhập số b: "));
let result = null;

let c = prompt("Mời nhập vào phép tính (+,-,*,/)");

switch (c) {
    case "+":
        result = a + b;
        break;
    case "-":
        result = a - b;
        break;
    case "*":
        result = a * b;
        break;
    case "/":
        result = a/b;
        break;
    default:
        result = null;
}
if (result != null){
alert(result);
} else {
    alert("Phép tính không hợp lệ!");
}