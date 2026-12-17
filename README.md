# CadastroKIDS
Projeto: Sistema de Gestão e Segurança Kids (Espaço Kids Eventos)
1. Visão Geral do Projeto
O Espaço Kids Eventos é um sistema projetado para otimizar a recepção, o controle de acesso e a segurança de crianças em áreas recreativas de eventos.

 Problema Resolvido
Em eventos de grande porte, as filas de entrada nos espaços infantis costumam ser longas devido à complexidade da checagem de documentos e termos de responsabilidade. O processo manual/desintegrado causa gargalos, aumenta a insatisfação e compromete o tempo de resposta em situações de emergência.

 Solução Proposta
Uma plataforma centralizada que:

Unifica Responsáveis e Dependente(s): Responsáveis com mais de uma criança realizam o cadastro de seus dados uma única vez (Relacionamento 1:N).

Digitalização de Termos: Assinatura do termo de compromisso digital/física vinculada ao cadastro do responsável, dispensando preenchimentos repetitivos.

Acesso Rápido a Informações Médicas: Pronto atendimento a alergias e restrições médicas diretamente na tela de busca.

Controle de Presença e Trilha de Auditoria: Registro de Check-in/Check-out em tempo real com rastreabilidade de quem entregou e quem retirou a criança.

2. Estrutura do Banco de Dados e Regras de Negócio
Entidades Principais
responsaveis (Lado 1): Armazena dados únicos dos adultos responsáveis.

criancas (Lado N): Cadastra os dependentes vinculados a um responsável principal, contendo alertas médicos/alérgicos em destaque.

termos_adesao: Registra o aceite do termo de responsabilidade e o tipo de assinatura (digital ou física).

eventos: Cadastra a edição ou espaço Kids ativo.

presenca_espaco_kids: Tabela associativa que controla a frequência (entrada/saída) e registra o responsável autorizante da retirada.

3. Modelo Entidade-Relacionamento (MER)
3.1. Representação Textual (DER Conceptual)
RESPONSÁVEL (1,N) ------ (1,1) CRIANÇA

Um responsável pode ter uma ou várias crianças cadastradas.

Cada criança está vinculada obrigatoriamente a um responsável principal.

RESPONSÁVEL (1,N) ------ (1,1) TERMO_ADESAO

Um responsável pode possuir um ou mais termos de adesão aceitos ao longo do tempo.

EVENTO (1,N) ------ (1,1) PRESENCA_ESPACO_KIDS

Um evento possui vários registros de presença.

CRIANÇA (1,N) ------ (1,1) PRESENCA_ESPACO_KIDS

Uma criança pode ter múltiplos registros de entrada/saída em eventos.

RESPONSÁVEL (Entrada/Saída) (1,N) ------ (1,1) PRESENCA_ESPACO_KIDS

O responsável registra o check-in e autoriza/executa o check-out da criança.

3.2. Gráfico do Diagrama Entidade-Relacionamento (Diagrama ER)

erDiagram
    estados {
        CHAR(2) uf PK
        VARCHAR(50) nome_estado
    }

    cidades {
        INT id_cidade PK
        VARCHAR(100) nome_cidade
        CHAR(2) uf FK
    }

    ceps {
        VARCHAR(10) cep PK
        VARCHAR(150) logradouro
        VARCHAR(50) bairro
        INT id_cidade FK
    }

    responsaveis {
        INT id_responsavel PK
        VARCHAR(100) nome
        VARCHAR(14) cpf UK
        VARCHAR(10) cep FK
        VARCHAR(20) numero
        VARCHAR(50) complemento
        TIMESTAMP criado_em
    }

    responsaveis_emails {
        INT id_email PK
        INT id_responsavel FK
        VARCHAR(100) email
    }

    responsaveis_telefones {
        INT id_telefone PK
        INT id_responsavel FK
        VARCHAR(20) telefone
        ENUM tipo
    }

    termos_adesao {
        INT id_termo PK
        INT id_responsavel FK
        ENUM tipo_assinatura
        VARCHAR(255) hash_assinatura_digital
        BOOLEAN termo_aceito
        TIMESTAMP data_assinatura
        VARCHAR(45) ip_assinatura
    }

    criancas_responsaveis {
        INT id_crianca PK, FK
        INT id_responsavel PK, FK
        VARCHAR(30) parentesco
        BOOLEAN is_principal
    }

    criancas {
        INT id_crianca PK
        VARCHAR(100) nome
        DATE data_nascimento
        VARCHAR(5) tipo_sanguineo
        TEXT observacoes_medicas
        VARCHAR(50) shalom
        BOOLEAN ativo
        TIMESTAMP criado_em
    }

    criancas_alergias {
        INT id_crianca PK, FK
        INT id_alergia PK, FK
        VARCHAR(150) observacao
    }

    alergias {
        INT id_alergia PK
        VARCHAR(100) descricao UK
    }

    criancas_necessidades {
        INT id_crianca PK, FK
        INT id_necessidade PK, FK
        VARCHAR(150) observacao
    }

    necessidades_especiais {
        INT id_necessidade PK
        VARCHAR(100) descricao UK
    }

    presenca_espaco_kids {
        INT id_presenca PK
        INT id_evento FK
        INT id_crianca FK
        INT id_responsavel_entrada FK
        INT id_responsavel_saida FK
        DATETIME data_hora_entrada
        DATETIME data_hora_saida
        ENUM status
        VARCHAR(50) pulseira_identificacao
        TEXT observacoes_turno
    }

    eventos {
        INT id_evento PK
        VARCHAR(100) nome_evento
        VARCHAR(150) local
        DATETIME data_inicio
        DATETIME data_fim
        ENUM status_evento
        INT capacidade_maxima
    }

    %% Relacionamentos (conforme o SVG)
    estados ||--o{ cidades : "Possui (1,1 : 0,n)"
    cidades ||--o{ ceps : "Possui (1,1 : 0,n)"
    ceps ||--o{ responsaveis : "Localiza (1,1 : 0,n)"

    responsaveis ||--o{ responsaveis_emails : "Possui (1,1 : 0,n)"
    responsaveis ||--o{ responsaveis_telefones : "Possui (1,1 : 0,n)"
    responsaveis ||--o{ termos_adesao : "Assina (1,1 : 0,n)"

    responsaveis ||--|{ criancas_responsaveis : "Vincula (1,1 : 1,n)"
    criancas ||--|{ criancas_responsaveis : "Pertence (1,1 : 1,n)"

    criancas ||--o{ criancas_alergias : "Possui (1,1 : 0,n)"
    alergias ||--|{ criancas_alergias : "Classifica (1,1 : 1,n)"

    criancas ||--o{ criancas_necessidades : "Possui (1,1 : 0,n)"
    necessidades_especiais ||--|{ criancas_necessidades : "Classifica (1,1 : 1,n)"

    responsaveis ||--o{ presenca_espaco_kids : "Registra Entrada (1,1 : 0,n)"
    responsaveis o|--o{ presenca_espaco_kids : "Registra Saída (0,1 : 0,n)"
    criancas ||--o{ presenca_espaco_kids : "Frequenta (1,1 : 0,n)"
    eventos ||--o{ presenca_espaco_kids : "Acontece (1,1 : 0,n)"
