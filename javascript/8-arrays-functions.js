const cars = ["Saab", "BMW", "Audi", "Volvo", "Ferrari", "Mercedes"];

const result1 = cars.toSorted((a, b) => a.localeCompare(b));
console.log(result1);

const result2 = cars.toSorted((a, b) => b.localeCompare(a));
console.log(result2);

const result3 = cars.toSorted((a, b) => a.length - b.length);
console.log(result3);

const result4 = cars.map(car => car.toUpperCase());
console.log(result4);


const result5 = cars.map(car => {
  return car.slice(0,car.length-1).toUpperCase() + car.slice(car.length-1,car.length).toLowerCase();
});
console.log(result5);

