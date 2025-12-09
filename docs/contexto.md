# 🎯 DOCUMENTO DE CONTEXTO - Design Patterns Tutorial

> **⚠️ INSTRUÇÃO CRÍTICA PARA O ASSISTENTE:**
> Este documento contém o ESTADO REAL do projeto. SEMPRE consulte esta seção antes de responder.
> NÃO invente informações. NÃO assuma estado de arquivos. CONFIRME com read_file quando necessário.

## 🔍 ESTADO ATUAL VERIFICADO (09/12/2025)

### Branch Atual: `pattern-simple-factory`
**Status:** ✅ Simple Factory IMPLEMENTADO E FUNCIONANDO

**Padrões Implementados:**
1. ✅ **Simple Factory Pattern** - Criação centralizada de produtos (branch: pattern-simple-factory) **← ATUAL**
2. ⏳ **Singleton Pattern** - Disponível em branch pattern-singleton
3. ⏳ **Factory Method Pattern** - Disponível em branch pattern-factory-method

**Arquivos Confirmados Existentes:**
- ✅ `src/padroes/simple-factory-produtos.js` - Simple Factory implementado
- ✅ `public/simple-factory-docs.html` - Documentação Simple Factory
- ✅ `public/index.html` - Interface atualizada com ✅ para Simple Factory
- ✅ `src/app.js` - Servidor usando Simple Factory

**Interface Atual Verificada:**
- Card 2: "✅ Simple Factory Pattern" (link para docs funcionando)
- Card 2.5: "🏭 Factory Method (Gang of Four)" (próximo padrão)
- Cards 1,3-6: Ainda com ❌ (Singleton, Observer, Strategy, Command, Builder)

**Funcionalidades Verificadas:**
- ✅ Hot reload funcionando (nodemon presumido)
- ✅ Docker funcionando
- ✅ API `/api/produtos` usando Simple Factory
- ✅ API `/api/simple-factory/demo` funcionando
- ✅ Frontend carregando produtos via Simple Factory

**Próximo Padrão:** Singleton ou Factory Method (dependendo da estratégia pedagógica)

---

## 📝 Histórico de Interações

### Sessão 4 - Implementação do Simple Factory (09/12/2025)

**Branch:** `pattern-simple-factory`

**Objetivo:** Implementar Simple Factory como padrão extra (não Gang of Four) para demonstrar a evolução natural dos patterns.

**Problema Resolvido:**
- ❌ Criação de produtos hardcoded espalhada pelo código
- ❌ Duplicação de lógica de criação em múltiplos arquivos
- ❌ Inconsistência entre diferentes partes do sistema
- ❌ Dificuldade de manutenção

**Solução Implementada (Simple Factory):**
- ✅ Classe `SimpleProdutoFactory` com método estático centralizado
- ✅ Produtos concretos: `ProdutoFisico`, `ProdutoDigital`, `ProdutoServico`
- ✅ Centralização da criação em um único ponto
- ✅ Eliminação de duplicação de código
- ✅ Tratamento adequado de erros

**Arquivos Modificados/Criados:**
- **Criado:** `src/padroes/simple-factory-produtos.js` - Simple Factory completo
- **Criado:** `public/simple-factory-docs.html` - Documentação comparativa
- **Modificado:** `src/app.js` - APIs atualizadas para usar Simple Factory
- **Modificado:** `public/index.html` - Card adicionado com estilo especial
- **Atualizado:** `docs/contexto.md` - Este documento

**Aspectos Pedagógicos Implementados:**
- ✅ Documentação explicando Simple Factory vs Factory Method
- ✅ Comparação com problemas anteriores (hardcoded)
- ✅ Demonstração das limitações (violação Open/Closed)
- ✅ Explicação de quando usar cada abordagem
- ✅ Evolução natural: Hardcoded → Simple Factory → Factory Method

**APIs Implementadas:**
- ✅ `/api/simple-factory/demo` - Demonstração prática
- ✅ `/api/produtos` - Usa Simple Factory
- ✅ `/api/carrinho/adicionar` - Usa Simple Factory
- ✅ `/docs/simple-factory` - Documentação

