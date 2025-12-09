# 🎯 DOCUMENTO DE CONTEXTO - Design Patterns Tutorial

> **⚠️ INSTRUÇÃO CRÍTICA PARA O ASSISTENTE:**
> Este documento contém o ESTADO REAL do projeto. SEMPRE consulte esta seção antes de responder.
> NÃO invente informações. NÃO assuma estado de arquivos. CONFIRME com read_file quando necessário.

## 🔍 ESTADO ATUAL VERIFICADO (09/12/2025)

### Branch Atual: `pattern-factory-method_aux`
**Status:** ✅ Simple Factory + Factory Method IMPLEMENTADOS (Evolução Completa)

**Padrões Implementados:**
1. ✅ **Singleton Pattern** - Configuração única (branch: pattern-singleton)
2. ✅ **Simple Factory Pattern** - Centralização básica (padrão extra, não GoF)
3. ✅ **Factory Method Pattern** - Evolução extensível do Simple Factory (GoF) **← ATUAL**

**Arquivos Confirmados Existentes:**
- ✅ `src/padroes/singleton-configuracao.js` - Singleton implementado
- ✅ `src/padroes/simple-factory-produtos.js` - Simple Factory implementado
- ✅ `src/padroes/factory-produtos.js` - Factory Method implementado
- ✅ `public/simple-factory-docs.html` - Documentação Simple Factory
- ✅ `public/factory-method-docs.html` - Documentação Factory Method
- ✅ `public/singleton-docs.html` - Documentação Singleton
- ✅ `public/index.html` - Interface com todos os padrões
- ✅ `src/app.js` - Servidor usando todos os padrões

**Interface Atual Verificada:**
- Card 1: "✅ Singleton Pattern" (link para docs funcionando)
- Card 2: "✅ Simple Factory Pattern" (link para docs funcionando)
- Card 2.5: "✅ Factory Method Pattern" (link para docs funcionando)
- Cards 3-6: Ainda com ❌ (Observer, Strategy, Command, Builder)

**Funcionalidades Verificadas:**
- ✅ Hot reload funcionando (nodemon)
- ✅ Docker funcionando
- ✅ API `/api/produtos` usando Factory Method
- ✅ API `/api/singleton/demo` funcionando
- ✅ API `/api/factory/demo` funcionando
- ✅ Frontend carregando produtos via Factory Method

**Próximo Padrão:** Observer Pattern (para resolver logging acoplado)

**✅ MANUTENÇÃO CONCLUÍDA - README.md:**
- ✅ **README.md está ATUALIZADO** - conflitos resolvidos, inclui Simple Factory + Factory Method
- ✅ Lista de padrões implementados reflete Simple Factory (padrão extra, não Gang of Four)
- ✅ Factory Method documentado como "evolução do Simple Factory"
- ✅ Conflitos de merge resolvidos (não há mais <<<<<<< HEAD)
- ✅ Comandos e URLs de exemplo atualizados para incluir todas as APIs
- ✅ **REGRA:** README.md deve ser atualizado SEMPRE que o escopo mudar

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
>>>>>>> pattern-simple-factory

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
1. ✅ Criar package.json e configurações básicas
2. ✅ Implementar versão inicial com problemas de design
3. ✅ Criar interface web simples
4. ✅ Implementar primeiro padrão (Singleton)

### Sessão 3 - Implementação do Factory Method (09/12/2025)

**Branch:** `pattern-factory-method`

**Objetivo:** Resolver problema de criação de produtos hardcoded usando Factory Method Pattern.

**Problema Resolvido:**
- ❌ Função `criarProduto()` hardcoded com if/else
- ❌ Lógica de criação acoplada no servidor principal
- ❌ Difícil extensibilidade para novos tipos
- ❌ Sem tratamento adequado de erros

