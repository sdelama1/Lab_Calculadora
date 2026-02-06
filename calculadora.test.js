const { suma } = require("../src/calculadora");

describe("suma", () => {
  test("suma de dos numeros enteros positivos", () => {
    // Arrange
    const numeroPositivo1 = 1;
    const numeroPositivo2 = 2;

    // Act
    const result = suma(numeroPositivo1, numeroPositivo2)

    // Assert
    expect(result).toBe(3)
  })
  test("suma de dos numeros enteros negativos", () => {
    // Arrange
    const numeroNegativo1 = -1;
    const numeroNegativo2 = -2;

    // Act
    const result = suma(numeroNegativo1, numeroNegativo2)

    // Assert
    expect(result).toThrow("Deben ser numeros enteros positivos")
  })
  test("suma de un numero enteros negativo y un numero entero positivo", () => {

  })
  test("excepcion si no es un número", () => {

  })
})
