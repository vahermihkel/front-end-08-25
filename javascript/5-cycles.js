console.log("1");
console.log("2");
console.log("3");
console.log("4");
console.log("5");

for (let index = 1; index <= 5; index++) {
  console.log(index);
}

for (let index = 100; index > 80; index--) {
  console.log(index);
}

for (let index = 1; index <= 5; index+=2) {
  console.log(index);
}

// array      
const cars = ["Saab", "BMW", "Audi", "Volvo"];
console.log(cars);

console.log(cars.length); // 4

console.log(cars[0]); // Saab
console.log(cars[0].length); // 4

console.log(cars[1]); // BMW
console.log(cars[1].length); // 3

for (let index = 0; index < cars.length; index++) {
  console.log(cars[index]);
  console.log(cars[index].length);
}