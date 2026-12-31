var nombre = "Yoanniel"; // variable global
let edad = 20; // variable de bloque
const apellido = "Ramirez"; // constante

//Ejemplo variable global
if (edad >= 20) {
  var mayor = true;
}
console.log(mayor); //imprime true xq la variable es global y puede ser llamada desde cualquier lugar de este codigo

//Ejemplo varibale de bloque
if (edad >= 20) {
  let mayor = true;
  console.log(mayor); // imprime true xq esta siendo llamada desde el bloque que fue creada
}
console.log(mayor); // imprime error xq la variable es de bloque y solo existe en el bloque que fue creada

if (edad >= 20) {
  const mayor = true;
  console.log(mayor); //imprime true xq esta siendo llamada desde el bloque que fue creada
}
console.log(mayor); // imprime error xq las variables const son de bloque y solo existe en el bloque que fue creada

// Tipos de datos
let age = 20; // Number
let average = 4.3; // Number
let name = "Yoanniel"; // String
let student = true; // Boolean
let girlfriend = undefined; // Undefined
let money = null; // Null
