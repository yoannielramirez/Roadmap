const usuario = { id: 1 };

const mapa = new Map();
mapa.set(usuario, "Valores privados");
mapa.set(42, "Aqui hay un numero");

console.log(mapa.size);
console.log(mapa.get(42));
console.log(mapa.has(usuario));
mapa.delete(42);
mapa.set(3, "Aqui esta el numero 3");

console.log(mapa.keys());
console.log();

console.log(mapa.values());
console.log(mapa.entries());

const arrayFromMap = Array.from(mapa);
console.log(arrayFromMap);

const objFromMap = Object.fromEntries(mapa);
console.log(objFromMap);

const mapaUsuarios = new Map();

mapaUsuarios.set(1, {
  nombre: "Yoanniel",
  edad: 20,
  email: "yoannielramirez@gmail.com",
});
mapaUsuarios.set(2, {
  nombre: "Yoanni",
  edad: 13,
  email: "yoannisama@gmail.com",
});

console.log(mapaUsuarios.get(1));

const arrayUsuarios = Array.from(mapaUsuarios);
const nombres = arrayUsuarios.map((u) => u[1].nombre);

console.log(nombres);

const emailMayores = arrayUsuarios
  .filter((u) => u[1].edad > 18)
  .map((u) => u[1].email);

console.log(emailMayores);
