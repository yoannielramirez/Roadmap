/*class Persona {
  nombre;
  edad;
}

const estudiante = new Persona();

estudiante.nombre = "Yoanniel";
estudiante.edad = 20;

console.log(estudiante.edad);

class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }
  nombre;
  raza;
  edad;
}

const perro = new Perro("Stich", "Pequine", 7);
console.log(perro);

const caja = {
  color: "azul",
  ancho: 15,
};

console.log(caja);*/

// Herencia

let person = {
  name: "Yoanniel",
  age: 20,
  weight: 75,
  greet() {
    console.log(`Hi, myname is ${this.name} `);
  },
};

let programmer = Object.create(person);

console.log(programmer.name);

//Assign

let objeto_fuente = { nombre: "Yoanniel" };
let persona_details = { age: 20 };

let fullPerson = Object.assign(objeto_fuente, persona_details);
console.log(fullPerson);

console.log(Object.keys(person)); //claves
console.log(Object.entries(person)); // devuelve un array con elementos pares de clave-valor
console.log(Object.values(person)); //devuelve los valores

// Call -> llama a la funcion con un this especifico y argumentos uno por uno

const persona = {
  name: "Yoanniel",
};

function saludar(apllido, edad) {
  console.log(
    `Hola, mi nombre es ${this.name} ${apllido} y tengo ${edad} anos`,
  );
}

saludar.call(persona, "Ramirez", 20);

// Apply -> lo mismo que el call pero se pasan los argumentos por un array

saludar.apply(persona, ["Ramirez", 20]);

// Bind -> crea una nueva funcion con el this fijo

const saludarYoanniel = saludar.bind(persona, "Garcia", 20);
saludarYoanniel();
