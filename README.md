# Projeto Didático - Padrões de Projeto (Design Patterns)

Um projeto prático para aprender os 23 padrões de projeto descritos no livro "Design Patterns: Elements of Reusable Object-Oriented Software" de Erich Gamma, Richard Helm, Ralph Johnson e John Vlissides (Gang of Four).

## 🎯 Objetivo

Este projeto demonstra como os padrões de projeto podem resolver problemas comuns de design de software através de uma aplicação web JavaScript/Node.js. Começamos com um código problemático e gradualmente aplicamos cada padrão, mostrando as melhorias obtidas.

## 🏗️ Estrutura do Projeto

### Branches do Projeto
- **`main`** - Versão inicial com problemas de design
- **`pattern-singleton`** - Aplica o padrão Singleton
- **`pattern-factory`** - Adiciona Factory Method
- **`pattern-abstract-factory`** - Adiciona Abstract Factory
- ... (uma branch para cada padrão)
- **`all-patterns`** - Versão final com todos os padrões aplicados

## 📋 Padrões de Projeto Implementados

### 🏗️ Padrões Criacionais (Creational Patterns)
1. **Singleton** - Garante uma única instância de uma classe
2. **Factory Method** - Cria objetos sem especificar suas classes exatas
3. **Abstract Factory** - Cria famílias de objetos relacionados
4. **Builder** - Constrói objetos complexos passo a passo
5. **Prototype** - Cria objetos clonando instâncias existentes

### 🔗 Padrões Estruturais (Structural Patterns)
6. **Adapter** - Permite que classes incompatíveis trabalhem juntas
7. **Bridge** - Separa abstração de implementação
8. **Composite** - Trata objetos individuais e composições uniformemente
9. **Decorator** - Adiciona comportamentos a objetos dinamicamente
10. **Facade** - Fornece interface simplificada para subsistemas complexos
11. **Flyweight** - Minimiza uso de memória compartilhando dados
12. **Proxy** - Fornece substituto/placeholder para outro objeto

### 🎭 Padrões Comportamentais (Behavioral Patterns)
13. **Chain of Responsibility** - Passa requisições através de uma cadeia de handlers
14. **Command** - Encapsula requisições como objetos
15. **Interpreter** - Define gramática e interpretador para uma linguagem
16. **Iterator** - Acessa elementos de uma coleção sequencialmente
17. **Mediator** - Define como objetos interagem entre si
18. **Memento** - Captura e restaura estado interno de objetos
19. **Observer** - Define dependências um-para-muitos entre objetos
20. **State** - Permite objeto alterar comportamento quando estado interno muda
21. **Strategy** - Define família de algoritmos intercambiáveis
22. **Template Method** - Define esqueleto de algoritmo em superclasse
23. **Visitor** - Define novas operações sem alterar classes dos elementos

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Docker
- Git

### Executando com Docker (Recomendado)

1. **Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd desingPatterns
```

2. **Execute o container (com hot reload):**
```bash
<<<<<<< HEAD
docker-compose up --build
=======
npm run docker:up
>>>>>>> pattern-simple-factory
```
O projeto irá:
- 🚀 Iniciar na porta 3000
- 🔄 Reiniciar automaticamente quando você editar o código
- 💾 Persistir suas alterações entre sessões

3. **Acesse a aplicação:**
- Aplicação: `http://localhost:3000`
<<<<<<< HEAD
- API Singleton Demo: `http://localhost:3000/api/singleton/demo`

4. **Para parar:**
```bash
docker-compose down
=======

4. **Para parar:**
```bash
npm run docker:down
>>>>>>> pattern-simple-factory
```

### Desenvolvimento Local

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute em modo desenvolvimento (com hot reload):**
```bash
npm run dev
```

3. **Ou execute em modo produção:**
```bash
npm start
```

## 🔧 Comandos Úteis

```bash
<<<<<<< HEAD
# Docker
npm run docker:up     # Iniciar com Docker (recomendado)
npm run docker:down   # Parar container

# Desenvolvimento
npm run dev           # Desenvolvimento local com nodemon
=======
# Docker (recomendado para curso)
npm run docker:up     # Iniciar com hot reload
npm run docker:down   # Parar container

# Desenvolvimento local
npm run dev           # Desenvolvimento com nodemon
>>>>>>> pattern-simple-factory
npm start            # Produção local

# Qualidade
npm test             # Executar testes
<<<<<<< HEAD
npm run lint         # Verificar qualidade do código
=======
npm run lint         # Verificar código
>>>>>>> pattern-simple-factory
```

## 📚 Como Estudar

1. **Comece pela branch main:** Analise os problemas de design no código inicial
2. **Vá para cada branch de padrão:** Veja como cada padrão resolve problemas específicos
3. **Compare as versões:** Use `git diff` para ver exatamente o que mudou
4. **Experimente:** Modifique o código para entender melhor cada padrão

### Comandos Git Úteis
```bash
# Ver todas as branches
git branch -a

# Trocar para uma branch específica
git checkout pattern-singleton

# Ver diferenças entre branches
git diff main pattern-singleton

# Ver diferenças entre arquivos específicos
git diff main:src/app.js pattern-singleton:src/app.js
```

## 🔧 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web minimalista
- **HTML5/CSS3** - Interface do usuário
- **JavaScript ES6+** - Linguagem principal
- **Docker** - Containerização

## 📁 Estrutura de Arquivos

```
desingPatterns/
├── src/
│   ├── padroes/          # Implementações dos padrões
│   ├── problemas/        # Código com problemas de design
│   ├── app.js           # Servidor principal
│   └── routes/          # Rotas da aplicação
├── public/
│   ├── index.html       # Interface principal
│   ├── css/            # Estilos
│   └── js/             # Scripts do cliente
├── docs/
│   ├── contexto.md     # Documento de contexto do projeto
│   └── padroes/        # Documentação detalhada de cada padrão
├── package.json
├── Dockerfile
└── README.md
```

## 🤝 Contribuindo

Este é um projeto educacional. Contribuições são bem-vindas para:
- Melhorar exemplos existentes
- Adicionar novos casos de uso
- Corrigir bugs
- Melhorar documentação

## 📖 Recursos Adicionais

- [Design Patterns: Elements of Reusable Object-Oriented Software](https://www.amazon.com.br/Design-Patterns-Elements-Reusable-Object-Oriented/dp/0201633612)
- [Refactoring Guru - Design Patterns](https://refactoring.guru/design-patterns)
- [Source Making - Design Patterns](https://sourcemaking.com/design_patterns)

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.