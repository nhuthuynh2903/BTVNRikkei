let height = Number(prompt("Chiều cao (m): "));
let weight = Number(prompt("Cân nặng (kg): "));

let bmi = weight / (height*height);

if(bmi <18.5){
    alert("Gầy");
} else if (bmi >= 18.5 && bmi < 25) {
    alert("Bình thường");
} else if (bmi >=25 && bmi < 30) {
    alert("Tiền béo phì");
} else if (bmi >= 30 && bmi <35) {
    alert("Béo phì độ I");
} else if (bmi >=35 && bmi <40) {
    alert("Béo phì độ II");
} else {
    alert("Béo phì độ III");
}