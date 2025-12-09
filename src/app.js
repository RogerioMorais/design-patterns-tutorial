// src/app.js - Servidor principal da aplicação
// VERSÃO INICIAL COM PROBLEMAS DE DESIGN INTENCIONAIS
// Esta versão serve como base para demonstrar os problemas que os padrões resolvem

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

// ✅ SOLUÇÃO: Simple Factory implementado
const { SimpleProdutoFactory, SimpleFactoryDemo } = require('./padroes/simple-factory-produtos');

// PROBLEMA 1: Violação do Singleton - Múltiplas configurações
// Cada arquivo pode criar uma nova instância de configuração
const configuracaoApp = {
  porta: process.env.PORT || 3000,
  ambiente: process.env.NODE_ENV || 'development',
  versao: '1.0.0',
  logLevel: 'info'
};

const configuracaoApp2 = {
  porta: process.env.PORT || 3000,
  ambiente: process.env.NODE_ENV || 'development',
  versao: '1.0.0',
  logLevel: 'debug' // Configuração inconsistente!
};

const app = express();

// Middleware básico
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// PROBLEMA 2: Sistema de logging acoplado e sem padrão Observer
function logarInfo(mensagem) {
  console.log(`[INFO] ${new Date().toISOString()}: ${mensagem}`);
}

function logarErro(mensagem) {
  console.error(`[ERROR] ${new Date().toISOString()}: ${mensagem}`);
}

// PROBLEMA 3: Factory Pattern ausente - Criação de objetos hardcoded
function criarProduto(tipo, nome, preco) {
  if (tipo === 'fisico') {
    return {
      tipo: 'fisico',
      nome,
      preco,
      peso: 1.0,
      dimensoes: { largura: 10, altura: 10, profundidade: 10 },
      calcularFrete: function() { return this.peso * 5; },
      toString: function() { return `Produto Físico: ${this.nome}`; }
    };
  } else if (tipo === 'digital') {
    return {
      tipo: 'digital',
      nome,
      preco,
      tamanhoArquivo: 100,
      formatoArquivo: 'PDF',
      calcularFrete: function() { return 0; },
      toString: function() { return `Produto Digital: ${this.nome}`; }
    };
  } else if (tipo === 'servico') {
    return {
      tipo: 'servico',
      nome,
      preco,
      duracaoHoras: 2,
      localAtendimento: 'online',
      calcularFrete: function() { return 0; },
      toString: function() { return `Serviço: ${this.nome}`; }
    };
  }
  // Problema: Sem tratamento adequado para tipos desconhecidos
  return null;
}

// PROBLEMA 4: Strategy Pattern ausente - Cálculo de desconto hardcoded
function calcularDesconto(tipoDesconto, valor, produto) {
  if (tipoDesconto === 'percentual') {
    return valor * 0.1; // 10% fixo - sem flexibilidade
  } else if (tipoDesconto === 'valor-fixo') {
    return 20; // R$ 20,00 fixo
  } else if (tipoDesconto === 'primeira-compra') {
    return valor * 0.15; // 15% para primeira compra
  } else if (tipoDesconto === 'cliente-vip') {
    return valor * 0.25; // 25% para VIP
  }
  return 0;
}

// PROBLEMA 5: Command Pattern ausente - Operações não encapsuladas
let historicoOperacoes = []; // Array global problemático

function adicionarAoCarrinho(produto, quantidade) {
  logarInfo(`Adicionando ${quantidade}x ${produto.nome} ao carrinho`);
  
  // Lógica misturada com logging
  const item = {
    produto: produto,
    quantidade: quantidade,
    subtotal: produto.preco * quantidade
  };
  
  // PROBLEMA: Sem possibilidade de desfazer operações
  historicoOperacoes.push({
    tipo: 'adicionar',
    item: item,
    timestamp: new Date()
  });
  
  return item;
}

function removerDoCarrinho(produtoId) {
  logarInfo(`Removendo produto ${produtoId} do carrinho`);
  
  // PROBLEMA: Operação não pode ser desfeita facilmente
  historicoOperacoes.push({
    tipo: 'remover',
    produtoId: produtoId,
    timestamp: new Date()
  });
}

// PROBLEMA 6: Builder Pattern ausente - Criação de pedidos complexa
function criarPedido(clienteId, itens, enderecoEntrega, formaPagamento) {
  // Construção manual e propensa a erros
  const pedido = {
    id: Date.now(), // ID problemático
    clienteId: clienteId,
    itens: itens,
    enderecoEntrega: enderecoEntrega,
    formaPagamento: formaPagamento,
    status: 'pendente',
    dataCriacao: new Date(),
    total: 0
  };
  
  // Cálculo manual do total
  for (let item of itens) {
    pedido.total += item.subtotal;
  }
  
  // Aplicar desconto de forma hardcoded
  const desconto = calcularDesconto('percentual', pedido.total, null);
  pedido.total -= desconto;
  
  logarInfo(`Pedido criado: ${pedido.id} - Total: R$ ${pedido.total}`);
  return pedido;
}

