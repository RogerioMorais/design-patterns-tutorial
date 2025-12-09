/**
 * Factory Method Pattern - Implementação Simples e Direta
 * 
 * Factory Method: Define uma interface para criar objetos,
 * mas deixa as subclasses decidirem qual classe instanciar.
 */

// ========== PRODUTO BASE ==========
class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
        this.id = Math.random().toString(36).substr(2, 9);
    }

    obterDetalhes() {
        return {
            id: this.id,
            nome: this.nome,
            preco: this.preco,
            tipo: this.constructor.name
        };
    }
}

// ========== PRODUTOS CONCRETOS ==========
class ProdutoFisico extends Produto {
    constructor(nome, preco, peso = 1) {
        super(nome, preco);
        this.peso = peso;
        this.necessitaEnvio = true;
    }
}

class ProdutoDigital extends Produto {
    constructor(nome, preco, tamanhoMB = 100) {
        super(nome, preco);
        this.tamanhoMB = tamanhoMB;
        this.downloadImediato = true;
    }
}

class ProdutoServico extends Produto {
    constructor(nome, preco, duracaoHoras = 1) {
        super(nome, preco);
        this.duracaoHoras = duracaoHoras;
        this.agendamentoNecessario = true;
    }
}

// ========== CREATOR ABSTRATO ==========
class FabricaProduto {
    // Factory Method - implementado pelas subclasses
    criarProduto(nome, preco, opcoes) {
        throw new Error('Factory Method deve ser implementado pela subclasse');
    }

    // Template Method que usa o Factory Method
    processarPedido(nome, preco, opcoes = {}) {
        console.log(`Processando: ${nome}`);
        const produto = this.criarProduto(nome, preco, opcoes);
        console.log(`Produto criado: ${produto.constructor.name}`);
        return produto;
    }
}

// ========== CONCRETE CREATORS ==========
class FabricaProdutoFisico extends FabricaProduto {
    criarProduto(nome, preco, opcoes) {
        return new ProdutoFisico(nome, preco, opcoes.peso);
    }
}

class FabricaProdutoDigital extends FabricaProduto {
    criarProduto(nome, preco, opcoes) {
        return new ProdutoDigital(nome, preco, opcoes.tamanhoMB);
    }
}

class FabricaProdutoServico extends FabricaProduto {
    criarProduto(nome, preco, opcoes) {
        return new ProdutoServico(nome, preco, opcoes.duracaoHoras);
    }
}

// ========== GERENCIADOR SIMPLES ==========
class GerenciadorProdutos {
    constructor() {
        this.factories = new Map([
            ['fisico', new FabricaProdutoFisico()],
            ['digital', new FabricaProdutoDigital()],
            ['servico', new FabricaProdutoServico()]
        ]);
    }

    criarProduto(tipo, nome, preco, opcoes = {}) {
        const factory = this.factories.get(tipo);
        if (!factory) {
            throw new Error(`Tipo não suportado: ${tipo}`);
        }
        return factory.processarPedido(nome, preco, opcoes);
    }

    obterTiposDisponiveis() {
        return Array.from(this.factories.keys());
    }

    obterInfoDebug() {
        return {
            tiposSuportados: this.obterTiposDisponiveis(),
            totalFactories: this.factories.size,
            padraoImplementado: 'Factory Method'
        };
    }
}

// Instância única para usar no sistema
const gerenciadorProdutos = new GerenciadorProdutos();

module.exports = gerenciadorProdutos;