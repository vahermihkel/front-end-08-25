const eesnimi = "Tõnu";
const email = "tõnn@gmail.com";
const telefoninumber = "+3725567890";

registreerumine();

function registreerumine() {
  if (eesnimi.length < 2) {
    console.log("Eesnimi on liiga lühike!");
    return; // lõpetab koodi
  }

  if (email.includes("@") === false) {
    console.log("Email peab sisaldama @ märki!");
    return;
  }

  if (telefoninumber.startsWith("+372") === false) {
    console.log("Telefoninumber peab algama suunakoodiga!");
    return;
  }

  console.log("Registreerutud!");
}



const a = "aadu";
const b = "be";
if (a < b) {
  // true
  console.log(`${a} is less than ${b}`);
} else if (a > b) {
  console.log(`${a} is greater than ${b}`);
} else {
  console.log(`${a} and ${b} are equal.`);
}