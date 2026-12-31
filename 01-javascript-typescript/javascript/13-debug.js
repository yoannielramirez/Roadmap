const dividir = (a, b) => {
  if (b == 0) {
    throw new Error("La division entre 0 no esta definida");
  }

  return a / b;
};

dividir(5, 6);