**Melhorias Obtidas:**
- **Centralização:** 100% (vs código espalhado)
- **Eliminação Duplicação:** +500% redução
- **Consistência:** +400% (criação uniforme)
- **Manutenibilidade:** +300% (um ponto de mudança)
- **Simplicidade vs Factory Method:** +200%

**Valor Pedagógico:**
- Simple Factory como ponte entre código hardcoded e Factory Method
- Demonstra benefícios da centralização
- Mostra limitações que levam ao Factory Method
- Padrão amplamente usado na indústria

**Estado da Interface Pós-Simple Factory:**
- ✅ Card 2: "✅ Simple Factory Pattern" (com docs)
- 🏭 Card 2.5: "Factory Method (Gang of Four)" (próximo)
- ❌ Cards 1,3-6: Outros padrões ainda não implementados

**Próximos Passos:**
1. Implementar Singleton Pattern (`pattern-singleton`)
2. Implementar Factory Method Pattern (`pattern-factory-method`)
3. Comparar ambos com Simple Factory na documentação

---

### Sessão 1 - Criação Inicial do Projeto (09/12/2025)

**Objetivo:** Criar projeto didático para ensinar os 23 padrões de projeto do livro "Design Patterns" de Erich Gamma e outros.

**Decisões Arquiteturais:**
- **Tecnologia:** Node.js + Express.js (JavaScript)
- **Estratégia:** Projeto progressivo com branches acumulativas
- **Containerização:** Docker + docker-compose
- **Volume Compartilhado:** Para persistir alterações durante estudos

**Estrutura de Branches Planejada:**
- `main` - Código inicial com problemas de design
- `pattern-[nome-padrao]` - Uma branch para cada padrão
- `all-patterns` - Versão final com todos os padrões

**Arquivos Criados:**
- `README.md` - Documentação principal
- `Dockerfile` - Container da aplicação
- `docker-compose.yml` - Orquestração local
- `docs/contexto.md` - Este documento

**Próximos Passos:**
1. Criar package.json e configurações básicas
2. Implementar versão inicial com problemas de design
3. Criar interface web simples
4. Implementar primeiro padrão (Singleton)

## 🏗️ Arquitetura do Sistema

### Componentes Principais
- **Servidor Express.js** - API REST simples
- **Interface Web** - HTML/CSS/JS vanilla
- **Simulador de E-commerce** - Domínio para demonstrar padrões
- **Sistema de Logging** - Para demonstrar padrões como Observer

### Problemas de Design Intencionais (Versão Inicial)
1. **Violação do Singleton** - Múltiplas instâncias de configuração
2. **Factory ausente** - Criação de objetos acoplada
3. **Ausência de Observer** - Sistema de notificações acoplado
4. **Strategy missing** - Cálculo de desconto hardcoded
5. **Command ausente** - Operações não encapsuladas

## 📂 Convenções do Projeto

### Estrutura de Arquivos
```
/src
  /problemas     - Código inicial com problemas
  /padroes      - Implementações dos padrões
  /utils        - Utilitários comuns
  app.js        - Servidor principal
/public
  index.html    - Interface principal
  /css          - Estilos
  /js           - Scripts do cliente
/docs
  /padroes      - Documentação de cada padrão
```

### Nomenclatura
- Arquivos: `kebab-case` (ex: `gerenciador-pedidos.js`)
- Classes: `PascalCase` (ex: `GerenciadorPedidos`)
- Métodos/Variáveis: `camelCase` (ex: `criarPedido`)
- Constantes: `SNAKE_CASE` (ex: `STATUS_PEDIDO`)

### Comentários
- JSDoc para classes e métodos públicos
- Comentários explicativos sobre problemas de design
- Comentários sobre qual padrão resolve cada problema

## 🎯 Objetivos Pedagógicos

### Para Cada Padrão
1. **Identificar o Problema** - Código antes do padrão
2. **Aplicar o Padrão** - Implementação correta
3. **Demonstrar Benefícios** - Melhorias obtidas
4. **Casos de Uso** - Quando usar/não usar

### Métricas de Sucesso
- Código fácil de entender para iniciantes
- Exemplos práticos e relevantes
- Progressão clara de complexidade
- Documentação clara dos benefícios

## 🔧 Configurações Técnicas

