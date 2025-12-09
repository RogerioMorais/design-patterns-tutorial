// public/js/app.js - Script principal da interface
// Demonstra os problemas da versão inicial

class InterfaceApp {
    constructor() {
        this.inicializar();
    }

    inicializar() {
        this.configurarEventListeners();
        this.verificarStatusInicial();
    }

    configurarEventListeners() {
        // Carregar produtos
        document.getElementById('carregar-produtos')?.addEventListener('click', () => {
            this.carregarProdutos();
        });

        // Formulário do carrinho
        document.getElementById('form-carrinho')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.adicionarAoCarrinho();
        });

        // Carregar histórico
        document.getElementById('carregar-historico')?.addEventListener('click', () => {
            this.carregarHistorico();
        });

        // Verificar status
        document.getElementById('verificar-status')?.addEventListener('click', () => {
            this.verificarStatus();
        });
    }

    async carregarProdutos() {
        const botao = document.getElementById('carregar-produtos');
        const lista = document.getElementById('produtos-lista');
        
        try {
            this.mostrarCarregando(botao, 'Carregando...');
            
            const response = await fetch('/api/produtos');
            const produtos = await response.json();
            
            if (response.ok) {
                this.exibirProdutos(produtos, lista);
            } else {
                this.mostrarErro(lista, 'Erro ao carregar produtos');
            }
        } catch (erro) {
            this.mostrarErro(lista, `Erro de conexão: ${erro.message}`);
        } finally {
            this.restaurarBotao(botao, 'Carregar Produtos');
        }
    }

    exibirProdutos(produtos, container) {
        container.innerHTML = '';
        
        if (produtos.length === 0) {
            container.innerHTML = '<p>Nenhum produto encontrado</p>';
            return;
        }

        produtos.forEach((produto, index) => {
            const item = document.createElement('div');
            item.className = 'item-lista fade-in';
            item.style.animationDelay = `${index * 0.1}s`;
            
            item.innerHTML = `
                <h4>${produto.nome}</h4>
                <p><strong>Tipo:</strong> ${produto.tipo}</p>
                <p><strong>Preço:</strong> R$ ${(produto.preco || 0).toFixed(2)}</p>
                <p><strong>ID:</strong> ${produto.id}</p>
                <small>Criado via Factory Method - ${produto.tipo}</small>
            `;
            
            container.appendChild(item);
        });
    }

    async adicionarAoCarrinho() {
        const tipo = document.getElementById('tipo-produto').value;
        const nome = document.getElementById('nome-produto').value;
        const preco = parseFloat(document.getElementById('preco-produto').value);
        const quantidade = parseInt(document.getElementById('quantidade-produto').value);
        const resultado = document.getElementById('resultado-carrinho');

        if (!tipo || !nome || !preco || !quantidade) {
            this.mostrarErro(resultado, 'Todos os campos são obrigatórios');
            return;
        }

        try {
            const response = await fetch('/api/carrinho/adicionar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ tipo, nome, preco, quantidade })
            });

            const data = await response.json();

            if (response.ok) {
                this.mostrarSucesso(resultado, data);
                this.limparFormulario();
            } else {
                this.mostrarErro(resultado, data.erro || 'Erro ao adicionar ao carrinho');
            }
        } catch (erro) {
            this.mostrarErro(resultado, `Erro de conexão: ${erro.message}`);
        }
    }

    async carregarHistorico() {
        const botao = document.getElementById('carregar-historico');
        const lista = document.getElementById('historico-lista');

        try {
            this.mostrarCarregando(botao, 'Carregando...');

            const response = await fetch('/api/historico');
            const data = await response.json();

            if (response.ok) {
                this.exibirHistorico(data.historico, lista);
            } else {
                this.mostrarErro(lista, 'Erro ao carregar histórico');
            }
        } catch (erro) {
            this.mostrarErro(lista, `Erro de conexão: ${erro.message}`);
        } finally {
            this.restaurarBotao(botao, 'Ver Histórico');
        }
    }

    exibirHistorico(historico, container) {
        container.innerHTML = '';

        if (historico.length === 0) {
            container.innerHTML = '<p>Nenhuma operação no histórico</p>';
            return;
        }

        historico.forEach((operacao, index) => {
            const item = document.createElement('div');
            item.className = 'item-lista fade-in';
            item.style.animationDelay = `${index * 0.05}s`;

            const data = new Date(operacao.timestamp).toLocaleString('pt-BR');
            
            let conteudo = '';
            if (operacao.tipo === 'adicionar' && operacao.item) {
                conteudo = `
                    <h4>➕ Produto Adicionado</h4>
                    <p><strong>Produto:</strong> ${operacao.item.produto.nome}</p>
                    <p><strong>Quantidade:</strong> ${operacao.item.quantidade}</p>
                    <p><strong>Subtotal:</strong> R$ ${operacao.item.subtotal.toFixed(2)}</p>
                    <small>Data: ${data}</small>
                `;
            } else if (operacao.tipo === 'remover') {
                conteudo = `
                    <h4>➖ Produto Removido</h4>
                    <p><strong>ID do Produto:</strong> ${operacao.produtoId}</p>
                    <small>Data: ${data}</small>
                `;
            } else {
                conteudo = `
                    <h4>❓ Operação Desconhecida</h4>
                    <p><strong>Tipo:</strong> ${operacao.tipo}</p>
                    <small>Data: ${data}</small>
                `;
            }

            item.innerHTML = conteudo;
            container.appendChild(item);
        });
    }

    async verificarStatus() {
        const botao = document.getElementById('verificar-status');
        const status = document.getElementById('status-app');

        try {
            this.mostrarCarregando(botao, 'Verificando...');

            const response = await fetch('/health');
            const data = await response.json();

            if (response.ok) {
                this.exibirStatus(data, status, true);
            } else {
                this.exibirStatus(data, status, false);
            }
        } catch (erro) {
            this.mostrarErro(status, `Erro de conexão: ${erro.message}`);
        } finally {
            this.restaurarBotao(botao, 'Verificar Status');
        }
    }

    exibirStatus(data, container, sucesso) {
        const icon = sucesso ? '✅' : '❌';
        const classe = sucesso ? 'sucesso' : 'erro';
        
        container.innerHTML = `
            <div class="item-lista ${classe} fade-in">
                <h4>${icon} Status da Aplicação</h4>
                <p><strong>Status:</strong> ${data.status}</p>
                <p><strong>Versão:</strong> ${data.versao}</p>
                <p><strong>Ambiente:</strong> ${data.ambiente}</p>
                <p><strong>Timestamp:</strong> ${new Date(data.timestamp).toLocaleString('pt-BR')}</p>
                <small style="color: #28a745;">🔧 Configuração gerenciada por Singleton</small>
            </div>
        `;
    }

    mostrarSucesso(container, data) {
        container.innerHTML = `
            <div class="item-lista sucesso fade-in">
                <h4>✅ Sucesso!</h4>
                <p>Item adicionado ao carrinho:</p>
                <p><strong>Produto:</strong> ${data.item.produto.nome}</p>
                <p><strong>Quantidade:</strong> ${data.item.quantidade}</p>
                <p><strong>Subtotal:</strong> R$ ${data.item.subtotal.toFixed(2)}</p>
            </div>
        `;
    }

    mostrarErro(container, mensagem) {
        container.innerHTML = `
            <div class="item-lista erro fade-in">
                <h4>❌ Erro</h4>
                <p>${mensagem}</p>
            </div>
        `;
    }

    mostrarCarregando(botao, texto) {
        botao.disabled = true;
        botao.textContent = texto;
        botao.classList.add('loading');
    }

    restaurarBotao(botao, textoOriginal) {
        botao.disabled = false;
        botao.textContent = textoOriginal;
        botao.classList.remove('loading');
    }

    limparFormulario() {
        document.getElementById('form-carrinho').reset();
    }

    verificarStatusInicial() {
        // Verificar se a API está respondendo
        fetch('/health')
            .then(response => response.json())
            .then(data => {
                console.log('🟢 API conectada:', data);
            })
            .catch(erro => {
                console.error('🔴 Erro ao conectar com a API:', erro);
            });
    }
}

// Adicionar estilos dinâmicos para estados
const estilosExtras = `
    .sucesso {
        border-left-color: #28a745 !important;
        background-color: #d4edda !important;
    }
    
    .erro {
        border-left-color: #dc3545 !important;
        background-color: #f8d7da !important;
    }
    
    .loading {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

// Adicionar estilos ao head
const styleSheet = document.createElement('style');
styleSheet.textContent = estilosExtras;
document.head.appendChild(styleSheet);

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Iniciando aplicação Design Patterns Tutorial');
    new InterfaceApp();
    
    // Easter egg para desenvolvedores
    console.log(`
    🎯 Bem-vindo ao Design Patterns Tutorial!
    
    Esta versão possui problemas intencionais de design:
    - Múltiplas configurações (Singleton)
    - Factory hardcoded (Factory Method)  
    - Logging acoplado (Observer)
    - Desconto fixo (Strategy)
    - Sem undo/redo (Command)
    - Criação complexa (Builder)
    
    Use as branches para ver as melhorias! 🌿
    `);
});