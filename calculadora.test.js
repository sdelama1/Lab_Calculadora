const { suma } = require("./calculadora");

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

    // Act & Assert
    expect(() => suma(numeroNegativo1, numeroNegativo2)).toThrow("Deben ser numeros enteros positivos")
  })
  test("suma de un numero enteros negativo y un numero entero positivo", () => {
    const numeroNegativo = -1;
    const numeroPositivo = 2;
    expect(() => suma(numeroNegativo, numeroPositivo)).toThrow("Deben ser numeros enteros positivos");
  })
  test("excepcion si no es un número", () => {
    expect(() => suma("a", 1)).toThrow("Deben ser numeros");
  })
})
