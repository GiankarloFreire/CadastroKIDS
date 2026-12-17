# CadastroKIDS
1. Visão Geral do Projeto:
O Espaço Kids é um sistema projetado para otimizar a recepção, o controle de acesso e a segurança de crianças em áreas recreativas de eventos, utilizando um banco de dados relacional normalizado (kidsDB) para garantir integridade e agilidade operacional.
Minimundo(Situção Problema identificada):
Em eventos de grande porte, as filas de entrada nos espaços infantis costumam ser longas devido à complexidade da checagem de documentos, vínculos familiares e termos de responsabilidade. O processo manual ou desintegrado causa gargalos, redundância de dados, risco de inconsistência cadastral e compromete o tempo de resposta em situações de emergência.
Solução Proposta
Uma plataforma centralizada que:
Unifica Responsáveis e Dependentes (Relacionamento N:N): Um responsável pode estar vinculado a várias crianças, e uma criança pode possuir múltiplos responsáveis autorizados (ex.: mãe, pai, tia), com indicação clara de quem é o responsável principal.
Digitalização de Termos com Rastreabilidade: Registro do aceite do termo de compromisso (digital ou físico), com hash de assinatura, data/hora e IP de origem vinculados ao cadastro do responsável.
Acesso Rápido a Informações Médicas Estruturadas: Alergias e necessidades especiais catalogadas de forma padronizada, permitindo alertas imediatos e precisos na tela de emergência.
Controle de Presença, Capacidade e Trilha de Auditoria: Registro de check-in/check-out em tempo real com rastreabilidade de quem entregou e quem retirou a criança, status do evento, capacidade máxima e histórico de atualizações cadastrais.
3. Estrutura do Banco de Dados e Mudanças Relacionais
Em relação ao modelo inicial, a arquitetura foi evoluída para 15 tabelas para eliminar redundâncias e suportar cenários reais de produção:
Entidades Principais

Endereçamento (estados, cidades, ceps): Decomposição hierárquica do endereço para evitar repetição de nomes de cidades, estados, bairros e logradouros.

responsaveis: Armazena os dados únicos dos adultos responsáveis (cpf com restrição UNIQUE), vinculando-se ao endereço via cep.

Contatos Multivalorados (responsaveis_emails, responsaveis_telefones): Permitem que cada responsável cadastre múltiplos e-mails e telefones categorizados (CELULAR, RESIDENCIAL, COMERCIAL, WHATSAPP).

termos_adesao: Registra o aceite do termo de responsabilidade, tipo de assinatura (DIGITAL ou FISICA), hash digital e ip_assinatura.

criancas: Cadastra os dependentes com dados vitais (tipo_sanguineo, observacoes_medicas), além das colunas evolutivas ativo (para inativação lógica sem perda de histórico) e data_ultima_atualizacao (auditoria automática). Também foi incluso, a pedido do cliente, o campo para informar se a criança é ou não pertencente ao Shalom, pois assim torna-se mais fácil a localização do responsável nos eventos da Comunidade Shalom.

criancas_responsaveis (Mudança de 1:N para N:N): Substitui a antiga chave estrangeira direta em criancas, permitindo múltiplos responsáveis por criança e armazenando atributos próprios do vínculo (parentesco e is_principal).

Catálogos de Saúde (alergias, necessidades_especiais) e Tabelas Associativas (criancas_alergias, criancas_necessidades): Substituem campos de texto livre por relacionamentos N:N padronizados, permitindo buscas exatas em emergências.

eventos: Gerencia as edições do espaço Kids. Evoluída na Etapa 1 com status_evento (PLANEJADO, EM_ANDAMENTO, ENCERRADO, CANCELADO), capacidade_maxima (com CHECK > 0) e ampliação de local para VARCHAR(150).

presenca_espaco_kids: Tabela associativa que controla a frequência (check-in/check-out), pulseira de identificação, status (PRESENTE, AUSENTE), observações de turno e os responsáveis pela entrada e saída.

4. Aplicação das Formas Normais (1FN, 2FN e 3FN) no Código