// Rotas da API
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    versao: configuracaoApp.versao,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/produtos', (req, res) => {
  logarInfo('Requisição para listar produtos');
  
  try {
    // ✅ SOLUÇÃO: Usando Simple Factory para criar produtos
    const produtos = [
      SimpleProdutoFactory.criarProduto('fisico', 'Livro Design Patterns', 89.90, { peso: 1.2 }),
      SimpleProdutoFactory.criarProduto('digital', 'E-book JavaScript', 29.90, { tamanhoMB: 150 }),
      SimpleProdutoFactory.criarProduto('servico', 'Consultoria de Arquitetura', 150.00, { duracaoHoras: 2 })
    ].map(produto => produto.obterDetalhes()); // Converter para JSON serializável
    
    res.json(produtos);
    
  } catch (erro) {
    logarErro(`Erro ao criar produtos: ${erro.message}`);
    res.status(500).json({ erro: 'Erro interno do servidor' });
  }
});

app.post('/api/carrinho/adicionar', (req, res) => {
  const { tipo, nome, preco, quantidade } = req.body;
  
  try {
    // ✅ SOLUÇÃO: Usando Simple Factory para criar produto
    const produto = SimpleProdutoFactory.criarProduto(tipo, nome, preco);
    
    const item = adicionarAoCarrinho(produto, quantidade);
    res.json({ sucesso: true, item: item });
    
  } catch (erro) {
    logarErro(`Erro ao adicionar ao carrinho: ${erro.message}`);
    if (erro.message.includes('Tipo não suportado')) {
      return res.status(400).json({ erro: erro.message });
    }
    res.status(500).json({ erro: 'Erro interno do servidor' });
  }
});

app.post('/api/pedidos', (req, res) => {
  const { clienteId, itens, enderecoEntrega, formaPagamento } = req.body;
  
  try {
    const pedido = criarPedido(clienteId, itens, enderecoEntrega, formaPagamento);
    res.json({ sucesso: true, pedido: pedido });
    
  } catch (erro) {
    logarErro(`Erro ao criar pedido: ${erro.message}`);
    res.status(500).json({ erro: 'Erro interno do servidor' });
  }
});

app.get('/api/historico', (req, res) => {
  res.json({ historico: historicoOperacoes });
});

// ✅ NOVA ROTA: Demonstra o padrão Simple Factory
app.get('/api/simple-factory/demo', (req, res) => {
  logarInfo('🏭 Demonstrando Simple Factory em ação...');
  
  try {
    // Executar demonstração do Simple Factory
    const resultadoDemo = SimpleFactoryDemo.executarDemo();
    
    // Comparação educativa com código hardcoded
    const comparacao = {
      antes: {
        problema: "Criação hardcoded espalhada em vários arquivos",
        exemplo: "if (tipo === 'fisico') return {...}; // Duplicado em 5 lugares!",
        manutencao: "Alterar 5+ arquivos para adicionar novo tipo"
      },
      depois: {
        solucao: "Simple Factory centraliza toda criação",
        exemplo: "SimpleProdutoFactory.criarProduto('fisico', nome, preco)",
        manutencao: "Alterar apenas 1 método para adicionar novo tipo"
      },
      limitacoes: SimpleProdutoFactory.demonstrarLimitacoes()
    };

    res.json({
      titulo: '🏭 Simple Factory Pattern - Demonstração Prática',
      demoResultado: resultadoDemo,
      comparacaoEducativa: comparacao,
      tiposSuportados: SimpleProdutoFactory.obterTiposSuportados(),
      melhorias: {
        duplicacaoCode: "Eliminada 100%",
        pontosModificacao: "5+ → 1",
        consistencia: "100%",
        simplicidade: "Máxima"
      },
      proximoPasso: "Evoluir para Factory Method quando extensibilidade for crítica",
      linkDocumentacao: '/simple-factory-docs.html'
    });
    
  } catch (erro) {
    logarErro(`Erro na demonstração Simple Factory: ${erro.message}`);
    res.status(500).json({ 
      erro: 'Erro na demonstração',
      detalhes: erro.message
    });
  }
});

// ✅ ROTA: Servir documentação do Simple Factory
app.get('/docs/simple-factory', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/simple-factory-docs.html'));
});

// Middleware de tratamento de erros global
app.use((err, req, res, next) => {
  logarErro(`Erro não tratado: ${err.message}`);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

// Iniciar servidor
app.listen(configuracaoApp.porta, () => {
  logarInfo(`Servidor rodando na porta ${configuracaoApp.porta}`);
  logarInfo(`Ambiente: ${configuracaoApp.ambiente}`);
  logarInfo('Acesse: http://localhost:3000');
});

module.exports = app;