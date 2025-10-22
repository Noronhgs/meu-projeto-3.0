class CalculadoraSimples {
    somar(a, b) {
        console.log(`resultado da soma ${a + b}`)
    }

    subtrair(a, b) {
        console.log(`resulatado da soma ${a - b}`)
    }

    dividir(a, b) {
        console.log(`resultado da soma ${a / b}`)
    }

    multiplicar(a, b) {
        console.log(`resultado da soma ${a * b}`)
    }
}

module.exports = CalculadoraSimples 

let somar = new calculadora ("a + b")