let nombre = "Yoanniel"; // = -> operador de asigancion

if (nombre == "Yoanniel") {
  console.log("Soy yo");
} // == -> operador de igualdad

if (nombre === "Yoanniel") {
  console.log("Soy yo");
} // === -> operador de igualdad estricto

let suma = 5 + 8; // operador de suma
console.log(suma); // 13

let resta = suma - 6; // operador de resta
console.log(resta); // 7

let multiplicacion = 5 * 9; //operador de multiplicacion
console.log(multiplicacion); // 45

let division = multiplicacion / 5; // operador de division
console.log(division); // 9

let potencia = 5 ** 2; // operador de potencia
console.log(potencia); // 25;

let age = 20;

if (nombre == "Yoanniel" && age > 18) {
  console.log("Yoanniel es estudiante");
} // && -> AND : se tiene que cumplir obligatoriamente las dos proposiciones

let mayor = true;

if (age >= 18 || mayor) {
  console.log("Es mayor de edad");
} // || -> OR : solo se tiene que cumplir una de las proposiciones

console.log(!mayor); // ! -> NOT : negacion

// Operadores ternarios
mayor && age >= 18
  ? console.log("Eres mayor de edad")
  : console.log("Eres menor de edad");
