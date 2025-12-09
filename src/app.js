// src/app.js - Servidor principal da aplicação
// VERSÃO COM PADRÕES SINGLETON, SIMPLE FACTORY E FACTORY METHOD APLICADOS
// Esta versão resolve problemas de configuração e criação de objetos
// Demonstra a evolução: Hardcoded → Simple Factory → Factory Method

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

// ✅ SOLUÇÃO: Padrão Singleton aplicado - Configuração única
// Agora temos uma única fonte de configuração confiável
const configuracao = require('./padroes/singleton-configuracao');

// ✅ SOLUÇÃO: Simple Factory implementado (padrão intermediário)
const { SimpleProdutoFactory, SimpleFactoryDemo } = require('./padroes/simple-factory-produtos');

// ✅ SOLUÇÃO: Padrão Factory Method aplicado - Evolução do Simple Factory
const gerenciadorProdutos = require('./padroes/factory-produtos');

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

// ✅ PROBLEMA RESOLVIDO: Factory Pattern aplicado!
// A função criarProduto() hardcoded foi substituída pelo Factory Method
// Agora a criação é delegada para factories específicas e extensíveis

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
  
  try {
    // ✅ EVOLUÇÃO: Usando Factory Method (evolução do Simple Factory)
    const produtos = [
      gerenciadorProdutos.criarProduto('fisico', 'Livro Design Patterns', 89.90, { peso: 1.5 }),
      gerenciadorProdutos.criarProduto('digital', 'E-book JavaScript', 29.90, { formatoArquivo: 'EPUB' }),
      gerenciadorProdutos.criarProduto('servico', 'Consultoria de Arquitetura', 150.00, { duracaoHoras: 3 })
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
    // ✅ EVOLUÇÃO: Usando Factory Method (evolução do Simple Factory)
    const produto = gerenciadorProdutos.criarProduto(tipo, nome, preco);
    
    const item = adicionarAoCarrinho(produto, quantidade);
    res.json({ sucesso: true, item: item });
    
  } catch (erro) {
    logarErro(`Erro ao adicionar ao carrinho: ${erro.message}`);
    if (erro.message.includes('Tipo de produto não suportado') || erro.message.includes('Tipo não suportado')) {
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
      limitacoes: SimpleProdutoFactory.demonstrarLimitacoes(),
      evolucao: "Simple Factory → Factory Method (quando extensibilidade é crítica)"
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

// ✅ NOVA ROTA: Demonstra o padrão Factory Method EM AÇÃO (Evolução do Simple Factory)
app.get('/api/factory/demo', (req, res) => {
  logarInfo('🏭 Demonstrando Factory Method em ação...');
  
  try {
    // Array para capturar os logs do processo
    const logs = [];
    
    // Intercepta console.log para capturar o processo
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.join(' '));
      originalLog(...args);
    };
    
    // === DEMONSTRAÇÃO DO FACTORY METHOD ===
    
    // 1. Criar produto físico
    logs.push('1️⃣ Criando produto FÍSICO via Factory Method:');
    logs.push('   Cliente → GerenciadorProdutos.criarProduto("fisico", ...)');
    logs.push('   Gerenciador → FabricaProdutoFisico.processarPedido()');
    logs.push('   Factory Física → criarProduto() → new ProdutoFisico()');
    
    const produtoFisico = gerenciadorProdutos.criarProduto('fisico', 'Livro Design Patterns', 89.90, { peso: 1.5 });
    
    logs.push(`   ✅ Resultado: ${produtoFisico.constructor.name} criado!`);
    logs.push('');
    
    // 2. Criar produto digital
    logs.push('2️⃣ Criando produto DIGITAL via Factory Method:');
    logs.push('   Cliente → GerenciadorProdutos.criarProduto("digital", ...)');
    logs.push('   Gerenciador → FabricaProdutoDigital.processarPedido()');
    logs.push('   Factory Digital → criarProduto() → new ProdutoDigital()');
    
    const produtoDigital = gerenciadorProdutos.criarProduto('digital', 'E-book JavaScript', 29.90, { formatoArquivo: 'EPUB' });
    
    logs.push(`   ✅ Resultado: ${produtoDigital.constructor.name} criado!`);
    logs.push('');
    
    // 3. Criar serviço
    logs.push('3️⃣ Criando SERVIÇO via Factory Method:');
    logs.push('   Cliente → GerenciadorProdutos.criarProduto("servico", ...)');
    logs.push('   Gerenciador → FabricaProdutoServico.processarPedido()');
    logs.push('   Factory Serviço → criarProduto() → new ProdutoServico()');
    
    const produtoServico = gerenciadorProdutos.criarProduto('servico', 'Consultoria Tech', 150.00, { duracaoHoras: 3 });
    
    logs.push(`   ✅ Resultado: ${produtoServico.constructor.name} criado!`);
    logs.push('');
    
    // 4. Demonstrar erro
    logs.push('4️⃣ Testando tipo INEXISTENTE (tratamento de erro):');
    logs.push('   Cliente → GerenciadorProdutos.criarProduto("inexistente", ...)');
    logs.push('   Gerenciador → ❌ Factory não encontrada!');
    
    let erroTipoInvalido = null;
    try {
      gerenciadorProdutos.criarProduto('inexistente', 'Produto Erro', 0);
    } catch (erro) {
      erroTipoInvalido = erro.message;
      logs.push(`   ❌ Erro capturado: ${erro.message}`);
    }
    logs.push('');
    
    // Restaura console.log
    console.log = originalLog;
    
    // === COMPARAÇÃO: Simple Factory vs Factory Method ===
    logs.push('🔍 EVOLUÇÃO: Simple Factory → Factory Method');
    logs.push('');
    logs.push('📚 Simple Factory:');
    logs.push('   SimpleProdutoFactory.criarProduto(tipo, ...) // Switch centralizado');
    logs.push('   ❌ Precisa modificar factory para novo tipo');
    logs.push('');
    logs.push('🏗️ Factory Method:');
    logs.push('   new FabricaProdutoFisico().criarProduto() // Herança e polimorfismo');
    logs.push('   ✅ Nova factory = novo tipo, sem modificar existentes');
    
    res.json({
      titulo: '🏭 Factory Method Pattern - Evolução do Simple Factory',
      processo: logs,
      produtosCriados: {
        fisico: {
          tipo: produtoFisico.constructor.name,
          detalhes: produtoFisico.obterDetalhes(),
          factoryUsada: 'FabricaProdutoFisico'
        },
        digital: {
          tipo: produtoDigital.constructor.name,
          detalhes: produtoDigital.obterDetalhes(),
          factoryUsada: 'FabricaProdutoDigital'
        },
        servico: {
          tipo: produtoServico.constructor.name,
          detalhes: produtoServico.obterDetalhes(),
          factoryUsada: 'FabricaProdutoServico'
        }
      },
      erroTratado: erroTipoInvalido,
      evolucaoDoSimpleFactory: [
        '✅ Extensibilidade: Simple Factory violava Open/Closed, Factory Method respeita',
        '✅ Polimorfismo: Factory Method usa herança, Simple Factory usa switch',
        '✅ Testabilidade: Factories isoladas vs método centralizado',
        '✅ Escalabilidade: Novos tipos sem modificar código existente'
      ],
      factoryMethodEssencia: 'Subclasses decidem qual classe instanciar',
      linkDocumentacao: '/factory-method-docs.html'
    });
    
  } catch (erro) {
    logarErro(`Erro na demonstração Factory: ${erro.message}`);
    res.status(500).json({ 
      erro: 'Erro na demonstração',
      detalhes: erro.message
    });
  }
});

// ✅ ROTAS: Servir documentação dos padrões
app.get('/docs/singleton', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/singleton-docs.html'));
});

app.get('/docs/simple-factory', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/simple-factory-docs.html'));
});

app.get('/docs/factory-method', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/factory-method-docs.html'));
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