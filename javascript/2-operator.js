let result = 1 + 2;
console.log("Liitmine: " + result);

result = result - 1;
console.log("Lahutamine: " + result);

result = result * 10;
console.log("Korrutamine: " + result);

result = result / 4;
console.log("Jagamine: " + result);

result = result % 3;
console.log("Jääk: " + result);

result++;
console.log("Inkrement: " + result);

result++;
console.log("Inkrement: " + result);

result--;
console.log("Dekrement: " + result);

result += 2; // iseenda suurendamine 2 võrra
console.log("Väärtuse suurendamine 2 võrra: " + result);

// samaväärsed:
// result++;
// result += 1;
// result = result + 1;

result *= 10;
console.log(result);

result /= 8;
console.log(result);

result -= 2;
console.log(result);

const loggedIn = false;
console.log(loggedIn);

if (loggedIn === false) {
  console.log("Sa pole veel sisse loginud!");
}

const cartSum = 401;
if (cartSum > 50) {
  console.log("Said tasuta pakiautomaati tarne!");
}

if (cartSum > 100) {
  console.log("Said tasuta kingituse!");
}

const tarneLinn = "Tallinn";
if (cartSum > 50 && tarneLinn === "Tallinn") {
  console.log("Said tasuta kullerteenuse!");
}

if (cartSum > 500 || (tarneLinn === "Tallinn" && cartSum > 400)) {
  console.log("Said tasuta fööni kaasa!");
}

const makstud = false;
if (makstud) { // if (makstud === true)
  console.log("Tellimus on edukalt makstud");
}

if (!makstud) { // if (makstud === false)
  console.log("Tellimus on maksmata");
}

if (makstud === true) {
  console.log("Tellimus on edukalt makstud");
} else {
  console.log("Tellimus on maksmata");
}


if (tarneLinn !== "Tallinn") {
  console.log("Kui soovid kullerteenust, pead maksma");
}

// === range võrdlus
// == leebe võrdlus (andmetüüp võib olla erinev, aga seda ei soovita kasutada)
// = anname väärtust
// < väiksem
// <= väiksem võrdne
// > suurem
// >= suurem võrdne
// !== ei võrdu siis on OK

// Harjutus:
// Tee 3 muutujat, mis on täisarvud
// Kui üks nendest kolmest on negatiivne, siis printi "Vale väärtus"
// Kui kõik numbrid on võrdsed, printi "Kõik numbrid on võrdsed"
// Kui kõik numbrid on erinevad, printi "Kõik numbrid on erinevad"
// Muul juhul printi "Kõik pole samad, aga 2 numbrit on samad"

