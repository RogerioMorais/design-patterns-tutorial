/**
 * Padrão Singleton - Configuração da Aplicação
 * 
 * O padrão Singleton garante que uma classe tenha apenas uma instância
 * e fornece um ponto global de acesso a essa instância.
 * 
 * Problema Resolvido:
 * - Múltiplas configurações inconsistentes (configuracaoApp e configuracaoApp2)
 * - Configurações conflitantes em diferentes partes da aplicação
 * - Dificuldade de manutenção de estado global
 */

class ConfiguracaoApp {
    constructor() {
        // Verificar se já existe uma instância
        if (ConfiguracaoApp.instancia) {
            return ConfiguracaoApp.instancia;
        }

        // Inicializar configurações
        this.configuracoes = {
            porta: process.env.PORT || 3000,
            ambiente: process.env.NODE_ENV || 'development',
            versao: '1.0.0',
            logLevel: process.env.LOG_LEVEL || 'info',
            
            // Configurações específicas por ambiente
            baseDados: {
                development: {
                    host: 'localhost',
                    porta: 5432,
                    nome: 'design_patterns_dev'
                },
                production: {
                    host: process.env.DB_HOST || 'localhost',
                    porta: process.env.DB_PORT || 5432,
                    nome: process.env.DB_NAME || 'design_patterns_prod'
                }
            },

            // Configurações de segurança
            seguranca: {
                jwtSecret: process.env.JWT_SECRET || 'chave-desenvolvimento-nao-usar-em-producao',
                saltRounds: 10,
                sessionTimeout: 24 * 60 * 60 * 1000 // 24 horas em millisegundos
            },

            // Configurações de rate limiting
            rateLimiting: {
                windowMs: 15 * 60 * 1000, // 15 minutos
                max: 100 // limite de 100 requests por IP por janela de tempo
            }
        };

        // Marcar como inicializada
        this.inicializada = new Date();
        
        // Armazenar a instância
        ConfiguracaoApp.instancia = this;

        // Congelar o objeto para evitar modificações acidentais
        Object.freeze(this);
    }

    /**
     * Obter uma configuração específica
     * @param {string} chave - Chave da configuração (ex: 'porta', 'ambiente')
     * @returns {any} Valor da configuração
     */
    obter(chave) {
        return this.configuracoes[chave];
    }

    /**
     * Obter configuração do banco de dados para o ambiente atual
     * @returns {object} Configuração do banco de dados
     */
    obterConfiguracaoBD() {
        return this.configuracoes.baseDados[this.configuracoes.ambiente];
    }

    /**
     * Verificar se está em ambiente de desenvolvimento
     * @returns {boolean}
     */
    ehDesenvolvimento() {
        return this.configuracoes.ambiente === 'development';
    }

    /**
     * Verificar se está em ambiente de produção
     * @returns {boolean}
     */
    ehProducao() {
        return this.configuracoes.ambiente === 'production';
    }

    /**
     * Obter informações de debug da configuração
     * @returns {object} Informações de debug
     */
    obterInfoDebug() {
        return {
            instanciaId: this.constructor.name,
            inicializadaEm: this.inicializada,
            ambiente: this.configuracoes.ambiente,
            versao: this.configuracoes.versao,
            configuracoes: Object.keys(this.configuracoes)
        };
    }

    /**
     * Método estático para obter a instância (padrão mais comum)
     * @returns {ConfiguracaoApp} Instância única da configuração
     */
    static obterInstancia() {
        if (!ConfiguracaoApp.instancia) {
            ConfiguracaoApp.instancia = new ConfiguracaoApp();
        }
        return ConfiguracaoApp.instancia;
    }

    /**
     * Método para resetar a instância (útil para testes)
     * ATENÇÃO: Use apenas em testes!
     */
    static resetarInstancia() {
        if (process.env.NODE_ENV === 'test') {
            ConfiguracaoApp.instancia = null;
        } else {
            throw new Error('resetarInstancia() só pode ser usado em ambiente de teste');
        }
    }
}

// Inicializar instância única ao carregar o módulo
const configuracao = ConfiguracaoApp.obterInstancia();

module.exports = configuracao;