Primeira Forma Normal (1FN) — Atomicidade e Fim de Grupos Repetitivos
A 1FN determina que cada coluna deve conter apenas um valor atômico (indivisível) e não devem existir atributos multivalorados ou listas separadas por vírgula.
Onde é aplicada no script-ddl.sql:
E-mails e Telefones: Em vez de uma coluna telefones ou emails com vários valores em responsaveis, foram criadas as tabelas filhas responsaveis_emails e responsaveis_telefones com chave estrangeira id_responsavel.
Alergias e Necessidades Especiais: Em vez de listar "Amendoim, Lactose" em um único campo de criancas, foram criadas as tabelas de catálogo alergias e necessidades_especiais junto às tabelas associativas criancas_alergias e criancas_necessidades.

Segunda Forma Normal (2FN) — Eliminação de Dependências Parciais
A 2FN exige que todos os atributos não-chave dependam da totalidade da chave primária (especialmente relevante em tabelas com chave primária composta).
Onde é aplicada no script-ddl.sql:
criancas_responsaveis (PRIMARY KEY (id_crianca, id_responsavel)): Os atributos parentesco e is_principal dependem do par completo (da relação específica entre aquela criança e aquele responsável — ex.: Ana é Mãe de Lucas e Tia de Pedro), e não apenas de id_crianca ou apenas de id_responsavel.
criancas_alergias (PRIMARY KEY (id_crianca, id_alergia)) e criancas_necessidades (PRIMARY KEY (id_crianca, id_necessidade)): O atributo observacao depende exclusivamente da combinação daquela criança com aquela condição específica, enquanto a descrição geral da alergia ou necessidade fica isolada em suas tabelas de catálogo.

Terceira Forma Normal (3FN) — Eliminação de Dependências Transitivas
A 3FN determina que nenhum atributo não-chave deve depender de outro atributo não-chave (todo atributo deve depender direta e exclusivamente da chave primária).
Onde é aplicada no script-ddl.sql:
Hierarquia de Endereço (responsaveis → ceps → cidades → estados): Se logradouro, bairro, nome_cidade e nome_estado estivessem dentro de responsaveis, eles dependeriam transitivamente de cep (e não de id_responsavel). Ao separar em três tabelas (ceps guarda logradouro, bairro e id_cidade; cidades guarda nome_cidade e uf; estados guarda nome_estado), cada atributo depende diretamente da sua respectiva PK.
Isolamento de parentesco: Movido para criancas_responsaveis porque o parentesco não é uma característica fixa do responsável nem da criança isoladamente, evitando dependências transitivas.

5. Modelo Entidade-Relacionamento (MER)
5.1. Representação Textual (DER Conceitual)
ESTADO (1,1) ------ (0,n) CIDADE
Um estado possui várias cidades; cada cidade pertence a um único estado.
CIDADE (1,1) ------ (0,n) CEP
Uma cidade possui vários CEPs; cada CEP pertence a uma única cidade.
CEP (0,n) ------ (1,1) RESPONSÁVEL
Um CEP localiza vários responsáveis; cada responsável possui um CEP de endereço (opcional).
RESPONSÁVEL (1,1) ------ (0,n) RESPONSAVEL_EMAIL / RESPONSAVEL_TELEFONE
Um responsável pode ter vários e-mails e vários telefones cadastrados.
RESPONSÁVEL (1,1) ------ (0,n) TERMO_ADESAO
Um responsável pode possuir um ou mais termos de adesão aceitos ao longo do tempo.
RESPONSÁVEL (1,1) ------ (1,n) CRIANCAS_RESPONSAVEIS (1,n) ------ (1,1) CRIANÇA
Relacionamento N:N resolvido pela tabela associativa criancas_responsaveis: um responsável pode ter várias crianças e uma criança pode ter vários responsáveis autorizados.
CRIANÇA (1,1) ------ (0,n) CRIANCAS_ALERGIAS (1,n) ------ (1,1) ALERGIA
Uma criança pode apresentar nenhuma ou várias alergias catalogadas.
CRIANÇA (1,1) ------ (0,n) CRIANCAS_NECESSIDADES (1,n) ------ (1,1) NECESSIDADE_ESPECIAL
Uma criança pode apresentar nenhuma ou várias necessidades especiais catalogadas.
EVENTO (1,1) ------ (0,n) PRESENCA_ESPACO_KIDS
Um evento registra nenhuma ou várias presenças (check-ins).
CRIANÇA (1,1) ------ (0,n) PRESENCA_ESPACO_KIDS
Uma criança pode ter múltiplos registros de entrada/saída em eventos.
RESPONSÁVEL (Entrada) (1,1) ------ (0,n) PRESENCA_ESPACO_KIDS
Todo registro de presença exige um responsável que realizou o check-in.
RESPONSÁVEL (Saída) (0,1) ------ (0,n) PRESENCA_ESPACO_KIDS
O responsável pela saída é opcional enquanto a criança ainda estiver com status PRESENTE.

