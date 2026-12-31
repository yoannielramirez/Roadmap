let string = "Esto es una cadena de texto";
const nombre = "Yoanniel";
let saludo = "Hola";

console.log(string.length); // devuelve la cantidad de caracteres de la cadena de texto
console.log(string.includes("Esto")); // devulve true si encuentra la subcadena pasada por parametro
console.log(string.indexOf("de")); // devuelve la posicion del primer valor que coincida con la subcadena
console.log(string.lastIndexOf("de")); // devuelve la posicion del ultimo valor que coincida con la subcadena
console.log(string.at(8)); // devulve el valor en la posicion especificada
console.log(string.concat(" ", saludo, " ", nombre)); //concatena el string con los pasados por parametro
console.log(string.trim()); // elimina espacios en blanco al inicio y al final
console.log(string.toLowerCase()); // convierte toda la cadena de texto a minuscula
console.log(string.toUpperCase()); // convierte toda la cadena de texto a mayuscula
console.log(string.repeat(3)); //repite la cadena de texto tantas veces como pasada por parametro
console.log(string.endsWith("xto")); // devuelve true si el texto termina con la subcadena pasada por parametro
console.log(string.split(" ")); // separa el array en subcadenas cada vez que encuentra el valor pasado por parametro , devuelve un array con estas subcadenas
console.log(string.substring(3, 10)); // devuelve la subcadena que se encuentra entre los indices pasados por parametros