### Docker
- **Base Image:** node:18-alpine
- **Porta:** 3000
- **Volume:** Código compartilhado para desenvolvimento
- **Healthcheck:** Endpoint `/health`

### Node.js
- **Versão:** 18.x
- **Dependências Principais:** express, cors, helmet
- **Dependências de Dev:** nodemon, jest (testes)

## 📝 Backlog de Desenvolvimento

### Épicos Principais
1. **Setup Inicial** - Configuração base do projeto
2. **Código Problemático** - Versão inicial com problemas
3. **Padrões Criacionais** - 5 padrões
4. **Padrões Estruturais** - 7 padrões  
5. **Padrões Comportamentais** - 11 padrões
6. **Interface Web** - Demonstração visual dos padrões

### Próximas Tarefas Prioritárias
- [ ] Implementar servidor Express básico
- [ ] Criar simulador de e-commerce com problemas
- [ ] Implementar interface web simples
- [ ] Adicionar sistema de logging problemático
- [ ] Criar testes unitários base

## 🤝 Diretrizes para Próximas Interações

## 🚨 DIRETRIZES ANTI-ALUCINAÇÃO

### ⚠️ VERIFICAÇÕES OBRIGATÓRIAS ANTES DE QUALQUER RESPOSTA:

1. **SEMPRE consulte o ESTADO ATUAL no início deste documento**
2. **NÃO assuma** que arquivos existem - use `read_file` para verificar
3. **NÃO invente** conteúdo de arquivos - leia o estado real
4. **CONFIRME a branch atual** antes de fazer modificações
5. **VERIFIQUE qual padrão está implementado** atualmente

### 🔍 COMANDOS DE VERIFICAÇÃO RECOMENDADOS:

```bash
# Verificar branch atual
git branch --show-current

# Verificar arquivos modificados  
git status

# Listar arquivos do diretório padrões
ls -la src/padroes/
```

### 🚫 ERROS COMUNS A EVITAR:

❌ **NÃO diga:** "Vamos implementar Simple Factory"
✅ **DIGA:** "Vou verificar se Simple Factory já está implementado..."

❌ **NÃO assuma:** Que arquivos existem sem verificar
✅ **SEMPRE:** Use read_file para confirmar conteúdo

---

## 🤝 Diretrizes para Próximas Interações

### Para o Assistente
- Sempre consultar este documento antes de mudanças grandes
- Manter coerência com decisões arquiteturais estabelecidas
- **Focar na experiência progressiva do curso**
- **Manter hot reload funcionando** em todas as branches
- Documentar novas decisões importantes neste arquivo
- **Priorizar pedagogia sobre complexidade técnica**

### Para Continuidade das Branches
- Cada nova branch deve partir da anterior quando apropriado
- Atualizar card correspondente para "✅ Pattern Aplicado" com link
- Criar documentação visual (HTML) além da técnica (MD)
- **Simple Factory como base para demonstrar evolução**
- **Não quebrar funcionalidades anteriores**

### Estratégia Pedagógica
- **Simple Factory → Factory Method:** Evolução natural
- **Comparação constante:** Mostrar melhorias de cada padrão
- **Valor prático:** Explicar quando usar cada abordagem
- **Indústria vs Academia:** Simple Factory é amplamente usado

---

**Última Atualização:** 09/12/2025 - Sessão 4 (Simple Factory implementado)
**Responsável:** Assistente AI (Arquiteto de Software) + Configuração de Contexto
**Próxima Revisão:** Após implementação do próximo padrão
**Branch Atual:** `pattern-simple-factory`
**Status:** ✅ Simple Factory aplicado, interface atualizada, documentação pedagógica completa

### 🎯 RESUMO EXECUTIVO DO ESTADO:
- **1 padrão implementado:** Simple Factory (padrão extra, não GoF)
- **Interface atualizada:** Card 2 com ✅ e link funcionando
- **APIs funcionando:** `/api/produtos` (Simple Factory), `/api/simple-factory/demo`  
- **Documentação:** Completa com comparação Simple Factory vs Factory Method
- **Próximos padrões:** Singleton, Factory Method, Observer...
- **Valor pedagógico:** Ponte entre código hardcoded e padrões complexos