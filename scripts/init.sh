#!/bin/bash

# Script de inicialização do projeto Design Patterns Tutorial
# Este script prepara o ambiente e executa verificações básicas

echo "🚀 Iniciando Design Patterns Tutorial..."
echo "========================================="

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale o Node.js 18 ou superior."
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js encontrado: $NODE_VERSION"

# Verificar se o npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Por favor, instale o npm."
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm encontrado: $NPM_VERSION"

# Instalar dependências se não existirem
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
    if [ $? -eq 0 ]; then
        echo "✅ Dependências instaladas com sucesso!"
    else
        echo "❌ Erro ao instalar dependências."
        exit 1
    fi
else
    echo "✅ Dependências já instaladas."
fi

# Verificar se as portas estão disponíveis
echo "🔍 Verificando disponibilidade da porta 3000..."
if lsof -i:3000 &> /dev/null; then
    echo "⚠️  Porta 3000 já está em uso. O servidor pode não iniciar."
else
    echo "✅ Porta 3000 disponível."
fi

# Exibir informações do projeto
echo ""
echo "📋 Informações do Projeto:"
echo "=========================="
echo "Nome: Design Patterns Tutorial"
echo "Versão: 1.0.0"
echo "Porta: 3000"
echo "URL Local: http://localhost:3000"
echo ""

echo "🎯 Comandos Disponíveis:"
echo "========================"
echo "npm start        - Iniciar servidor (produção)"
echo "npm run dev      - Iniciar servidor (desenvolvimento)"
echo "npm test         - Executar testes"
echo "npm run docker:build - Construir imagem Docker"
echo "npm run docker:run   - Executar com Docker Compose"
echo ""

echo "🌿 Branches do Projeto:"
echo "======================"
echo "main                 - Versão inicial (problemas de design)"
echo "pattern-singleton    - Aplicação do padrão Singleton"
echo "pattern-factory      - Aplicação do padrão Factory Method"
echo "pattern-observer     - Aplicação do padrão Observer"
echo "pattern-strategy     - Aplicação do padrão Strategy"
echo "pattern-command      - Aplicação do padrão Command"
echo "pattern-builder      - Aplicação do padrão Builder"
echo "all-patterns         - Todos os padrões aplicados"
echo ""

echo "🚀 Para iniciar o projeto:"
echo "=========================="
echo "1. Execute: npm start"
echo "2. Abra: http://localhost:3000"
echo "3. Explore os problemas de design"
echo "4. Mude para outras branches para ver as melhorias"
echo ""

echo "✅ Projeto pronto para uso!"