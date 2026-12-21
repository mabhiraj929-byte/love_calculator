// let a = 56.8;
// console.log(a);

// let data = Math.floor(a);
// console.log(data);


// let random = Math.floor(Math.random() * 101);
// console.log(random);

let boyName = prompt("Enter your boy name");
let girlName = prompt("Enter your girl name");

let lovePercentage = Math.floor(Math.random() * 101);

console.log("Love Calculator 🫶 ");
console.log("Percentage:", lovePercentage + "%");

if (lovePercentage >= 80) {
    console.log("true love ❤️");
}

else if (lovePercentage >= 60) {
    console.log("good love 💕");
}
else if (lovePercentage >= 40) {
    console.log("average love 💞");
}
else if (lovePercentage >= 20) {
    console.log("low love 💓");
}
else {
    console.log("no love 💔");
}