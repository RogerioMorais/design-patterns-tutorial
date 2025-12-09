// src/app.js - Servidor principal da aplicação
// VERSÃO COM PADRÃO SINGLETON APLICADO
// Esta versão resolve o problema de múltiplas configurações usando o padrão Singleton

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

// ✅ SOLUÇÃO: Padrão Singleton aplicado
// Agora temos uma única fonte de configuração confiável
const configuracao = require('./padroes/singleton-configuracao');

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
    versao: configuracao.obter('versao'),
    ambiente: configuracao.obter('ambiente'),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/produtos', (req, res) => {
  logarInfo('Requisição para listar produtos');
  
  // Lista de produtos hardcoded - Adaptado para JSON
  const produtos = [
    {
      tipo: 'fisico',
      nome: 'Livro Design Patterns',
      preco: 89.90,
      peso: 1.0,
      dimensoes: { largura: 10, altura: 10, profundidade: 10 },
      frete: 5.0, // peso * 5
      descricao: 'Produto Físico: Livro Design Patterns'
    },
    {
      tipo: 'digital', 
      nome: 'E-book JavaScript',
      preco: 29.90,
      tamanhoArquivo: 100,
      formatoArquivo: 'PDF',
      frete: 0,
      descricao: 'Produto Digital: E-book JavaScript'
    },
    {
      tipo: 'servico',
      nome: 'Consultoria de Arquitetura', 
      preco: 150.00,
      duracaoHoras: 2,
      localAtendimento: 'online',
      frete: 0,
      descricao: 'Serviço: Consultoria de Arquitetura'
    }
  ];
  
  res.json(produtos);
});

app.post('/api/carrinho/adicionar', (req, res) => {
  const { tipo, nome, preco, quantidade } = req.body;
  
  try {
    const produto = criarProduto(tipo, nome, preco);
    if (!produto) {
      return res.status(400).json({ erro: 'Tipo de produto inválido' });
    }
    
    const item = adicionarAoCarrinho(produto, quantidade);
    res.json({ sucesso: true, item: item });
    
  } catch (erro) {
    logarErro(`Erro ao adicionar ao carrinho: ${erro.message}`);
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

// ✅ NOVA ROTA: Demonstra o padrão Singleton
app.get('/api/singleton/demo', (req, res) => {
  logarInfo('Demonstrando padrão Singleton');
  
  // Criar múltiplas "instâncias" - todas retornam a mesma
  const ConfiguracaoSingleton = require('./padroes/singleton-configuracao');
  const config1 = ConfiguracaoSingleton;
  const config2 = require('./padroes/singleton-configuracao');
  const config3 = ConfiguracaoSingleton.constructor.obterInstancia();
  
  res.json({
    padrao: 'Singleton',
    demonstracao: {
      mesmaInstancia: config1 === config2 && config2 === config3,
      configuracao1: config1.obterInfoDebug(),
      configuracao2: config2.obterInfoDebug(), 
      configuracao3: config3.obterInfoDebug(),
      problemasResolvidos: [
        'Configurações consistentes em toda aplicação',
        'Uma única fonte de verdade',
        'Economia de memória',
        'Inicialização controlada'
      ]
    },
    url_documentacao: '/docs/singleton'
  });
});

// ✅ ROTA: Servir documentação do Singleton
app.get('/docs/singleton', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/singleton-docs.html'));
});

// Middleware de tratamento de erros global
app.use((err, req, res, next) => {
  logarErro(`Erro não tratado: ${err.message}`);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

// Iniciar servidor
app.listen(configuracao.obter('porta'), () => {
  logarInfo(`🚀 Servidor rodando na porta ${configuracao.obter('porta')}`);
  logarInfo(`Ambiente: ${configuracao.obter('ambiente')}`);
  logarInfo(`Versão: ${configuracao.obter('versao')}`);
  logarInfo('Acesse: http://localhost:3000');
  logarInfo('✨ HOT RELOAD ATIVO - Edite arquivos e veja as mudanças!');
  
  // Debug da configuração singleton
  if (configuracao.ehDesenvolvimento()) {
    console.log('🔧 Debug Singleton:', configuracao.obterInfoDebug());
  }
});

module.exports = app;