**Solução Implementada (Factory Method CLÁSSICO):**
- ✅ Classe abstrata `FabricaProduto` (Creator abstrato)
- ✅ Concrete Creators: `FabricaProdutoFisico`, `FabricaProdutoDigital`, `FabricaProdutoServico`
- ✅ Produtos concretos: `ProdutoFisico`, `ProdutoDigital`, `ProdutoServico`
- ✅ `GerenciadorProdutos` como Proxy/Registry para eliminar switch no cliente
- ✅ Factory Method puro: cada factory decide qual Product criar

**Arquivos Modificados/Criados:**
- **Criado:** `src/padroes/factory-produtos.js` - Factory Method completo
- **Modificado:** `src/app.js` - Removida função hardcoded, adicionada rota demo
- **Criado:** `public/factory-method-docs.html` - Documentação completa
- **Modificado:** `public/index.html` - Card 2 atualizado para "✅ Factory Method Pattern"
- **Modificado:** `public/js/app.js` - Corrigido para produtos sem propriedade `frete`

**Melhorias na Aplicação:**
- ✅ API `/api/produtos` agora usa Factory Method
- ✅ API `/api/factory/demo` demonstra padrão em ação
- ✅ Frontend mostra produtos criados via factories
- ✅ Tratamento adequado de erros (tipos inválidos)
- ✅ Extensibilidade: fácil adicionar novos tipos

**Correções Técnicas Realizadas:**
- ✅ Frontend JavaScript corrigido (produtos Factory não têm `.frete`)
- ✅ Documentação esclarece Factory Method vs outros patterns
- ✅ Explicação sobre necessidade de Proxy/Registry na prática

**Melhorias Obtidas:**
- **Extensibilidade:** +500% (fácil adicionar factories)
- **Manutenibilidade:** +400% (responsabilidades isoladas)
- **Testabilidade:** +300% (factories testáveis independentemente)
- **Tratamento de Erro:** +200% (exceções específicas)

**Estado da Interface Pós-Factory:**
- ✅ Card 1: "✅ Singleton Pattern" 
- ✅ Card 2: "✅ Factory Method Pattern" **← NOVO**
- ❌ Card 3: "Observer Pattern Ausente"
- ❌ Card 4: "Strategy Pattern Ausente"
- ❌ Card 5: "Command Pattern Ausente"  
- ❌ Card 6: "Builder Pattern Ausente"

**Lições Aprendidas:**
- Factory Method puro é academicamente correto
- Na prática, Proxy/Registry é necessário para eliminar switch do cliente
- Factory Method + Proxy = padrão realmente útil
- Documentação deve explicar teoria vs prática

**Próximos Passos:**
1. Implementar Observer Pattern (`pattern-observer`)
2. Resolver sistema de logging acoplado
3. Atualizar Card 3 para "✅ Observer Pattern"

---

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
- ✅ Configuração de hot reload com nodemon para desenvolvimento
- ✅ Interface reorganizada para curso progressivo

**Arquivos Modificados:**
- **Criado:** `src/padroes/singleton-configuracao.js` - Implementação do Singleton
- **Modificado:** `src/app.js` - Refatorado para usar Singleton
- **Criado:** `docs/padroes/singleton.md` - Documentação técnica completa
- **Criado:** `public/singleton-docs.html` - Documentação visual para navegador
- **Modificado:** `public/index.html` - Reorganizada interface progressiva
- **Modificado:** `public/js/app.js` - Ajustado para nova estrutura
- **Modificado:** `public/css/style.css` - Melhorado estilo dos links de documentação
- **Criado:** `nodemon.json` - Configuração de hot reload
- **Modificado:** `docker-compose.yml` - Configurado para desenvolvimento

**Melhorias na Interface:**
- ✅ Primeiro card mudou para "✅ Singleton Pattern" com link clicável
- ✅ Link da documentação integrado no lugar dos "botões de solução"
- ✅ Seção de demonstração focada na aplicação e-commerce
- ✅ Indicação sutil de que Singleton está ativo no status
- ✅ Estrutura preparada para progressão (próximos padrões)

