let age = 20;

// Condicionales
if (age >= 18) {
  console.log("Eres mayor de edad");
}
if (age >= 20) {
  console.log("Eres un viejo");
} else console.log("Eres menor de edad");

// Bucles

for (let i = 0; i < 5; i++) {
  if (i == 3) {
    continue; // interrumpe el bucle y continua con la siguiente iteracion
  }
  console.log("Hola en la iteracion " + (i + 1));
}

let i = 0;
while (i < 5) {
  console.log("Hola en la iteracion " + (i + 1));
  if (i == 3) {
    break; // interrumpe el bucle y sale de el
  }
  i++;
}

i = 0;
do {
  console.log("Hola");

  i++;
} while (i < 5);
