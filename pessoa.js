class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`{Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`)
    }
}

module.exports = Pessoa

let pessoa = new Pessoa ("João", 16);
let pessoa1 = new Pessoa ("José", 17);

pessoa.apresentar();
pessoa1.apresentar();