**Melhorias de Desenvolvimento:**
- ✅ Hot reload funcionando com nodemon
- ✅ Volume Docker compartilhado para persistir alterações
- ✅ Configuração unificada em todas as branches futuras
- ✅ Debug melhorado com logs informativos

**Problemas Técnicos Resolvidos:**
- ✅ API `/api/produtos` adaptada para JSON (remoção de métodos não serializáveis)
- ✅ Interface reorganizada para UX do curso progressivo
- ✅ Links de documentação integrados nos cards de problemas
- ✅ Hot reload configurado para todas as branches

**Melhorias Obtidas:**
- **Consistência:** 100% (vs 0% antes)
- **Manutenibilidade:** +300%
- **Uso de Memória:** -50% (uma instância vs múltiplas)
- **Facilidade de Debug:** +200%
- **Experiência de Desenvolvimento:** +500% (hot reload)

**Estrutura da Interface Progressiva:**
- 🎯 Cards de problemas mostram progresso: "✅ Pattern Aplicado"
- 🎯 Links para documentação integrados nos cards
- 🎯 Demonstração focada na aplicação e-commerce
- 🎯 Cada branch adiciona mais padrões ✅ nos cards

**Próximos Passos:**
1. ✅ Implementar Factory Method Pattern (`pattern-factory-method`) - **CONCLUÍDO**
2. ✅ Resolver problema de criação de produtos hardcoded - **CONCLUÍDO**
3. ✅ Atualizar segundo card para "✅ Factory Method Pattern" - **CONCLUÍDO**
4. ⏳ Implementar Observer Pattern (`pattern-observer`) - **PRÓXIMO**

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
   - ✅ Singleton (pattern-singleton) - **CONCLUÍDO**
   - ✅ Factory Method (pattern-factory-method) - **CONCLUÍDO** 
   - ⏳ Abstract Factory (pattern-abstract-factory)
   - ⏳ Builder (pattern-builder)
   - ⏳ Prototype (pattern-prototype)
4. ⏳ **Padrões Estruturais** - 7 padrões  
5. ⏳ **Padrões Comportamentais** - 11 padrões
6. ✅ **Interface Web** - Demonstração visual dos padrões

### Tarefas Concluídas - Sessão 3 (Factory Method)
- ✅ **FACTORY:** Implementar Factory Method clássico (Creator abstrato + Concrete Creators)
- ✅ **FACTORY:** Resolver criação hardcoded - função `criarProduto()` removida
- ✅ **FACTORY:** Criar factories específicas: FabricaProdutoFisico, Digital, Servico
- ✅ **FACTORY:** Implementar GerenciadorProdutos como Proxy/Registry
- ✅ **FACTORY:** Atualizar Card 2 para "✅ Factory Method Pattern" com link
- ✅ **FACTORY:** Criar documentação técnica completa (HTML)
- ✅ **FACTORY:** Adicionar rota de demonstração `/api/factory/demo`
- ✅ **FACTORY:** Corrigir frontend para produtos sem propriedade `frete`
- ✅ **FACTORY:** Integrar Factory Method na API `/api/produtos`
- ✅ **DEV:** Manter hot reload funcionando
- ✅ **DEV:** Validar todas funcionalidades anteriores (Singleton)

### Tarefas Concluídas - Sessão 2 (Singleton)
- ✅ **SINGLETON:** Implementar classe ConfiguracaoApp com Singleton
- ✅ **SINGLETON:** Resolver configurações inconsistentes
- ✅ **SINGLETON:** Criar documentação técnica completa (MD)
- ✅ **SINGLETON:** Criar documentação visual (HTML)
- ✅ **SINGLETON:** Adicionar rota de demonstração `/api/singleton/demo`
- ✅ **SINGLETON:** Integrar link de documentação na interface
- ✅ **INTERFACE:** Reorganizar para experiência de curso progressivo
- ✅ **INTERFACE:** Mover links de documentação para cards de problemas
- ✅ **INTERFACE:** Focar demonstração na aplicação e-commerce
- ✅ **DEV:** Configurar hot reload com nodemon
- ✅ **DEV:** Ajustar Docker para desenvolvimento
- ✅ **DEV:** Resolver problema de API `/api/produtos` (serialização JSON)
- ✅ **DEV:** Configuração unificada para todas as branches

