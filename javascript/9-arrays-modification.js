const cars = ["Saab", "BMW", "Audi", "Volvo", "Ferrari", "Mercedes"];

console.log(cars.length);

cars.push("Lamborghini");

cars.push("Maserati");

cars.push("Porsche");

console.log(cars);
console.log(cars.length);

cars.push("Volkswagen", "Škoda", "Porsche");

console.log(cars);


cars.splice(8, 1);

const porscheIndex = cars.indexOf("Porsche");

cars.splice(porscheIndex, 1); // Kogemata läheb ka Porschest järgmine

console.log(cars);