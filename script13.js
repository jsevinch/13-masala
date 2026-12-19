let yosh=prompt("Yoshingizni kiriting:");

if (yosh<13 && yosh>=0) {
    console.log("Bola");
}

else if (yosh<18 && yosh>12) {
    console.log("O'smir");
}

else if (yosh<60 && yosh>17) {
    console.log("Katta");
}

else if (yosh>=60) {
    console.log("Keksa");
}
else {
    console.log("Siz notogri yosh kiritdingiz");
}