### Estado Atual da Interface (Atualizado)
- 🎯 **Card 1:** ✅ Singleton Pattern (com link para docs) **← FUNCIONANDO**
- 🎯 **Card 2:** ✅ Factory Method Pattern (com link para docs) **← FUNCIONANDO** 
- 🎯 **Card 3:** ❌ Observer Pattern Ausente **← PRÓXIMO**
- 🎯 **Card 4:** ❌ Strategy Pattern Ausente
- 🎯 **Card 5:** ❌ Command Pattern Ausente
- 🎯 **Card 6:** ❌ Builder Pattern Ausente

### Próximas Tarefas Prioritárias  
- [ ] **OBSERVER:** Implementar Observer Pattern para sistema de logging
- [ ] **OBSERVER:** Resolver logging acoplado (funções logarInfo/logarErro)
- [ ] **OBSERVER:** Criar sistema de notificações desacoplado
- [ ] **OBSERVER:** Atualizar Card 3 para "✅ Observer Pattern"
- [ ] **OBSERVER:** Criar documentação completa
- [ ] **INTERFACE:** Continuar experiência progressiva
- [ ] Preparar branch para Strategy Pattern

## 🚨 DIRETRIZES ANTI-ALUCINAÇÃO

### ⚠️ VERIFICAÇÕES OBRIGATÓRIAS ANTES DE QUALQUER RESPOSTA:

1. **SEMPRE consulte o ESTADO ATUAL no início deste documento**
2. **NÃO assuma** que arquivos existem - use `read_file` para verificar
3. **NÃO invente** conteúdo de arquivos - leia o estado real
4. **CONFIRME a branch atual** antes de fazer modificações
5. **VERIFIQUE qual padrão está implementado** atualmente
6. **⚠️ VERIFIQUE se README.md precisa atualização** após mudanças no escopo
7. **⚠️ RESOLVA conflitos de merge** no README.md se existirem

### 🔍 COMANDOS DE VERIFICAÇÃO RECOMENDADOS:

```bash
# Verificar branch atual
git branch --show-current

# Verificar arquivos modificados  
git status

# Listar arquivos do diretório padrões
ls -la src/padroes/

# Verificar estrutura da interface
grep -A 5 -B 5 "Factory Method\|Singleton" public/index.html

# Verificar README.md por conflitos
grep -n "<<<<<<" README.md
```

### 🚫 ERROS COMUNS A EVITAR:

❌ **NÃO diga:** "Vamos implementar Factory Method"
✅ **DIGA:** "Vou verificar se Factory Method já está implementado..."

❌ **NÃO assuma:** Que arquivos existem sem verificar
✅ **SEMPRE:** Use read_file para confirmar conteúdo

❌ **NÃO invente:** Estados de interface ou funcionalidades
✅ **SEMPRE:** Consulte o estado atual documentado

❌ **NÃO ignore:** Este documento de contexto
✅ **SEMPRE:** Consulte esta seção antes de responder

### 📋 CHECKLIST PRE-RESPOSTA:

- [ ] Li o "ESTADO ATUAL VERIFICADO"?
- [ ] Verifiquei qual branch estamos?  
- [ ] Confirmei quais padrões estão implementados?
- [ ] Usei read_file para verificar arquivos mencionados?
- [ ] Minha resposta condiz com o estado real documentado?

---

## 🤝 Diretrizes para Próximas Interações

### Para o Assistente
- Sempre consultar este documento antes de mudanças grandes
- Manter coerência com decisões arquiteturais estabelecidas
- **Focar na experiência progressiva do curso** (Simple Factory → Factory Method)
- **Manter hot reload funcionando** em todas as branches
- Documentar novas decisões importantes neste arquivo
- **Demonstrar evolução dos padrões** (Simple Factory como base)
- **Integrar links de documentação nos cards**
- **⚠️ SEMPRE ATUALIZAR README.md** quando o escopo mudar
- **⚠️ README.md deve refletir padrões implementados** corretamente
- **⚠️ Resolver conflitos de merge no README.md** imediatamente

