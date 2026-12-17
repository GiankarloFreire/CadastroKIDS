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

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1850 1180" width="1850" height="1180" font-family="Arial, Helvetica, sans-serif">
  <defs>
    <style>
      .bg { fill: #FFFFFF; }
      .title { font-size: 20px; font-weight: bold; fill: #000000; }
      .subtitle { font-size: 12px; fill: #444444; }
      .ent { fill: #FFFFFF; stroke: #000000; stroke-width: 1.8; }
      .rel { fill: #FFFFFF; stroke: #000000; stroke-width: 1.6; }
      .line { fill: none; stroke: #000000; stroke-width: 1.3; }
      .attr-line { fill: none; stroke: #000000; stroke-width: 1.1; }
      .pk-dot { fill: #1D4ED8; stroke: #000000; stroke-width: 1; }
      .attr-dot { fill: #FFFFFF; stroke: #000000; stroke-width: 1.2; }
      .txt-ent { font-size: 13px; font-weight: bold; fill: #000000; text-anchor: middle; }
      .txt-rel { font-size: 11px; fill: #000000; text-anchor: middle; }
      .txt-attr { font-size: 11px; font-weight: bold; fill: #000000; }
      .txt-card { font-size: 11px; font-weight: bold; fill: #000000; }
    </style>
  </defs>

  <rect width="1850" height="1180" class="bg" />
  <text x="40" y="36" class="title">Diagrama ER (Notação Peter Chen / brModelo) — kidsDB</text>
  <text x="40" y="54" class="subtitle">● Chave Primária (PK)   ○ Atributo   ▭ Entidade   ◇ Relacionamento   (min, max) Cardinalidade</text>

  
  
  <path d="M 180 180 L 245 180" class="line" />
  <path d="M 335 180 L 400 180" class="line" />
  <text x="190" y="172" class="txt-card">(1,1)</text>
  <text x="360" y="172" class="txt-card">(0,n)</text>

  
  <path d="M 540 180 L 605 180" class="line" />
  <path d="M 695 180 L 760 180" class="line" />
  <text x="550" y="172" class="txt-card">(1,1)</text>
  <text x="720" y="172" class="txt-card">(0,n)</text>

  
  <path d="M 830 215 L 830 280 L 500 280 L 500 325" class="line" />
  <path d="M 500 375 L 500 420" class="line" />
  <text x="838" y="242" class="txt-card">(0,n)</text>
  <text x="508" y="405" class="txt-card">(1,1)</text>

  
  <path d="M 410 450 L 340 450 L 340 385 L 315 385" class="line" />
  <path d="M 225 385 L 180 385" class="line" />
  <text x="368" y="443" class="txt-card">(1,1)</text>
  <text x="188" y="378" class="txt-card">(0,n)</text>

  
  <path d="M 410 480 L 315 480" class="line" />
  <path d="M 225 480 L 180 480" class="line" />
  <text x="368" y="473" class="txt-card">(1,1)</text>
  <text x="188" y="473" class="txt-card">(0,n)</text>

  
  <path d="M 410 510 L 340 510 L 340 605 L 315 605" class="line" />
  <path d="M 225 605 L 180 605" class="line" />
  <text x="368" y="503" class="txt-card">(1,1)</text>
  <text x="188" y="598" class="txt-card">(0,n)</text>

  
  <path d="M 590 465 L 650 465" class="line" />
  <path d="M 740 465 L 800 465" class="line" />
  <text x="598" y="458" class="txt-card">(1,1)</text>
  <text x="760" y="458" class="txt-card">(1,n)</text>

  <path d="M 970 465 L 1030 465" class="line" />
  <path d="M 1120 465 L 1180 465" class="line" />
  <text x="978" y="458" class="txt-card">(1,n)</text>
  <text x="1140" y="458" class="txt-card">(1,1)</text>

  
  <path d="M 1270 430 L 1270 300 L 1320 300" class="line" />
  <path d="M 1410 300 L 1460 300" class="line" />
  <text x="1278" y="410" class="txt-card">(1,1)</text>
  <text x="1420" y="292" class="txt-card">(0,n)</text>

  <path d="M 1530 265 L 1530 215" class="line" />
  <path d="M 1530 165 L 1530 130" class="line" />
  <text x="1538" y="248" class="txt-card">(1,n)</text>
  <text x="1538" y="150" class="txt-card">(1,1)</text>

  
  <path d="M 1350 480 L 1410 480" class="line" />
  <path d="M 1500 480 L 1545 480 L 1545 560" class="line" />
  <text x="1358" y="472" class="txt-card">(1,1)</text>
  <text x="1505" y="472" class="txt-card">(0,n)</text>

  <path d="M 1545 630 L 1545 675" class="line" />
  <path d="M 1545 725 L 1545 770" class="line" />
  <text x="1553" y="656" class="txt-card">(1,n)</text>
  <text x="1553" y="754" class="txt-card">(1,1)</text>

  
  <path d="M 500 500 L 500 760 L 620 760" class="line" />
  <path d="M 710 760 L 790 760" class="line" />
  <text x="508" y="525" class="txt-card">(1,1)</text>
  <text x="748" y="752" class="txt-card">(0,n)</text>

  <path d="M 465 500 L 465 825 L 620 825" class="line" />
  <path d="M 710 825 L 790 825" class="line" />
  <text x="428" y="525" class="txt-card">(0,1)</text>
  <text x="748" y="817" class="txt-card">(0,n)</text>

  
  <path d="M 1265 500 L 1265 760 L 1110 760" class="line" />
  <path d="M 1020 760 L 970 760" class="line" />
  <text x="1272" y="525" class="txt-card">(1,1)</text>
  <text x="978" y="752" class="txt-card">(0,n)</text>

  
  <path d="M 880 945 L 880 905" class="line" />
  <path d="M 880 855 L 880 825" class="line" />
  <text x="888" y="932" class="txt-card">(1,1)</text>
  <text x="888" y="846" class="txt-card">(0,n)</text>

  

  
  <g id="ent_estados">
    <rect x="60" y="145" width="120" height="70" class="ent" />
    <text x="120" y="184" class="txt-ent">estados</text>
    <path d="M 120 145 L 120 118 L 100 118" class="attr-line" />
    <circle cx="96" cy="118" r="5" class="pk-dot" />
    <text x="58" y="122" class="txt-attr">uf</text>
    <path d="M 120 118 L 120 96 L 140 96" class="attr-line" />
    <circle cx="144" cy="96" r="5" class="attr-dot" />
    <text x="154" y="100" class="txt-attr">nome_estado</text>
  </g>

  
  <polygon points="290,155 335,180 290,205 245,180" class="rel" />
  <text x="290" y="184" class="txt-rel">Possui</text>

  
  <g id="ent_cidades">
    <rect x="400" y="145" width="140" height="70" class="ent" />
    <text x="470" y="184" class="txt-ent">cidades</text>
    <path d="M 470 145 L 470 92" class="attr-line" />
    <circle cx="470" cy="88" r="5" class="pk-dot" />
    <text x="480" y="92" class="txt-attr">id_cidade</text>
    <path d="M 470 120 L 440 120" class="attr-line" />
    <circle cx="436" cy="120" r="5" class="attr-dot" />
    <text x="355" y="124" class="txt-attr">nome_cidade</text>
    <path d="M 470 105 L 500 105" class="attr-line" />
    <circle cx="504" cy="105" r="5" class="attr-dot" />
    <text x="514" y="109" class="txt-attr">uf</text>
  </g>

  
  <polygon points="650,155 695,180 650,205 605,180" class="rel" />
  <text x="650" y="184" class="txt-rel">Possui</text>

  
  <g id="ent_ceps">
    <rect x="760" y="145" width="140" height="70" class="ent" />
    <text x="830" y="184" class="txt-ent">ceps</text>
    <path d="M 830 145 L 830 85" class="attr-line" />
    <circle cx="830" cy="81" r="5" class="pk-dot" />
    <text x="840" y="85" class="txt-attr">cep</text>
    <path d="M 830 125 L 860 125" class="attr-line" />
    <circle cx="864" cy="125" r="5" class="attr-dot" />
    <text x="874" y="129" class="txt-attr">logradouro</text>
    <path d="M 830 108 L 800 108" class="attr-line" />
    <circle cx="796" cy="108" r="5" class="attr-dot" />
    <text x="752" y="112" class="txt-attr">bairro</text>
    <path d="M 830 100 L 860 100" class="attr-line" />
    <circle cx="864" cy="100" r="5" class="attr-dot" />
    <text x="874" y="104" class="txt-attr">id_cidade</text>
  </g>

  
  <polygon points="500,325 545,350 500,375 455,350" class="rel" />
  <text x="500" y="354" class="txt-rel">Localiza</text>

  
  <g id="ent_responsaveis">
    <rect x="410" y="420" width="180" height="80" class="ent" />
    <text x="500" y="464" class="txt-ent">responsaveis</text>
    <path d="M 520 500 L 520 605 L 540 605" class="attr-line" />
    <circle cx="544" cy="605" r="5" class="pk-dot" />
    <text x="554" y="609" class="txt-attr">id_responsavel</text>
    <path d="M 520 520 L 540 520" class="attr-line" />
    <circle cx="544" cy="520" r="5" class="attr-dot" />
    <text x="554" y="524" class="txt-attr">nome</text>
    <path d="M 520 540 L 540 540" class="attr-line" />
    <circle cx="544" cy="540" r="5" class="attr-dot" />
    <text x="554" y="544" class="txt-attr">cpf</text>
    <path d="M 520 560 L 540 560" class="attr-line" />
    <circle cx="544" cy="560" r="5" class="attr-dot" />
    <text x="554" y="564" class="txt-attr">cep / numero / compl.</text>
    <path d="M 520 582 L 540 582" class="attr-line" />
    <circle cx="544" cy="582" r="5" class="attr-dot" />
    <text x="554" y="586" class="txt-attr">criado_em</text>
  </g>

  
  <polygon points="270,360 315,385 270,410 225,385" class="rel" />
  <text x="270" y="389" class="txt-rel">Possui</text>

  
  <g id="ent_emails">
    <rect x="40" y="355" width="140" height="60" class="ent" />
    <text x="110" y="389" class="txt-ent">responsaveis_emails</text>
    <path d="M 110 355 L 110 310" class="attr-line" />
    <circle cx="110" cy="306" r="5" class="pk-dot" />
    <text x="120" y="310" class="txt-attr">id_email</text>
    <path d="M 110 330 L 140 330" class="attr-line" />
    <circle cx="144" cy="330" r="5" class="attr-dot" />
    <text x="154" y="334" class="txt-attr">email</text>
    <path d="M 110 330 L 80 330" class="attr-line" />
    <circle cx="76" cy="330" r="5" class="attr-dot" />
    <text x="12" y="334" class="txt-attr">id_resp.</text>
  </g>

  
  <polygon points="270,455 315,480 270,505 225,480" class="rel" />
  <text x="270" y="484" class="txt-rel">Possui</text>

  
  <g id="ent_telefones">
    <rect x="40" y="450" width="140" height="60" class="ent" />
    <text x="110" y="478" class="txt-ent">responsaveis_</text>
    <text x="110" y="494" class="txt-ent">telefones</text>
    <path d="M 40 480 L 24 480 L 24 525" class="attr-line" />
    <circle cx="24" cy="529" r="5" class="pk-dot" />
    <text x="34" y="533" class="txt-attr">id_telefone / telefone / tipo</text>
  </g>

  
  <polygon points="270,580 315,605 270,630 225,605" class="rel" />
  <text x="270" y="609" class="txt-rel">Assina</text>

  
  <g id="ent_termos">
    <rect x="40" y="570" width="140" height="70" class="ent" />
    <text x="110" y="609" class="txt-ent">termos_adesao</text>
    <path d="M 110 640 L 110 735 L 130 735" class="attr-line" />
    <circle cx="134" cy="735" r="5" class="pk-dot" />
    <text x="144" y="739" class="txt-attr">id_termo</text>
    <path d="M 110 660 L 130 660" class="attr-line" />
    <circle cx="134" cy="660" r="5" class="attr-dot" />
    <text x="144" y="664" class="txt-attr">tipo_assinatura</text>
    <path d="M 110 678 L 130 678" class="attr-line" />
    <circle cx="134" cy="678" r="5" class="attr-dot" />
    <text x="144" y="682" class="txt-attr">hash_assinatura_digital</text>
    <path d="M 110 696 L 130 696" class="attr-line" />
    <circle cx="134" cy="696" r="5" class="attr-dot" />
    <text x="144" y="700" class="txt-attr">termo_aceito / data_assinatura</text>
    <path d="M 110 714 L 130 714" class="attr-line" />
    <circle cx="134" cy="714" r="5" class="attr-dot" />
    <text x="144" y="718" class="txt-attr">ip_assinatura</text>
  </g>

  
  <polygon points="695,440 740,465 695,490 650,465" class="rel" />
  <text x="695" y="469" class="txt-rel">Vincula</text>

  
  <g id="ent_cr">
    <rect x="800" y="430" width="170" height="70" class="ent" />
    <text x="885" y="462" class="txt-ent">criancas_</text>
    <text x="885" y="478" class="txt-ent">responsaveis</text>
    <path d="M 885 500 L 885 568 L 905 568" class="attr-line" />
    <circle cx="909" cy="568" r="5" class="pk-dot" />
    <text x="919" y="572" class="txt-attr">id_crianca (PK/FK)</text>
    <path d="M 885 550 L 905 550" class="attr-line" />
    <circle cx="909" cy="550" r="5" class="pk-dot" />
    <text x="919" y="554" class="txt-attr">id_responsavel (PK/FK)</text>
    <path d="M 885 530 L 905 530" class="attr-line" />
    <circle cx="909" cy="530" r="5" class="attr-dot" />
    <text x="919" y="534" class="txt-attr">parentesco</text>
    <path d="M 885 512 L 905 512" class="attr-line" />
    <circle cx="909" cy="512" r="5" class="attr-dot" />
    <text x="919" y="516" class="txt-attr">is_principal</text>
  </g>

  
  <polygon points="1075,440 1120,465 1075,490 1030,465" class="rel" />
  <text x="1075" y="469" class="txt-rel">Pertence</text>

  
  <g id="ent_criancas">
    <rect x="1180" y="430" width="170" height="70" class="ent" />
    <text x="1265" y="469" class="txt-ent">criancas</text>
    <path d="M 1210 430 L 1210 315" class="attr-line" />
    <circle cx="1210" cy="311" r="5" class="pk-dot" />
    <text x="1138" y="315" class="txt-attr">id_crianca</text>
    <path d="M 1210 335 L 1185 335" class="attr-line" />
    <circle cx="1181" cy="335" r="5" class="attr-dot" />
    <text x="1125" y="339" class="txt-attr">nome</text>
    <path d="M 1210 355 L 1185 355" class="attr-line" />
    <circle cx="1181" cy="355" r="5" class="attr-dot" />
    <text x="1078" y="359" class="txt-attr">data_nascimento</text>
    <path d="M 1210 375 L 1185 375" class="attr-line" />
    <circle cx="1181" cy="375" r="5" class="attr-dot" />
    <text x="1088" y="379" class="txt-attr">tipo_sanguineo</text>
    <path d="M 1210 395 L 1185 395" class="attr-line" />
    <circle cx="1181" cy="395" r="5" class="attr-dot" />
    <text x="1062" y="399" class="txt-attr">observacoes_medicas</text>
    <path d="M 1210 412 L 1185 412" class="attr-line" />
    <circle cx="1181" cy="412" r="5" class="attr-dot" />
    <text x="1040" y="416" class="txt-attr">shalom / ativo / criado_em</text>
  </g>

  
  <polygon points="1365,275 1410,300 1365,325 1320,300" class="rel" />
  <text x="1365" y="304" class="txt-rel">Possui</text>

  
  <g id="ent_ca">
    <rect x="1460" y="265" width="140" height="70" class="ent" />
    <text x="1530" y="304" class="txt-ent">criancas_alergias</text>
    <path d="M 1600 300 L 1635 300" class="attr-line" />
    <circle cx="1639" cy="300" r="5" class="pk-dot" />
    <text x="1649" y="304" class="txt-attr">id_crianca (PK/FK)</text>
    <path d="M 1620 300 L 1620 322 L 1635 322" class="attr-line" />
    <circle cx="1639" cy="322" r="5" class="pk-dot" />
    <text x="1649" y="326" class="txt-attr">id_alergia (PK/FK)</text>
    <path d="M 1620 300 L 1620 278 L 1635 278" class="attr-line" />
    <circle cx="1639" cy="278" r="5" class="attr-dot" />
    <text x="1649" y="282" class="txt-attr">observacao</text>
  </g>

  
  <polygon points="1530,165 1575,190 1530,215 1485,190" class="rel" />
  <text x="1530" y="194" class="txt-rel">Classifica</text>

  
  <g id="ent_alergias">
    <rect x="1460" y="60" width="140" height="70" class="ent" />
    <text x="1530" y="99" class="txt-ent">alergias</text>
    <path d="M 1600 85 L 1635 85" class="attr-line" />
    <circle cx="1639" cy="85" r="5" class="pk-dot" />
    <text x="1649" y="89" class="txt-attr">id_alergia</text>
    <path d="M 1600 108 L 1635 108" class="attr-line" />
    <circle cx="1639" cy="108" r="5" class="attr-dot" />
    <text x="1649" y="112" class="txt-attr">descricao</text>
  </g>

  
  <polygon points="1455,455 1500,480 1455,505 1410,480" class="rel" />
  <text x="1455" y="484" class="txt-rel">Possui</text>

  
  <g id="ent_cn">
    <rect x="1460" y="560" width="170" height="70" class="ent" />
    <text x="1545" y="592" class="txt-ent">criancas_</text>
    <text x="1545" y="608" class="txt-ent">necessidades</text>
    <path d="M 1630 595 L 1665 595" class="attr-line" />
    <circle cx="1669" cy="595" r="5" class="pk-dot" />
    <text x="1679" y="599" class="txt-attr">id_crianca (PK/FK)</text>
    <path d="M 1648 595 L 1648 617 L 1665 617" class="attr-line" />
    <circle cx="1669" cy="617" r="5" class="pk-dot" />
    <text x="1679" y="621" class="txt-attr">id_necessidade (PK/FK)</text>
    <path d="M 1648 595 L 1648 573 L 1665 573" class="attr-line" />
    <circle cx="1669" cy="573" r="5" class="attr-dot" />
    <text x="1679" y="577" class="txt-attr">observacao</text>
  </g>

  
  <polygon points="1545,675 1590,700 1545,725 1500,700" class="rel" />
  <text x="1545" y="704" class="txt-rel">Classifica</text>

  
  <g id="ent_ne">
    <rect x="1460" y="770" width="170" height="70" class="ent" />
    <text x="1545" y="802" class="txt-ent">necessidades_</text>
    <text x="1545" y="818" class="txt-ent">especiais</text>
    <path d="M 1630 795 L 1665 795" class="attr-line" />
    <circle cx="1669" cy="795" r="5" class="pk-dot" />
    <text x="1679" y="799" class="txt-attr">id_necessidade</text>
    <path d="M 1630 818 L 1665 818" class="attr-line" />
    <circle cx="1669" cy="818" r="5" class="attr-dot" />
    <text x="1679" y="822" class="txt-attr">descricao</text>
  </g>

  
  <polygon points="665,735 710,760 665,785 620,760" class="rel" />
  <text x="665" y="757" class="txt-rel">Registra</text>
  <text x="665" y="769" class="txt-rel">Entrada</text>

  
  <polygon points="665,800 710,825 665,850 620,825" class="rel" />
  <text x="665" y="822" class="txt-rel">Registra</text>
  <text x="665" y="834" class="txt-rel">Saída</text>

  
  <polygon points="1065,735 1110,760 1065,785 1020,760" class="rel" />
  <text x="1065" y="764" class="txt-rel">Frequenta</text>

  
  <g id="ent_presenca">
    <rect x="790" y="730" width="180" height="95" class="ent" />
    <text x="880" y="772" class="txt-ent">presenca_</text>
    <text x="880" y="788" class="txt-ent">espaco_kids</text>
    <path d="M 880 730 L 880 650 L 900 650" class="attr-line" />
    <circle cx="904" cy="650" r="5" class="pk-dot" />
    <text x="914" y="654" class="txt-attr">id_presenca</text>
    <path d="M 880 672 L 900 672" class="attr-line" />
    <circle cx="904" cy="672" r="5" class="attr-dot" />
    <text x="914" y="676" class="txt-attr">data_hora_entrada / saida</text>
    <path d="M 880 692 L 900 692" class="attr-line" />
    <circle cx="904" cy="692" r="5" class="attr-dot" />
    <text x="914" y="696" class="txt-attr">status / pulseira_identificacao</text>
    <path d="M 880 712 L 900 712" class="attr-line" />
    <circle cx="904" cy="712" r="5" class="attr-dot" />
    <text x="914" y="716" class="txt-attr">observacoes_turno</text>
  </g>

  
  <polygon points="880,855 925,880 880,905 835,880" class="rel" />
  <text x="880" y="884" class="txt-rel">Acontece</text>

  
  <g id="ent_eventos">
    <rect x="795" y="945" width="170" height="75" class="ent" />
    <text x="880" y="986" class="txt-ent">eventos</text>
    <path d="M 965 960 L 1010 960" class="attr-line" />
    <circle cx="1014" cy="960" r="5" class="pk-dot" />
    <text x="1024" y="964" class="txt-attr">id_evento</text>
    <path d="M 965 982 L 1010 982" class="attr-line" />
    <circle cx="1014" cy="982" r="5" class="attr-dot" />
    <text x="1024" y="986" class="txt-attr">nome_evento / local (150)</text>
    <path d="M 965 1004 L 1010 1004" class="attr-line" />
    <circle cx="1014" cy="1004" r="5" class="attr-dot" />
    <text x="1024" y="1008" class="txt-attr">data_inicio / data_fim</text>
    <path d="M 880 1020 L 880 1065 L 900 1065" class="attr-line" />
    <circle cx="904" cy="1065" r="5" class="attr-dot" />
    <text x="914" y="1069" class="txt-attr">status_evento / capacidade_maxima</text>
  </g>
</svg>
