class Persona {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hi, my name is ${this.name}`);
  }
}

const persona = new Persona("Yoanniel", 20);

persona.sayAge = function () {
  console.log(`I have ${this.age} years`);
};
persona.sayAge();

// Abstraccion

class Animal {
  constructor(name) {
    if (new.target === Animal) {
      throw new Error("No se puede instanciar una clase abstracta");
    }
    this.name = name;
  }
  makeSound() {
    throw new Error("Este metodo debe ser llamado por la subclase");
  }
}

// Polimorfismo -> capacidad de las clases dervidas de una clase abstracta

class Cat extends Animal {
  makeSound() {
    console.log("Miau");
  }
}
const cat = new Cat("Gato");
console.log(cat);
cat.makeSound();

// Mixins
const flyMixin = {
  fly() {
    console.log("Esta volando");
  },
};

class Bird extends Animal {}

Object.assign(Bird.prototype, flyMixin);

const ave = new Bird("Ave");
ave.fly();

// Singleton -> para crear una sola instancia de una clase

class Session {
  constructor(name) {
    if (Session.instance) {
      return Session.instance;
    }
    Session.instance = this;
    this.name = name;
  }
}

const usuario1 = new Session("Yoanniel");
const usuario2 = new Session();
console.log(usuario1);
console.log(usuario2);

// instanceof -> verificar instancia
console.log(cat instanceof Cat); //true

// create
const anotherCat = Object.create(Cat.prototype);
console.log(anotherCat);

// proxy -> interceptar el comportamiento de las clases

const proxy = {
  get(target, property) {
    return target[property];
  },
  set(target, property, value) {
    if (property === "balance" && value < 0) {
      throw new Error("El valor tiene que ser mayor que cero");
    }
  },
};

class BanckAccount {
  constructor(balance) {
    this.balance = balance;
  }
}

const myAccount = new Proxy(new BanckAccount(100), proxy);

console.log(myAccount.balance);

// Ejercicios

const car = {
  marca: "Lamborghini",
  getMarca: function () {
    return this.marca;
  },
};

car.arrancar = function () {
  console.log("Estoy arrancando");
};

car.arrancar();

console.log(car.getMarca());

const car2 = Object.create(car);
console.log(car2.marca);

const velocidad = {
  velocidad: "300 km/h",
};

const fullCar = Object.assign(car, velocidad);

console.log(fullCar);

class Car {
  constructor(marca) {
    if (new.target == Car) {
      throw new Error("Esta es una clase abstracta");
    }
    this.#marca = marca;
  }
  #marca;
  getMarca = () => {
    return this.#marca;
  };

  arrancar = () => {
    throw new Error("Solo en subclases");
  };
}

class Lamborghini extends Car {
  arrancar = () => {
    console.log("run");
  };
}

const myCar = new Lamborghini("lamborghini 3-ultra");

myCar.arrancar();

class Bugatti extends Car {
  arrancar = () => {
    console.log("ron");
  };
}

const anotherCar = new Bugatti("ryzen-5000");
console.log(anotherCar.getMarca());

class session {
  constructor(name) {
    if (Session.instance) {
      return Session.instance;
    }
    Session.instance = this;
    this.name = name;
  }

  setName(newName) {
    this.name = newName;
  }
}

const proxySession = {
  get(target, property) {
    console.log("Proxy funcionando");

    return target[property];
  },
  set(target, property, value) {
    if (value.lenght < 3) {
      throw new Error("El nombre tiene que tener mas de tres letras");
    }
  },
};

const mySession = new Proxy(new session("Yoanniel"), proxySession);
console.log(mySession.name);
