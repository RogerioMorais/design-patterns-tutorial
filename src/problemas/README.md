# Problemas de Design Identificados

Este documento cataloga os problemas de design presentes na versão inicial do projeto, que serão resolvidos gradualmente através da aplicação dos padrões de projeto.

## 🚨 Problema 1: Violação do Singleton Pattern

**Arquivo:** `src/app.js` (linhas 8-18)

**Problema:**
- Múltiplas instâncias de configuração (`configuracaoApp` e `configuracaoApp2`)
- Configurações inconsistentes (logLevel diferente)
- Sem garantia de instância única

**Código Problemático:**
```javascript
const configuracaoApp = {
  porta: process.env.PORT || 3000,
  logLevel: 'info'
};

const configuracaoApp2 = {
  porta: process.env.PORT || 3000,
  logLevel: 'debug' // Inconsistente!
};
```

**Impacto:**
- Configurações conflitantes
- Dificuldade de manutenção
- Comportamento inconsistente

**Solução:** Padrão Singleton

---

## 🚨 Problema 2: Factory Pattern Ausente

**Arquivo:** `src/app.js` (linhas 31-54)

**Problema:**
- Criação de objetos hardcoded
- Lógica condicional complexa
- Difícil extensibilidade
- Acoplamento forte

**Código Problemático:**
```javascript
function criarProduto(tipo, nome, preco) {
  if (tipo === 'fisico') {
    return { /* objeto físico */ };
  } else if (tipo === 'digital') {
    return { /* objeto digital */ };
  } // ...
}
```

**Impacto:**
- Código difícil de estender
- Violação do Open/Closed Principle
- Lógica de criação espalhada

**Solução:** Factory Method Pattern

---

## 🚨 Problema 3: Observer Pattern Ausente

**Arquivo:** `src/app.js` (linhas 23-29)

**Problema:**
- Sistema de logging acoplado
- Sem notificações automáticas
- Dificuldade para adicionar novos observadores

**Código Problemático:**
```javascript
function logarInfo(mensagem) {
  console.log(`[INFO] ${new Date().toISOString()}: ${mensagem}`);
}
```

**Impacto:**
- Sistema de logs inflexível
- Sem possibilidade de múltiplos observadores
- Acoplamento forte

**Solução:** Observer Pattern

---

## 🚨 Problema 4: Strategy Pattern Ausente

**Arquivo:** `src/app.js` (linhas 57-67)

**Problema:**
- Cálculo de desconto hardcoded
- Lógica condicional complexa
- Difícil adicionar novos tipos de desconto

**Código Problemático:**
```javascript
function calcularDesconto(tipoDesconto, valor, produto) {
  if (tipoDesconto === 'percentual') {
    return valor * 0.1; // 10% fixo
  } else if (tipoDesconto === 'valor-fixo') {
    return 20; // R$ 20,00 fixo
  } // ...
}
```

**Impacto:**
- Algoritmos de desconto inflexíveis
- Difícil manutenção
- Violação do Open/Closed Principle

**Solução:** Strategy Pattern

---

## 🚨 Problema 5: Command Pattern Ausente

**Arquivo:** `src/app.js` (linhas 72-98)

**Problema:**
- Operações não encapsuladas
- Sem possibilidade de undo/redo
- Histórico inadequado
- Lógica misturada

**Código Problemático:**
```javascript
function adicionarAoCarrinho(produto, quantidade) {
  // Lógica misturada com logging
  const item = { /* ... */ };
  
  // Sem possibilidade de desfazer
  historicoOperacoes.push({
    tipo: 'adicionar',
    item: item
  });
}
```

**Impacto:**
- Impossibilidade de desfazer operações
- Código misturado (responsabilidades múltiplas)
- Difícil testabilidade

**Solução:** Command Pattern

---

## 🚨 Problema 6: Builder Pattern Ausente

**Arquivo:** `src/app.js` (linhas 107-131)

**Problema:**
- Construção de objetos complexos manual
- Propensa a erros
- Muitos parâmetros
- Ordem de construção importante

**Código Problemático:**
```javascript
function criarPedido(clienteId, itens, enderecoEntrega, formaPagamento) {
  const pedido = {
    id: Date.now(), // ID problemático
    clienteId: clienteId,
    itens: itens,
    // ... construção manual
  };
  
  // Cálculo manual do total
  for (let item of itens) {
    pedido.total += item.subtotal;
  }
}
```

**Impacto:**
- Código verboso
- Propenso a erros
- Difícil de manter
- Validações espalhadas

**Solução:** Builder Pattern

---

## 📈 Resumo dos Impactos

| Problema | Impacto Principal | Dificuldade de Manutenção | Extensibilidade |
|----------|-------------------|---------------------------|-----------------|
| Singleton | Configurações inconsistentes | Alta | Baixa |
| Factory | Criação acoplada | Alta | Muito Baixa |
| Observer | Logging inflexível | Média | Baixa |
| Strategy | Algoritmos fixos | Alta | Muito Baixa |
| Command | Sem undo/redo | Média | Baixa |
| Builder | Construção complexa | Alta | Baixa |

## 🎯 Ordem de Implementação Sugerida

1. **Singleton** - Base para configurações consistentes
2. **Factory** - Melhora criação de objetos
3. **Observer** - Sistema de notificações flexível
4. **Strategy** - Algoritmos intercambiáveis
5. **Command** - Operações encapsuladas com undo/redo
6. **Builder** - Construção de objetos complexos

Cada padrão resolve problemas específicos e, quando combinados, resultam em um código mais limpo, flexível e manutenível.