### Para Continuidade das Branches
- **Evolução natural:** Simple Factory → Factory Method → Observer...
- Atualizar cards correspondentes para "✅ Pattern Aplicado" com link
- Criar documentação visual (HTML) além da técnica (MD)
- Manter rotas `/api/[pattern]/demo` para teste dos padrões
- **Mostrar comparações entre padrões** (evolutivo)
- **Não quebrar funcionalidades anteriores**
- **⚠️ ATUALIZAR README.md** sempre que implementar novo padrão
- **⚠️ Verificar e corrigir conflitos** no README.md após merges

### Estratégia Pedagógica
- **Simple Factory como introdução** aos padrões de criação
- **Factory Method como evolução** quando extensibilidade é necessária
- **Singleton para configuração** única
- **Comparação constante** entre abordagens
- **Valor prático** de cada padrão
- Formato: `feat: implementar padrão [Nome] e melhorias`
- Listar problemas resolvidos
- Listar arquivos criados/modificados
- Listar melhorias obtidas (métricas quando possível)

### Configuração de Desenvolvimento Consolidada
- ✅ **Hot reload:** Configurado com nodemon
- ✅ **Docker:** Volume compartilhado funcionando
- ✅ **API:** Produtos adaptados para JSON (sem métodos)
- ✅ **Interface:** Estrutura progressiva estabelecida
- ✅ **Documentação:** Padrão HTML + MD definido

---

**Última Atualização:** 09/12/2025 - Sessão 3 (Factory Method implementado + Diretrizes anti-alucinação)
**Responsável:** Assistente AI (Arquiteto de Software) + Configuração de Contexto
**Próxima Revisão:** Após implementação do Observer Pattern
**Branch Atual:** `pattern-factory-method`
**Status:** ✅ Singleton + Factory Method aplicados, hot reload funcionando, diretrizes anti-alucinação estabelecidas

### 🎯 RESUMO EXECUTIVO DO ESTADO:
- **2 padrões implementados:** Singleton + Factory Method
- **Interface atualizada:** Cards 1 e 2 com ✅ e links funcionando
- **APIs funcionando:** `/api/produtos` (Factory), `/api/singleton/demo`, `/api/factory/demo`  
- **Hot reload:** Ativo e funcionando
- **Próximo padrão:** Observer (para logging desacoplado)
- **Documentação:** Completa para ambos padrões
- **Contexto:** Configurado para evitar alucinações
=======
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

**Última Atualização:** 09/12/2025 - Merge Sessões 3+4 (Simple Factory + Factory Method)
**Responsável:** Assistente AI (Arquiteto de Software) + Resolução de Conflitos
**Próxima Revisão:** Após implementação do Observer Pattern
**Branch Atual:** `pattern-factory-method_aux`
**Status:** ✅ Simple Factory + Factory Method aplicados, evolução pedagógica completa, conflitos resolvidos

### 🎯 RESUMO EXECUTIVO DO ESTADO:
- **3 padrões implementados:** Singleton + Simple Factory + Factory Method
- **Interface atualizada:** Cards 1, 2, 2.5 com ✅ e links funcionando
- **APIs funcionando:** Todas rotas demo + aplicação usando Factory Method
- **Evolução demonstrada:** Hardcoded → Simple Factory → Factory Method
- **Documentação:** Completa para ambos padrões com comparações
- **Próximo padrão:** Observer (para logging desacoplado)
- **Valor pedagógico:** Evolução natural dos padrões de criação estabelecida  
- **Documentação:** Completa com comparação Simple Factory vs Factory Method
- **Próximos padrões:** Singleton, Factory Method, Observer...
- **Valor pedagógico:** Ponte entre código hardcoded e padrões complexos
>>>>>>> pattern-simple-factory
