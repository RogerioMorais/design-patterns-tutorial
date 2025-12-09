/**
 * Simple Factory Pattern - Implementação Pedagógica
 * 
 * Simple Factory: Encapsula a lógica de criação de objetos em uma única classe/função,
 * mas NÃO usa herança como no Factory Method.
 * 
 * ⚠️ NOTA PEDAGÓGICA:
 * - Simple Factory NÃO é um dos 23 padrões do Gang of Four
 * - É um padrão de mercado amplamente usado por sua simplicidade
 * - Precede o Factory Method - é mais simples mas menos flexível
 * - Útil quando você não precisa da complexidade do Factory Method
 */

// ========== PRODUTOS SIMPLES ==========
class Produto {
    constructor(nome, preco, tipo) {
        this.id = Math.random().toString(36).substr(2, 9);
        this.nome = nome;
        this.preco = preco;
        this.tipo = tipo;
        this.dataCriacao = new Date().toISOString();
    }

    obterDetalhes() {
        return {
            id: this.id,
            nome: this.nome,
            preco: this.preco,
            tipo: this.tipo,
            dataCriacao: this.dataCriacao,
            criadoPor: 'Simple Factory'
        };
    }
}

class ProdutoFisico extends Produto {
    constructor(nome, preco, peso = 1) {
        super(nome, preco, 'Físico');
        this.peso = peso;
        this.necessitaEnvio = true;
        this.prazoEntrega = this.calcularPrazoEntrega();
    }

    calcularPrazoEntrega() {
        return this.peso < 2 ? '3-5 dias' : '7-10 dias';
    }
}

class ProdutoDigital extends Produto {
    constructor(nome, preco, tamanhoMB = 100) {
        super(nome, preco, 'Digital');
        this.tamanhoMB = tamanhoMB;
        this.downloadImediato = true;
        this.formatosSuportados = ['PDF', 'EPUB', 'MP4'];
    }
}

class ProdutoServico extends Produto {
    constructor(nome, preco, duracaoHoras = 1) {
        super(nome, preco, 'Serviço');
        this.duracaoHoras = duracaoHoras;
        this.agendamentoNecessario = true;
        this.modalidade = duracaoHoras > 2 ? 'presencial' : 'online';
    }
}

// ========== SIMPLE FACTORY ==========
class SimpleProdutoFactory {
    /**
     * Simple Factory - Método estático que centraliza a criação
     * 
     * Características:
     * - Uma única classe/função decide qual produto criar
     * - Não usa herança (diferente do Factory Method)
     * - Mais simples, mas menos extensível
     * - Viola Open/Closed Principle (precisa modificar para adicionar tipos)
     */
    static criarProduto(tipo, nome, preco, opcoes = {}) {
        console.log(`🏭 Simple Factory criando produto: ${tipo.toUpperCase()}`);
        
        // ⚠️ NOTA: Esta é a diferença do Factory Method
        // Aqui temos um switch centralizado (não delegado para subclasses)
        switch (tipo.toLowerCase()) {
            case 'fisico':
            case 'físico':
                return new ProdutoFisico(nome, preco, opcoes.peso);
                
            case 'digital':
                return new ProdutoDigital(nome, preco, opcoes.tamanhoMB);
                
            case 'servico':
            case 'serviço':
                return new ProdutoServico(nome, preco, opcoes.duracaoHoras);
                
            default:
                throw new Error(`❌ Tipo de produto não suportado: ${tipo}`);
        }
    }

    /**
     * Método auxiliar para listar tipos suportados
     */
    static obterTiposSuportados() {
        return ['fisico', 'digital', 'servico'];
    }

    /**
     * Método auxiliar para criar produtos de exemplo
     */
    static criarProdutosExemplo() {
        return [
            this.criarProduto('fisico', 'Livro Simple Factory', 45.90, { peso: 0.8 }),
            this.criarProduto('digital', 'Curso Simple Factory', 99.90, { tamanhoMB: 1200 }),
            this.criarProduto('servico', 'Consultoria Simple Factory', 250.00, { duracaoHoras: 2 })
        ];
    }

    /**
     * Demonstração das limitações do Simple Factory
     */
    static demonstrarLimitacoes() {
        return {
            problema: "Para adicionar um novo tipo de produto:",
            solucaoSimpleFactory: "❌ Precisa modificar o switch/if no SimpleProdutoFactory.criarProduto()",
            solucaoFactoryMethod: "✅ Apenas cria uma nova factory class sem modificar código existente",
            principioViolado: "Open/Closed Principle - Simple Factory não é fechado para modificação",
            quandoUsar: "Quando simplicidade é mais importante que extensibilidade"
        };
    }
}

// ========== DEMONSTRAÇÃO EDUCATIVA ==========
class SimpleFactoryDemo {
    static executarDemo() {
        console.log('\n🎯 ===== DEMONSTRAÇÃO SIMPLE FACTORY =====');
        console.log('📚 Simple Factory vs Factory Method - Comparação Didática\n');

        try {
            // 1. Criar produtos via Simple Factory
            console.log('1️⃣ Criando produtos via Simple Factory:');
            const produtos = SimpleProdutoFactory.criarProdutosExemplo();
            
            produtos.forEach((produto, index) => {
                console.log(`   ${index + 1}. ${produto.constructor.name}: ${produto.nome}`);
            });

            // 2. Demonstrar tipos suportados
            console.log('\n2️⃣ Tipos suportados:');
            console.log(`   ${SimpleProdutoFactory.obterTiposSuportados().join(', ')}`);

            // 3. Demonstrar tratamento de erro
            console.log('\n3️⃣ Testando tipo inválido:');
            try {
                SimpleProdutoFactory.criarProduto('inexistente', 'Produto Erro', 0);
            } catch (erro) {
                console.log(`   ✅ Erro capturado: ${erro.message}`);
            }

            // 4. Mostrar limitações
            console.log('\n4️⃣ Limitações do Simple Factory:');
            const limitacoes = SimpleProdutoFactory.demonstrarLimitacoes();
            Object.entries(limitacoes).forEach(([chave, valor]) => {
                console.log(`   ${chave}: ${valor}`);
            });

            return {
                sucesso: true,
                produtos: produtos.map(p => p.obterDetalhes()),
                limitacoes
            };

        } catch (erro) {
            console.error('❌ Erro na demonstração:', erro.message);
            return { sucesso: false, erro: erro.message };
        }
    }
}

module.exports = {
    SimpleProdutoFactory,
    SimpleFactoryDemo,
    // Exportar classes de produto para uso isolado se necessário
    ProdutoFisico,
    ProdutoDigital,
    ProdutoServico
};