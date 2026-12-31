/*
let nombres = ["Yoanniel", "Danaysi", "Yoanni", "Michael"];
let edades = [20, 40, 13, 38];

console.log(nombres.length); // tamano del array
console.log(nombres.includes("Yoanniel")); // devuelve true si encuentra la subcadena pasada por parametro

let mayores = edades.filter((e) => e > 18); // crea un nuevo array que cumpla las condiciones especificadas en la callback
console.log(mayores);

let dobles = edades.map((e) => e * 2); // crea un nuevo array de igual tamano anadiendo las funcionalidades especficadas en la callback o simplemente recorre el array
console.log(dobles);

if (edades.every((e) => e > 18)) {
  console.log("Todos son mayores de edad");
} else console.log("No todos son mayor de edad"); // devuelve true si todos los elementos del array cumplen la condicion especificada en la callback

if (edades.some((e) => e < 18)) {
  console.log("Algunos son menores de edad");
} // devuelve true si encuentra al menos uno que cumpla con la callback

const nuevasEdades = edades.splice(1, 2); // elimina elementos del array , el primer parametro es donde comienza a eliminar y el segundo es la cantidad de elementos que eliminara a partir del inicio
console.log(nuevasEdades);

nombres.push("Dalia"); // agrega al final del array
edades.push(67);

nombres.pop(); //elimina el ultimo elemto en el array
edades.pop();

const find = edades.find((value) => value == 20);
console.log(find);

let indice = nombres.findIndex((valor, indice) => {
  if (valor == "Danaysi") {
    return indice;
  }
});
console.log(indice);

const parte = nombres.slice(1, 3); // crea un nuevo array solo con el subarray especificado en los indices de los parametros , el primer parametro el indice inicial y el otro el final
console.log(parte);

let primerElemento = nombres.shift(); //elimina y devuelve el primer elemento del array
console.log(primerElemento);

nombres.unshift("Yoanniel"); // agrega al inicio del array

let reverso = nombres.reverse();
console.log(reverso);

const arrayJoin = nombres.join("/"); // devuelve un string de todos los elementos del array separados por el valor ingresado en el parametro
console.log(arrayJoin);

nombres.forEach((element) => {
  element = element.concat("/d");
}); //itera todo el array
*/

//Ejemplos
/*const notas = [
  [5, 4, 2, 1],
  [5, 5, 5, 4],
  [2, 3, 4, 5],
  [2, 3, 2, 2],
];

const nombresEx = ["Yoanniel", "Yoanni", "Danaysi", "Michael"];

const promedios = notas.map((n) => {
  const suma = n.reduce((acc, actual) => acc + actual, 0);
  return suma / n.length;
});

console.log(promedios);

const suspensos = nombresEx.filter((n, i) => promedios[i] <= 2.5);
console.log(suspensos);*/

const numbers = [2, 5, 6, 8, 9];

const cubosPares = numbers.map((n) => n ** 3).filter((n) => n % 2 == 0);
console.log(cubosPares);

const ordenados = [];

while (numbers.length != 0) {
  let mayor = 0;
  let indiceMayor = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > mayor) {
      mayor = numbers[i];
      indiceMayor = i;
    }
  }
  ordenados.push(mayor);
  numbers.splice(indiceMayor, 1);
}
