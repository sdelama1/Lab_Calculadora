function suma(numero1, numero2) {
  if (typeof numero1 !== 'number' || typeof numero2 !== 'number') {
    throw new Error("Deben ser numeros");
  }
  if (numero1 < 0 || numero2 < 0) {
    throw new Error("Deben ser numeros enteros positivos");
  }
  return numero1 + numero2;
}

module.exports = { suma }