5.2. Gráfico do Diagrama Entidade-Relacionamento (Diagrama ER) utilizando a notação Peter Chen clássica para o Modelo Conceitual:

<img width="1850" height="1180" alt="diagramaER" src="https://github.com/user-attachments/assets/0fc091c6-4233-4c40-987d-0025b9e9c50b" />

5.3. Diagrama de Entidade e Relacionamento usando o Modelo Lógico:

<img width="1600" height="1050" alt="modelo logico" src="https://github.com/user-attachments/assets/08c3517a-31c0-41d5-9024-745fff60f898" />

5.4. Segunda opção para Modelo Lógico:

erDiagram
    estados {
        CHAR_2 uf PK
        VARCHAR_50 nome_estado
    }
    cidades {
        INT id_cidade PK
        VARCHAR_100 nome_cidade
        CHAR_2 uf FK
    }
    ceps {
        VARCHAR_10 cep PK
        VARCHAR_150 logradouro
        VARCHAR_50 bairro
        INT id_cidade FK
    }
    responsaveis {
        INT id_responsavel PK
        VARCHAR_100 nome
        VARCHAR_14 cpf UK
        VARCHAR_10 cep FK
        VARCHAR_20 numero
        VARCHAR_50 complemento
        TIMESTAMP criado_em
    }
    responsaveis_emails {
        INT id_email PK
        INT id_responsavel FK
        VARCHAR_100 email
    }
    responsaveis_telefones {
        INT id_telefone PK
        INT id_responsavel FK
        VARCHAR_20 telefone
        ENUM tipo
    }
    termos_adesao {
        INT id_termo PK
        INT id_responsavel FK
        ENUM tipo_assinatura
        VARCHAR_255 hash_assinatura_digital
        BOOLEAN termo_aceito
        TIMESTAMP data_assinatura
        VARCHAR_45 ip_assinatura
    }
    criancas {
        INT id_crianca PK
        VARCHAR_100 nome
        DATE data_nascimento
        VARCHAR_5 tipo_sanguineo
        TEXT observacoes_medicas
        VARCHAR_50 shalom
        TIMESTAMP criado_em
        BOOLEAN ativo
        TIMESTAMP data_ultima_atualizacao
    }
    criancas_responsaveis {
        INT id_crianca PK, FK
        INT id_responsavel PK, FK
        VARCHAR_30 parentesco
        BOOLEAN is_principal
    }
    alergias {
        INT id_alergia PK
        VARCHAR_100 descricao UK
    }
    criancas_alergias {
        INT id_crianca PK, FK
        INT id_alergia PK, FK
        VARCHAR_150 observacao
    }
    necessidades_especiais {
        INT id_necessidade PK
        VARCHAR_100 descricao UK
    }
    criancas_necessidades {
        INT id_crianca PK, FK
        INT id_necessidade PK, FK
        VARCHAR_150 observacao
    }
    eventos {
        INT id_evento PK
        VARCHAR_100 nome_evento
        VARCHAR_150 local
        DATETIME data_inicio
        DATETIME data_fim
        ENUM status_evento
        INT capacidade_maxima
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
        VARCHAR_50 pulseira_identificacao
        TEXT observacoes_turno
    }

    estados ||--o{ cidades : "possui"
    cidades ||--o{ ceps : "possui"
    ceps ||--o{ responsaveis : "localiza"
    responsaveis ||--o{ responsaveis_emails : "possui"
    responsaveis ||--o{ responsaveis_telefones : "possui"
    responsaveis ||--o{ termos_adesao : "assina"
    responsaveis ||--o{ criancas_responsaveis : "vincula"
    criancas ||--o{ criancas_responsaveis : "vincula"
    criancas ||--o{ criancas_alergias : "possui"
    alergias ||--o{ criancas_alergias : "classifica"
    criancas ||--o{ criancas_necessidades : "possui"
    necessidades_especiais ||--o{ criancas_necessidades : "classifica"
    eventos ||--o{ presenca_espaco_kids : "registra"
    criancas ||--o{ presenca_espaco_kids : "frequenta"
    responsaveis ||--o{ presenca_espaco_kids : "entrada"
    responsaveis ||--o{ presenca_espaco_kids : "saida (opcional)"
