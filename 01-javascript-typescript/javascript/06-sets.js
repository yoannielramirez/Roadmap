// Al crear un set se encarga de eliminar todos los duplicados
const array = [1, 1, 5, 5, 7, 9, 2, 3, 4, 6, 7];

const setA = new Set(array);

const setB = new Set([10, 56, 89, 2, 5, 9, 5]);

//Las operaciones de busqueda, insercion , eliminacion son mucho mas rapidas que en un array
console.log(setA.size);
setA.add(4);
console.log(setA);

console.log(setA.has(2));

setA.delete(1);
console.log(setA);

//setA.clear();
//console.log(set);

const union = new Set([...setA, ...setB]);
console.log(union);

const interseccion = new Set([...setA].filter((e) => setB.has(e)));
console.log(interseccion);

const diferenciaA = new Set([...setA].filter((e) => !setB.has(e)));
console.log(diferenciaA);

[...diferenciaA].forEach((n) => console.log(n));
