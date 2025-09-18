// Definição da Classe
class Heroi {
    // O construtor para inicializar as propriedades do objeto
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // O método para realizar o ataque
    atacar() {
        const ataques = {
            mago: 'magia',
            guerreiro: 'espada',
            monge: 'artes marciais',
            ninja: 'shuriken'
        };

        const ataque = ataques[this.tipo] || 'um ataque indefinido';

        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias (objetos) da classe
let heroiMago = new Heroi('Gandalf', 150, 'mago');
let heroiGuerreiro = new Heroi('Aragorn', 35, 'guerreiro');

// Chamando o método atacar para cada herói
heroiMago.atacar();
heroiGuerreiro.atacar();
