function Saludar() {
  console.log("Hola");
}

Saludar();

function SaludarNombre(nombre) {
  console.log("Hola " + nombre);
}

SaludarNombre("Yoanniel");

const saludarYoanniel = SaludarNombre("Yoanniel");
saludarYoanniel;

const saludarArrowFunction = (nombre) => {
  console.log("Hola " + nombre);
};

let nombre = "Maria";

saludarArrowFunction(nombre);

const sumar = (a, b) => a + b;
console.log(sumar(5, 4));

Saludar()
