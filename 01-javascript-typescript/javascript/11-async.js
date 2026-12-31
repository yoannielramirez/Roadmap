// codigo sincrono

/*console.log("Inicio");
for (let i = 0; i < 10000000000; i++) {}
console.log("Fin");*/

// Event loop -> bucle de eventos

// Componentes del event loop
// call-satck -> Pila de ejecucion
// APIs -> del navegador o node.js : lo que ejecuta lo asincrono
// Task-Queue y Microtask-Queue : lista de tareas

// Flujo del event loop
// 1. Call-Stack
// 2. Operaciones asincronas
// 3. Operacion termina -> la coloca en Task-Queue o Microtask
// 4. Si Call Satck vacio -> mueve tareas del microtask o task queue al call satck
// 5. El proceso se repite

// Codigo asincrono

// - Callbacks

/*console.log("Inicio");
setTimeout(() => {
  console.log("Proceso asincrono");
}, 2000);
console.log("Fin");

// Problema -> Callback Hell

const paso1 = (callback) => {
  setTimeout(() => {
    console.log("Paso 1 terminado");
    callback();
  }, 1000);
};

const paso2 = (callback) => {
  setTimeout(() => {
    console.log("Paso 2 terminado");
    callback();
  }, 1000);
};
const paso3 = (callback) => {
  setTimeout(() => {
    console.log("Paso 3 terminado");
    callback();
  }, 1000);
};

paso1(() => {
  paso2(() => {
    paso3(() => {
      console.log("Callback hell");
    });
  });
});*/

// Promesas
/*
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const ok = true;
    if (ok) {
      resolve("Operacion exitosa");
    } else reject("Se ha producido un error");
  });
});

// resolve es lo que devolvera la promesa en el .then
// reject lo que devolvera en el .catch

promise
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

const promesa2 = new Promise((resolve, reject) => {
  const data = {
    name: "Yoanniel",
    age: 20,
    email: "yoanniel@gmail.com",
  };
  resolve(data);
  reject("Ha ocurrido un error");
});

promesa2
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

// Encadenamiento de promesas

promise.then(
  promesa2
    .then((result) => {
      console.log(result);
    })
    .then(() => {
      console.log("Todas las promesas completadas");
    }),
);*/

// async - await

/*async function process() {
  console.log("Inicio");
  console.log("Fin");
}

const wait = async () => {
  console.log("antes de resolverlo");

  await process();
  console.log("Esto despues de resolver el proceso");
};

wait();*/

// Ejemplos

/*const greet = (callback) => {
  setTimeout(() => {
    callback();
  }, 2000);
};

function hola(nombre) {
  console.log("Hola " + nombre);
}
greet(() => {
  hola("Yoanniel");
});*/

/*const task1 = async (callback) => {
  setTimeout(() => {
    callback();
  }, 1000);
};

const task2 = async (callback) => {
  setTimeout(() => {
    callback();
  }, 2000);
};

const task3 = async (callback) => {
  setTimeout(() => {
    callback();
  }, 3000);
};

const process = async () => {
  try {
    await task1(() => {
      console.log("Tarea 1 ejecutada");
    });
    await task2(() => {
      console.log("Tarea 2 ejecutada");
    });
    await task3(() => {
      console.log("Tarea 3 ejecutada");
    });
  } catch (error) {
    console.log("Error en el proceso");
  }
};

process();*/

/*const verificarNumero = (numero) => {
  return new Promise((resolve, reject) => {
    if (numero % 2 == 0) {
      resolve(console.log("El numero es par"));
    } else reject(console.log("El numero es impar"));
  });
};

verificarNumero(5)
  .then()
  .catch((error) => error);*/

/*async function firstTask() {
  setTimeout(() => {
    console.log("Primera tarea completada");
  }, 1000);
}

async function secondTask() {
  setTimeout(() => {
    console.log("Segunda tarea completada");
  }, 2000);
}

async function thirdTask() {
  setTimeout(() => {
    console.log("Tercera tarea completada");
  }, 1500);
}

async function executeTask() {
  await firstTask();
  await secondTask();
  await thirdTask();
}

executeTask();*/

/*function getUser(id) {
  return new Promise((resolve, reject) => {
    if (id < 5) {
      resolve({ id, nombre: "Usuario " + id });
    } else reject("Usuario no encontrado");
  });
}
try {
  const user = await getUser(2);
  console.log(user);
} catch (error) {
  console.log(error);
}*/
