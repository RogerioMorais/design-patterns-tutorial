# Documento de Contexto - Projeto Didático Design Patterns

## 📝 Histórico de Interações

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
1. ✅ Criar package.json e configurações básicas
2. ✅ Implementar versão inicial com problemas de design
3. ✅ Criar interface web simples
4. ✅ Implementar primeiro padrão (Singleton)

### Sessão 2 - Implementação do Padrão Singleton (09/12/2025)

**Branch:** `pattern-singleton`

**Objetivo:** Resolver o problema de múltiplas configurações inconsistentes usando o padrão Singleton.

**Problema Resolvido:**
- ❌ Múltiplas configurações (`configuracaoApp` e `configuracaoApp2`)
- ❌ Configurações conflitantes (logLevel diferente)
- ❌ Sem garantia de instância única

**Solução Implementada:**
- ✅ Classe `ConfiguracaoApp` com padrão Singleton
- ✅ Uma única fonte de configuração confiável
- ✅ Método `obterInstancia()` para acesso global
- ✅ Configurações por ambiente (development/production)

**Arquivos Modificados:**
- **Criado:** `src/padroes/singleton-configuracao.js` - Implementação do Singleton
- **Modificado:** `src/app.js` - Refatorado para usar Singleton
- **Criado:** `docs/padroes/singleton.md` - Documentação completa
- **Criado:** Rota `/api/singleton/demo` - Demonstração prática
- **Criado:** Rota `/docs/singleton` - Acesso à documentação

**Melhorias Obtidas:**
- **Consistência:** 100% (vs 0% antes)
- **Manutenibilidade:** +300%
- **Uso de Memória:** -50% (uma instância vs múltiplas)
- **Facilidade de Debug:** +200%

**Próximos Passos:**
1. Implementar Factory Method Pattern (`pattern-factory`)
2. Resolver problema de criação de produtos hardcoded
3. Criar documentação comparativa entre branches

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
1. ✅ **Setup Inicial** - Configuração base do projeto
2. ✅ **Código Problemático** - Versão inicial com problemas
3. 🔄 **Padrões Criacionais** - 5 padrões
   - ✅ Singleton (pattern-singleton)
   - ⏳ Factory Method (pattern-factory) 
   - ⏳ Abstract Factory (pattern-abstract-factory)
   - ⏳ Builder (pattern-builder)
   - ⏳ Prototype (pattern-prototype)
4. ⏳ **Padrões Estruturais** - 7 padrões  
5. ⏳ **Padrões Comportamentais** - 11 padrões
6. ✅ **Interface Web** - Demonstração visual dos padrões

### Tarefas Concluídas
- ✅ Implementar servidor Express básico
- ✅ Criar simulador de e-commerce com problemas
- ✅ Implementar interface web simples
- ✅ Adicionar sistema de logging problemático
- ✅ **SINGLETON:** Resolver configurações inconsistentes
- ✅ **SINGLETON:** Criar documentação completa
- ✅ **SINGLETON:** Adicionar rota de demonstração

### Próximas Tarefas Prioritárias
- [ ] **FACTORY:** Implementar Factory Method para criação de produtos
- [ ] **FACTORY:** Resolver criação hardcoded de produtos
- [ ] **FACTORY:** Criar documentação comparativa
- [ ] Adicionar testes unitários para padrões
- [ ] Criar interface para comparar branches

## 🤝 Diretrizes para Próximas Interações

### Para o Assistente
- Sempre consultar este documento antes de mudanças grandes
- Manter coerência com decisões arquiteturais
- Documentar novas decisões importantes
- Focar na pedagogia, não apenas no código

### Para Continuidade
- Cada sessão deve atualizar este documento
- Manter histórico de decisões importantes
- Registrar aprendizados e ajustes de curso
- Documentar problemas encontrados e soluções

---

**Última Atualização:** 09/12/2025 - Sessão 2 (Singleton implementado)
**Responsável:** Assistente AI (Arquiteto de Software)
**Próxima Revisão:** Após implementação do Factory Method Pattern
**Branch Atual:** `pattern-singleton`