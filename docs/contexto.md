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

**Última Atualização:** 09/12/2025
**Responsável:** Assistente AI (Arquiteto de Software)
**Próxima Revisão:** Após implementação da versão inicial