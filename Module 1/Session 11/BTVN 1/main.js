let year = Number(prompt("Nhập năm để kiểm tra: "));
let result;

if((year % 4 === 0 && year % 100 !==0) ||(year % 100 === 0 && year % 400 ===0) ){
    result = true;
} else {
    result = false;
}

if(result === true){
    alert(year.toString() + " là năm nhuận");
} else {
    alert(year.toString() + " là năm không nhuận");
}