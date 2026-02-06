const test = require('node:test');
const { suma } = require('../src/calculadora');

describe ("suma", () => {
    test("suma de dos enteros positivos", () => {
        // Arrange
        const numeroPositivo1 = 1;
        const numeroPositivo2 = 2;
        
        // Act
        const result = suma(numeroPositivo1, numeroPositivo2)
        
        // Assert
        expect(result).toTh(3);
    })
    test("suma de dos numeros enteros negativos", () => {

    })

    test("suma de un numero entero negativo y un numero entero positivo", () => {
    })

    test("suma de dos numeros decimales positivos", () => {
    })
})
