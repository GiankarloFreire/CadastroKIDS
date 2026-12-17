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


Diagrama ER (Notação Peter Chen) do projeto kidsDB
● Chave Primária (PK) ○ Atributo ▭ Entidade ◇ Relacionamento (min, max) Cardinalidade
id_cidade
cep
alergias
id_alergia
nome_estado
uf
bairro
id_cidade
descricao
uf
nome_cidade
logradouro
(1,1)
estados
(1,1)
Possui
(0,n)
cidades
(1,1)
Possui
(0,n)
ceps
Classifica
(0,n)
(1,n)
(0,n)
observacao
id_email
id_crianca
Possui
criancas_alergias
id_crianca (PK/FK)
id_resp.
email
id_alergia (PK/FK)
nome
Localiza
data_nascimento
responsaveis_emails
(0,n)
Possui
tipo_sanguineo
(1,1)
observacoes_medicas
(1,1)
shalom / ativo / criado_em
(1,1)
responsaveis
(1,1)
Vincula
(1,n)
criancas_
(1,n)
Pertence
(1,1)
criancas
responsaveis_
(0,n)
Possui
(1,1)
responsaveis
(1,1)
Possui
(0,n)
telefones
(1,1)
(0,1)
(1,1)
nome
is_principal
(1,1)
id_telefone / telefone / tipo
cpf
parentesco
cep / numero / compl.
id_responsavel (PK/FK)
id_crianca (PK/FK)
observacao
(0,n)
criado_em
criancas_
termos_adesao
Assina
id_responsavel
necessidades
id_crianca (PK/FK)
id_necessidade (PK/FK)
tipo_assinatura
id_presenca
(1,n)
hash_assinatura_digital
data_hora_entrada / saida
termo_aceito / data_assinatura
status / pulseira_identificacao
Classifica
ip_assinatura
observacoes_turno
id_termo
Registra
(0,n)
(0,n)
Frequenta
(1,1)
Entrada
presenca_
espaco_kids
necessidades_
id_necessidade
Registra
(0,n)
especiais
descricao
Saída
(0,n)
Acontece
(1,1)
id_evento
eventos
nome_evento / local (150)
data_inicio / data_fim
status_evento / capacidade_maxima
