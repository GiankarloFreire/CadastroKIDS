/* ==========================================================================
   LÓGICA JAVASCRIPT & SIMULAÇÃO DO BANCO RELACIONAL kidsDB
   ========================================================================== */
const STORAGE_KEY = 'kidsDB_state_v1';
let sqlLogs = [];

// Dados iniciais realistas para testes imediatos
const DADOS_INICIAIS = {
    responsaveis: [
        {
            id_responsavel: 1,
            nome: 'Ana Paula Mendes',
            cpf: '123.456.789-00',
            telefone: '(11) 98765-4321',
            parentesco: 'Mãe',
            logradouro: 'Rua das Acácias',
            numero: '240',
            bairro: 'Jardim América',
            cidade: 'São Paulo',
            uf: 'SP',
            cep: '01420-000',
            criado_em: '2026-11-10 08:30:00'
        },
        {
            id_responsavel: 2,
            nome: 'Carlos Eduardo Mendes',
            cpf: '234.567.890-11',
            telefone: '(11) 99123-4567',
            parentesco: 'Pai',
            logradouro: 'Rua das Acácias',
            numero: '240',
            bairro: 'Jardim América',
            cidade: 'São Paulo',
            uf: 'SP',
            cep: '01420-000',
            criado_em: '2026-11-10 08:35:00'
        },
        {
            id_responsavel: 3,
            nome: 'Fernanda Oliveira Santos',
            cpf: '345.678.901-22',
            telefone: '(11) 97654-3210',
            parentesco: 'Mãe',
            logradouro: 'Av. Brasil',
            numero: '1500',
            bairro: 'Centro',
            cidade: 'Campinas',
            uf: 'SP',
            cep: '13010-000',
            criado_em: '2026-11-11 09:00:00'
        }
    ],
    responsaveis_emails: [
        { id_email: 1, id_responsavel: 1, email: 'ana.mendes@email.com' },
        { id_email: 2, id_responsavel: 1, email: 'anapaula.trabalho@empresa.com' },
        { id_email: 3, id_responsavel: 2, email: 'carlos.mendes@email.com' },
        { id_email: 4, id_responsavel: 3, email: 'fernanda.santos@email.com' }
    ],
    termos_adesao: [
        {
            id_termo: 1,
            id_responsavel: 1,
            tipo_assinatura: 'DIGITAL',
            hash_assinatura_digital: 'a94a8fe5ccb19ba61c4c0873d391e987982fbbd3',
            termo_aceito: true,
            data_assinatura: '2026-11-10 08:31:00'
        },
        {
            id_termo: 2,
            id_responsavel: 2,
            tipo_assinatura: 'FISICA',
            hash_assinatura_digital: null,
            termo_aceito: true,
            data_assinatura: '2026-11-10 08:36:00'
        },
        {
            id_termo: 3,
            id_responsavel: 3,
            tipo_assinatura: 'DIGITAL',
            hash_assinatura_digital: '7c4a8d09ca3762af61e59520943dc26494f8941b',
            termo_aceito: true,
            data_assinatura: '2026-11-11 09:02:00'
        }
    ],
    criancas: [
        {
            id_crianca: 1,
            id_responsavel_principal: 1,
            nome: 'Gabriel Mendes',
            data_nascimento: '2019-05-14',
            tipo_sanguineo: 'O+',
            alergias: 'Alergia severa a amendoim e nozes',
            necessidades_especiais: 'Nenhuma',
            observacoes_medicas: 'Portador de caneta de adrenalina na mochila.',
            criado_em: '2026-11-10 08:40:00'
        },
        {
            id_crianca: 2,
            id_responsavel_principal: 1,
            nome: 'Sofia Mendes',
            data_nascimento: '2022-02-20',
            tipo_sanguineo: 'A+',
            alergias: 'Intolerância à lactose',
            necessidades_especiais: 'Nenhuma',
            observacoes_medicas: 'Oferecer apenas água ou suco natural.',
            criado_em: '2026-11-10 08:42:00'
        },
        {
            id_crianca: 3,
            id_responsavel_principal: 3,
            nome: 'Miguel Oliveira Santos',
            data_nascimento: '2020-09-10',
            tipo_sanguineo: 'B-',
            alergias: 'Dipirona',
            necessidades_especiais: 'TEA Nível 1 (Sensibilidade auditiva)',
            observacoes_medicas: 'Usa abafador de ruídos em atividades musicais.',
            criado_em: '2026-11-11 09:10:00'
        }
    ],
    eventos: [
        {
            id_evento: 1,
            nome_evento: 'Encontro Família & Alegria 2026',
            local: 'Pavilhão Kids - Sala Azul',
            data_inicio: '2026-11-12T08:30',
            data_fim: '2026-11-12T13:00'
        },
        {
            id_evento: 2,
            nome_evento: 'Oficina Criativa de Sábado',
            local: 'Espaço Laranja - 2º Andar',
            data_inicio: '2026-11-14T14:00',
            data_fim: '2026-11-14T18:00'
        }
    ],
    presenca_espaco_kids: [
        {
            id_presenca: 1,
            id_evento: 1,
            id_crianca: 1,
            id_responsavel_entrada: 1,
            id_responsavel_saida: null,
            data_hora_entrada: '2026-11-12 08:45:00',
            data_hora_saida: null,
            status: 'PRESENTE',
            pulseira_identificacao: 'P-101',
            observacoes_turno: 'Mochila azul com medicação identificada.'
        },
        {
            id_presenca: 2,
            id_evento: 1,
            id_crianca: 3,
            id_responsavel_entrada: 3,
            id_responsavel_saida: null,
            data_hora_entrada: '2026-11-12 09:00:00',
            data_hora_saida: null,
            status: 'PRESENTE',
            pulseira_identificacao: 'P-102',
            observacoes_turno: 'Chegou tranquilo com abafador de ouvidos.'
        }
    ]
};

let db = carregarBanco();

function carregarBanco() {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
        try {
            return JSON.parse(salvo);
        } catch (e) {
            console.error('Erro ao ler localStorage, restaurando padrão.', e);
        }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DADOS_INICIAIS));
    return JSON.parse(JSON.stringify(DADOS_INICIAIS));
}

function salvarBanco() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    atualizarTudo();
}

function resetarBancoDados() {
    db = JSON.parse(JSON.stringify(DADOS_INICIAIS));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    registrarSQL('RESTORE DATABASE', 'DROP DATABASE IF EXISTS kidsDB;\nCREATE DATABASE kidsDB;\nUSE kidsDB;\n-- Dados iniciais restaurados com sucesso.');
    atualizarTudo();
    mostrarToast('Banco de dados kidsDB restaurado para os dados iniciais!');
}

// ==========================================================================
// UTILITÁRIOS GERAIS
// ==========================================================================
function agoraSQL() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function calcularIdade(dataNasc) {
    if (!dataNasc) return 0;
    const hoje = new Date();
    const nasc = new Date(dataNasc + 'T00:00:00');
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
        idade--;
    }
    return idade < 0 ? 0 : idade;
}

function gerarHashSimulado(texto) {
    let hash = 0;
    const base = texto + Date.now() + Math.random();
    for (let i = 0; i < base.length; i++) {
        hash = ((hash << 5) - hash) + base.charCodeAt(i);
        hash |= 0;
    }
    const hex1 = Math.abs(hash).toString(16).padStart(8, '0');
    const hex2 = Math.random().toString(16).substring(2, 18);
    const hex3 = Math.random().toString(16).substring(2, 18);
    return (hex1 + hex2 + hex3).substring(0, 40);
}

function escaparSQL(str) {
    if (str === null || str === undefined || str === '') return 'NULL';
    return `'${String(str).replace(/'/g, "''")}'`;
}

function mostrarToast(mensagem) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = mensagem;
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3500);
}

function registrarSQL(operacao, query) {
    sqlLogs.unshift({
        hora: new Date().toLocaleTimeString('pt-BR'),
        operacao,
        query
    });
    document.getElementById('sql-count').textContent = sqlLogs.length;
    renderizarConsoleSQL();
}

function renderizarConsoleSQL() {
    const el = document.getElementById('sql-console-log');
    if (sqlLogs.length === 0) {
        el.innerHTML = '<div style="color:#64748b;">Nenhuma query executada ainda. Interaja com o sistema para visualizar os comandos SQL.</div>';
        return;
    }
    el.innerHTML = sqlLogs.map(log => `
        <div class="sql-entry">
            <div class="sql-meta">[${log.hora}] ${log.operacao}</div>
            <div class="sql-code">${log.query}</div>
        </div>
    `).join('');
}

function limparConsoleSQL() {
    sqlLogs = [];
    document.getElementById('sql-count').textContent = '0';
    renderizarConsoleSQL();
}

// ==========================================================================
// NAVEGAÇÃO POR ABAS
// ==========================================================================
function mudarAba(nomeAba, botao) {
    document.querySelectorAll('.tab-content').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('aba-' + nomeAba).classList.add('active');
    botao.classList.add('active');
}

// ==========================================================================
// RENDERIZAÇÃO DE INDICADORES E SELECTS
// ==========================================================================
function atualizarTudo() {
    // Indicadores
    const presentesCount = db.presenca_espaco_kids.filter(p => p.status === 'PRESENTE').length;
    document.getElementById('stat-presentes').textContent = presentesCount;
    document.getElementById('stat-criancas').textContent = db.criancas.length;
    document.getElementById('stat-responsaveis').textContent = db.responsaveis.length;
    document.getElementById('stat-eventos').textContent = db.eventos.length;

    // Selects de Eventos
    const optsEventos = db.eventos.map(ev => `<option value="${ev.id_evento}">${ev.nome_evento} (${ev.local || 'Sem local'})</option>`).join('');
    const selCheckinEvento = document.getElementById('checkin-evento');
    const selFiltroEvento = document.getElementById('filtro-evento-presenca');
    const valFiltroAtual = selFiltroEvento.value;

    selCheckinEvento.innerHTML = optsEventos;
    selFiltroEvento.innerHTML = optsEventos;
    if (valFiltroAtual && db.eventos.some(e => e.id_evento == valFiltroAtual)) {
        selFiltroEvento.value = valFiltroAtual;
    }

    // Selects de Responsáveis
    const optsResp = db.responsaveis.map(r => `<option value="${r.id_responsavel}">${r.nome} (${r.parentesco} - CPF: ${r.cpf})</option>`).join('');
    document.getElementById('checkin-responsavel').innerHTML = optsResp;
    document.getElementById('crianca-responsavel').innerHTML = optsResp;
    document.getElementById('checkout-responsavel').innerHTML = optsResp;

    // Select de Crianças
    const optsCriancas = db.criancas.map(c => {
        const resp = db.responsaveis.find(r => r.id_responsavel === c.id_responsavel_principal);
        return `<option value="${c.id_crianca}">${c.nome} (${calcularIdade(c.data_nascimento)} anos) - Resp: ${resp ? resp.nome : 'N/A'}</option>`;
    }).join('');
    document.getElementById('checkin-crianca').innerHTML = optsCriancas;
    autoSelecionarResponsavelCheckin();

    // Renderizar Tabelas
    renderizarTabelaPresentes(false);
    renderizarTabelaResponsaveis();
    renderizarTabelaCriancas();
    renderizarTabelaEventos();
    executarBuscaEmergencia(false);
}

function autoSelecionarResponsavelCheckin() {
    const idCrianca = parseInt(document.getElementById('checkin-crianca').value);
    const crianca = db.criancas.find(c => c.id_crianca === idCrianca);
    if (crianca) {
        document.getElementById('checkin-responsavel').value = crianca.id_responsavel_principal;
    }
}

// ==========================================================================
// ABA 1: EMERGÊNCIA (CONSULTA 1) & CHECK-IN / CHECK-OUT (CONSULTA 2)
// ==========================================================================
function executarBuscaEmergencia(logarSQL = false) {
    const termo = document.getElementById('busca-emergencia').value.trim();
    const container = document.getElementById('resultado-emergencia');

    if (!termo) {
        container.innerHTML = '<div style="font-size:0.85rem; color:var(--texto-suave);">Digite o nome de uma criança presente ou o número da pulseira para acionar o protocolo de emergência.</div>';
        return;
    }

    const termoLower = termo.toLowerCase();

    // Implementação exata da CONSULTA 1
    const resultados = db.presenca_espaco_kids
        .filter(p => p.status === 'PRESENTE')
        .map(p => {
            const c = db.criancas.find(item => item.id_crianca === p.id_crianca);
            const r = db.responsaveis.find(item => item.id_responsavel === c.id_responsavel_principal);
            return { p, c, r };
        })
        .filter(({ p, c }) =>
            c.nome.toLowerCase().includes(termoLower) ||
            (p.pulseira_identificacao && p.pulseira_identificacao.toLowerCase() === termoLower)
        );

    if (logarSQL) {
        const sql = `SELECT 
    c.nome AS nome_crianca,
    TIMESTAMPDIFF(YEAR, c.data_nascimento, CURDATE()) AS idade,
    c.alergias,
    c.necessidades_especiais,
    c.observacoes_medicas,
    r.nome AS nome_responsavel,
    r.telefone,
    p.pulseira_identificacao
FROM presenca_espaco_kids p
JOIN criancas c ON p.id_crianca = c.id_crianca
JOIN responsaveis r ON c.id_responsavel_principal = r.id_responsavel
WHERE (c.nome LIKE '%${termo}%' OR p.pulseira_identificacao = '${termo}')
  AND p.status = 'PRESENTE';`;
        registrarSQL('CONSULTA 1 (EMERGÊNCIA)', sql);
    }

    if (resultados.length === 0) {
        container.innerHTML = `<div style="padding:10px; background:#fff; border:1px dashed var(--borda); border-radius:6px; font-size:0.88rem;">Nenhuma criança com status <strong>PRESENTE</strong> encontrada para "<em>${termo}</em>".</div>`;
        return;
    }

    container.innerHTML = resultados.map(({ p, c, r }) => `
        <div class="alerta-box">
            <h4>
                <span> ${c.nome} (${calcularIdade(c.data_nascimento)} anos)</span>
                <span class="badge badge-laranja">Pulseira: ${p.pulseira_identificacao}</span>
            </h4>
            <div class="alerta-item"><strong>Tipo Sanguíneo:</strong> <span class="badge badge-alerta">${c.tipo_sanguineo || 'Não informado'}</span></div>
            <div class="alerta-item"><strong>Responsável Principal:</strong> ${r.nome} (${r.parentesco})</div>
            <div class="alerta-item"><strong>Telefone Emergência:</strong> <span style="font-size:1rem; font-weight:bold; color:var(--azul-primario);">${r.telefone}</span></div>
            <div class="alerta-destaque"> Alergias: ${c.alergias || 'Nenhuma registrada'}</div>
            <div class="alerta-item" style="margin-top:6px;"><strong>Necessidades Especiais:</strong> ${c.necessidades_especiais || 'Nenhuma'}</div>
            <div class="alerta-item"><strong>Obs. Médicas:</strong> ${c.observacoes_medicas || 'Nenhuma'}</div>
        </div>
    `).join('');
}

function registrarCheckin(event) {
    event.preventDefault();
    const id_evento = parseInt(document.getElementById('checkin-evento').value);
    const id_crianca = parseInt(document.getElementById('checkin-crianca').value);
    const id_responsavel_entrada = parseInt(document.getElementById('checkin-responsavel').value);
    const pulseira_identificacao = document.getElementById('checkin-pulseira').value.trim().toUpperCase();
    const observacoes_turno = document.getElementById('checkin-obs').value.trim();

    // Verifica se a criança já está presente no mesmo evento
    const jaPresente = db.presenca_espaco_kids.some(
        p => p.id_evento === id_evento && p.id_crianca === id_crianca && p.status === 'PRESENTE'
    );

    if (jaPresente) {
        mostrarToast('Atenção: Esta criança já está com status PRESENTE neste evento!');
        return;
    }

    const novoId = db.presenca_espaco_kids.length > 0
        ? Math.max(...db.presenca_espaco_kids.map(p => p.id_presenca)) + 1
        : 1;
    const data_hora_entrada = agoraSQL();

    const novoRegistro = {
        id_presenca: novoId,
        id_evento,
        id_crianca,
        id_responsavel_entrada,
        id_responsavel_saida: null,
        data_hora_entrada,
        data_hora_saida: null,
        status: 'PRESENTE',
        pulseira_identificacao,
        observacoes_turno
    };

    db.presenca_espaco_kids.push(novoRegistro);

    const sql = `INSERT INTO presenca_espaco_kids (id_evento, id_crianca, id_responsavel_entrada, data_hora_entrada, status, pulseira_identificacao, observacoes_turno)
VALUES (${id_evento}, ${id_crianca}, ${id_responsavel_entrada}, '${data_hora_entrada}', 'PRESENTE', ${escaparSQL(pulseira_identificacao)}, ${escaparSQL(observacoes_turno)});`;
    registrarSQL('INSERT CHECK-IN', sql);

    document.getElementById('checkin-pulseira').value = '';
    document.getElementById('checkin-obs').value = '';
    document.getElementById('filtro-evento-presenca').value = id_evento;

    salvarBanco();
    mostrarToast(`Check-in realizado! Pulseira ${pulseira_identificacao} vinculada.`);
}

function renderizarTabelaPresentes(logarSQL = false) {
    const idEvento = parseInt(document.getElementById('filtro-evento-presenca').value);
    const tbody = document.getElementById('tbody-presentes');

    if (!idEvento) {
        tbody.innerHTML = '<tr><td colspan="7">Nenhum evento selecionado.</td></tr>';
        return;
    }

    // Implementação exata da CONSULTA 2
    const presentes = db.presenca_espaco_kids
        .filter(p => p.id_evento === idEvento && p.status === 'PRESENTE')
        .sort((a, b) => b.data_hora_entrada.localeCompare(a.data_hora_entrada));

    if (logarSQL) {
        const sql = `SELECT 
    c.nome AS crianca,
    r.nome AS responsavel,
    r.telefone,
    p.pulseira_identificacao,
    p.data_hora_entrada
FROM presenca_espaco_kids p
JOIN criancas c ON p.id_crianca = c.id_crianca
JOIN responsaveis r ON c.id_responsavel_principal = r.id_responsavel
WHERE p.id_evento = ${idEvento} 
  AND p.status = 'PRESENTE'
ORDER BY p.data_hora_entrada DESC;`;
        registrarSQL('CONSULTA 2 (LISTA PRESENTES)', sql);
    }

    document.getElementById('badge-total-evento').textContent = `${presentes.length} presente(s)`;

    if (presentes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--texto-suave); padding:20px;">Nenhuma criança presente neste evento no momento.</td></tr>';
        return;
    }

    tbody.innerHTML = presentes.map(p => {
        const c = db.criancas.find(item => item.id_crianca === p.id_crianca);
        const rEntrada = db.responsaveis.find(item => item.id_responsavel === p.id_responsavel_entrada);
        const temAlerta = (c.alergias && c.alergias.toLowerCase() !== 'nenhuma') ||
                          (c.necessidades_especiais && c.necessidades_especiais.toLowerCase() !== 'nenhuma');

        return `
            <tr>
                <td><span class="badge badge-laranja">${p.pulseira_identificacao}</span></td>
                <td>
                    <strong>${c.nome}</strong><br>
                    <small style="color:var(--texto-suave);">${calcularIdade(c.data_nascimento)} anos • Sangue: ${c.tipo_sanguineo || 'N/I'}</small>
                </td>
                <td>
                    ${temAlerta
                        ? `<span class="badge badge-alerta"> ${c.alergias || c.necessidades_especiais}</span>`
                        : `<span class="badge badge-sucesso">Sem restrições</span>`
                    }
                </td>
                <td>${rEntrada ? rEntrada.nome : 'N/A'}</td>
                <td>${rEntrada ? rEntrada.telefone : 'N/A'}</td>
                <td>${p.data_hora_entrada}</td>
                <td>
                    <button class="btn btn-azul btn-sm" onclick="abrirModalCheckout(${p.id_presenca})"> Check-out</button>
                </td>
            </tr>
        `;
    }).join('');
}

function abrirModalCheckout(idPresenca) {
    const presenca = db.presenca_espaco_kids.find(p => p.id_presenca === idPresenca);
    if (!presenca) return;
    const crianca = db.criancas.find(c => c.id_crianca === presenca.id_crianca);

    document.getElementById('checkout-id-presenca').value = idPresenca;
    document.getElementById('checkout-info-crianca').innerHTML = `
        <strong>Criança:</strong> ${crianca.nome}<br>
        <strong>Pulseira:</strong> ${presenca.pulseira_identificacao} | <strong>Entrada:</strong> ${presenca.data_hora_entrada}
    `;
    document.getElementById('checkout-responsavel').value = presenca.id_responsavel_entrada;
    document.getElementById('checkout-obs').value = '';
    document.getElementById('modal-checkout').classList.add('open');
}

function fecharModalCheckout() {
    document.getElementById('modal-checkout').classList.remove('open');
}

function confirmarCheckout() {
    const idPresenca = parseInt(document.getElementById('checkout-id-presenca').value);
    const idRespSaida = parseInt(document.getElementById('checkout-responsavel').value);
    const obsSaida = document.getElementById('checkout-obs').value.trim();

    const presenca = db.presenca_espaco_kids.find(p => p.id_presenca === idPresenca);
    if (!presenca) return;

    const dataSaida = agoraSQL();
    presenca.id_responsavel_saida = idRespSaida;
    presenca.data_hora_saida = dataSaida;
    presenca.status = 'AUSENTE';
    if (obsSaida) {
        presenca.observacoes_turno = (presenca.observacoes_turno ? presenca.observacoes_turno + ' | Saída: ' : 'Saída: ') + obsSaida;
    }

    const sql = `UPDATE presenca_espaco_kids
SET id_responsavel_saida = ${idRespSaida},
    data_hora_saida = '${dataSaida}',
    status = 'AUSENTE',
    observacoes_turno = ${escaparSQL(presenca.observacoes_turno)}
WHERE id_presenca = ${idPresenca};`;
    registrarSQL('UPDATE CHECK-OUT', sql);

    fecharModalCheckout();
    salvarBanco();
    mostrarToast('Check-out registrado com sucesso! Status alterado para AUSENTE.');
}

// ==========================================================================
// ABA 2: RESPONSÁVEIS, E-MAILS (1FN) E TERMOS DE ADESÃO
// ==========================================================================
function adicionarCampoEmail() {
    const container = document.getElementById('lista-inputs-emails');
    const row = document.createElement('div');
    row.className = 'email-item-row';
    row.innerHTML = `
        <input type="email" class="input-email-resp" placeholder="outro@email.com" required>
        <button type="button" class="btn btn-outline btn-sm" onclick="this.parentElement.remove()">✕</button>
    `;
    container.appendChild(row);
}

function alternarHashTermo() {
    const tipo = document.getElementById('termo-tipo').value;
    const grupoHash = document.getElementById('grupo-hash');
    const inputHash = document.getElementById('termo-hash');

    if (tipo === 'DIGITAL') {
        grupoHash.style.display = 'block';
        inputHash.value = gerarHashSimulado(document.getElementById('resp-cpf').value || 'termo');
    } else {
        grupoHash.style.display = 'none';
        inputHash.value = '';
    }
}

function cadastrarResponsavel(event) {
    event.preventDefault();
    const cpf = document.getElementById('resp-cpf').value.trim();

    if (db.responsaveis.some(r => r.cpf === cpf)) {
        mostrarToast('Erro: Já existe um responsável cadastrado com este CPF (UNIQUE).');
        return;
    }

    const novoIdResp = db.responsaveis.length > 0
        ? Math.max(...db.responsaveis.map(r => r.id_responsavel)) + 1
        : 1;

    const novoResp = {
        id_responsavel: novoIdResp,
        nome: document.getElementById('resp-nome').value.trim(),
        cpf,
        telefone: document.getElementById('resp-telefone').value.trim(),
        parentesco: document.getElementById('resp-parentesco').value,
        logradouro: document.getElementById('resp-logradouro').value.trim(),
        numero: document.getElementById('resp-numero').value.trim(),
        bairro: document.getElementById('resp-bairro').value.trim(),
        cidade: document.getElementById('resp-cidade').value.trim(),
        uf: document.getElementById('resp-uf').value.trim().toUpperCase(),
        cep: document.getElementById('resp-cep').value.trim(),
        criado_em: agoraSQL()
    };

    db.responsaveis.push(novoResp);

    // Inserir E-mails (1FN Multivalorado)
    const inputsEmails = Array.from(document.querySelectorAll('.input-email-resp'));
    const emailsValidos = inputsEmails.map(i => i.value.trim()).filter(Boolean);
    let sqlEmails = '';

    emailsValidos.forEach(email => {
        const novoIdEmail = db.responsaveis_emails.length > 0
            ? Math.max(...db.responsaveis_emails.map(e => e.id_email)) + 1
            : 1;
        db.responsaveis_emails.push({
            id_email: novoIdEmail,
            id_responsavel: novoIdResp,
            email
        });
        sqlEmails += `\nINSERT INTO responsaveis_emails (id_responsavel, email) VALUES (${novoIdResp}, ${escaparSQL(email)});`;
    });

    // Inserir Termo de Adesão
    const tipoAssinatura = document.getElementById('termo-tipo').value;
    const hashDigital = tipoAssinatura === 'DIGITAL' ? gerarHashSimulado(cpf) : null;
    const termoAceito = document.getElementById('termo-aceito').checked;
    const novoIdTermo = db.termos_adesao.length > 0
        ? Math.max(...db.termos_adesao.map(t => t.id_termo)) + 1
        : 1;

    db.termos_adesao.push({
        id_termo: novoIdTermo,
        id_responsavel: novoIdResp,
        tipo_assinatura: tipoAssinatura,
        hash_assinatura_digital: hashDigital,
        termo_aceito: termoAceito,
        data_assinatura: agoraSQL()
    });

    const sqlCompleto = `-- 1. Inserção na tabela responsaveis
INSERT INTO responsaveis (nome, cpf, telefone, parentesco, logradouro, numero, bairro, cidade, uf, cep)
VALUES (${escaparSQL(novoResp.nome)}, ${escaparSQL(novoResp.cpf)}, ${escaparSQL(novoResp.telefone)}, ${escaparSQL(novoResp.parentesco)}, ${escaparSQL(novoResp.logradouro)}, ${escaparSQL(novoResp.numero)}, ${escaparSQL(novoResp.bairro)}, ${escaparSQL(novoResp.cidade)}, ${escaparSQL(novoResp.uf)}, ${escaparSQL(novoResp.cep)});
-- 2. Inserção dos e-mails (1FN)${sqlEmails}
-- 3. Registro do termo de adesão
INSERT INTO termos_adesao (id_responsavel, tipo_assinatura, hash_assinatura_digital, termo_aceito)
VALUES (${novoIdResp}, '${tipoAssinatura}', ${escaparSQL(hashDigital)}, ${termoAceito ? 'TRUE' : 'FALSE'});`;

    registrarSQL('INSERT RESPONSÁVEL + E-MAILS + TERMO', sqlCompleto);

    document.getElementById('form-responsavel').reset();
    document.getElementById('lista-inputs-emails').innerHTML = `
        <div class="email-item-row">
            <input type="email" class="input-email-resp" placeholder="principal@email.com" required>
        </div>
    `;
    alternarHashTermo();
    salvarBanco();
    mostrarToast('Responsável, e-mails e termo cadastrados com sucesso!');
}

function renderizarTabelaResponsaveis() {
    const tbody = document.getElementById('tbody-responsaveis');
    tbody.innerHTML = db.responsaveis.map(r => {
        const emails = db.responsaveis_emails.filter(e => e.id_responsavel === r.id_responsavel);
        const termo = db.termos_adesao.find(t => t.id_responsavel === r.id_responsavel);
        const enderecoFormatado = [r.logradouro, r.numero, r.bairro, r.cidade ? `${r.cidade}/${r.uf}` : '']
            .filter(Boolean).join(', ') || 'Não informado';

        return `
            <tr>
                <td>#${r.id_responsavel}</td>
                <td><strong>${r.nome}</strong><br><span class="badge badge-azul">${r.parentesco}</span></td>
                <td>${r.cpf}</td>
                <td>${r.telefone}</td>
                <td>${emails.map(e => `<div> ${e.email}</div>`).join('')}</td>
                <td><small>${enderecoFormatado}</small></td>
                <td>
                    ${termo ? `
                        <span class="badge badge-sucesso">✔ ${termo.tipo_assinatura}</span>
                        ${termo.hash_assinatura_digital ? `<br><small style="font-family:monospace; color:var(--texto-suave);">Hash: ${termo.hash_assinatura_digital.substring(0, 12)}...</small>` : ''}
                    ` : '<span class="badge badge-alerta">Pendente</span>'}
                </td>
            </tr>
        `;
    }).join('');
}

// ==========================================================================
// ABA 3: CRIANÇAS
// ==========================================================================
function cadastrarCrianca(event) {
    event.preventDefault();
    const novoId = db.criancas.length > 0
        ? Math.max(...db.criancas.map(c => c.id_crianca)) + 1
        : 1;

    const novaCrianca = {
        id_crianca: novoId,
        id_responsavel_principal: parseInt(document.getElementById('crianca-responsavel').value),
        nome: document.getElementById('crianca-nome').value.trim(),
        data_nascimento: document.getElementById('crianca-nascimento').value,
        tipo_sanguineo: document.getElementById('crianca-sangue').value,
        alergias: document.getElementById('crianca-alergias').value.trim(),
        necessidades_especiais: document.getElementById('crianca-necessidades').value.trim(),
        observacoes_medicas: document.getElementById('crianca-obs').value.trim(),
        criado_em: agoraSQL()
    };

    db.criancas.push(novaCrianca);

    const sql = `INSERT INTO criancas (id_responsavel_principal, nome, data_nascimento, tipo_sanguineo, alergias, necessidades_especiais, observacoes_medicas)
VALUES (${novaCrianca.id_responsavel_principal}, ${escaparSQL(novaCrianca.nome)}, '${novaCrianca.data_nascimento}', ${escaparSQL(novaCrianca.tipo_sanguineo)}, ${escaparSQL(novaCrianca.alergias)}, ${escaparSQL(novaCrianca.necessidades_especiais)}, ${escaparSQL(novaCrianca.observacoes_medicas)});`;
    registrarSQL('INSERT CRIANÇA', sql);

    document.getElementById('form-crianca').reset();
    salvarBanco();
    mostrarToast(`Criança "${novaCrianca.nome}" cadastrada!`);
}

function renderizarTabelaCriancas() {
    const tbody = document.getElementById('tbody-criancas');
    tbody.innerHTML = db.criancas.map(c => {
        const resp = db.responsaveis.find(r => r.id_responsavel === c.id_responsavel_principal);
        return `
            <tr>
                <td>#${c.id_crianca}</td>
                <td><strong>${c.nome}</strong></td>
                <td>${calcularIdade(c.data_nascimento)} anos <br><small style="color:var(--texto-suave);">(${c.data_nascimento})</small></td>
                <td><span class="badge badge-laranja">${c.tipo_sanguineo || 'N/I'}</span></td>
                <td>${resp ? `${resp.nome} (${resp.telefone})` : 'N/A'}</td>
                <td>
                    ${c.alergias ? `<div><span class="badge badge-alerta">Alergia:</span> ${c.alergias}</div>` : ''}
                    ${c.necessidades_especiais ? `<div><span class="badge badge-azul">Nec. Esp.:</span> ${c.necessidades_especiais}</div>` : ''}
                    ${c.observacoes_medicas ? `<small style="color:var(--texto-suave);">${c.observacoes_medicas}</small>` : ''}
                    ${!c.alergias && !c.necessidades_especiais && !c.observacoes_medicas ? '<span style="color:var(--texto-suave);">Nenhuma observação</span>' : ''}
                </td>
            </tr>
        `;
    }).join('');
}

// ==========================================================================
// ABA 4: EVENTOS
// ==========================================================================
function cadastrarEvento(event) {
    event.preventDefault();
    const novoId = db.eventos.length > 0
        ? Math.max(...db.eventos.map(e => e.id_evento)) + 1
        : 1;

    const novoEvento = {
        id_evento: novoId,
        nome_evento: document.getElementById('evento-nome').value.trim(),
        local: document.getElementById('evento-local').value.trim(),
        data_inicio: document.getElementById('evento-inicio').value,
        data_fim: document.getElementById('evento-fim').value
    };

    db.eventos.push(novoEvento);

    const sql = `INSERT INTO eventos (nome_evento, local, data_inicio, data_fim)
VALUES (${escaparSQL(novoEvento.nome_evento)}, ${escaparSQL(novoEvento.local)}, '${novoEvento.data_inicio.replace('T', ' ')}:00', '${novoEvento.data_fim.replace('T', ' ')}:00');`;
    registrarSQL('INSERT EVENTO', sql);

    document.getElementById('form-evento').reset();
    salvarBanco();
    mostrarToast(`Evento "${novoEvento.nome_evento}" criado com sucesso!`);
}

function renderizarTabelaEventos() {
    const tbody = document.getElementById('tbody-eventos');
    tbody.innerHTML = db.eventos.map(ev => `
        <tr>
            <td>#${ev.id_evento}</td>
            <td><strong>${ev.nome_evento}</strong></td>
            <td>${ev.local || 'Não definido'}</td>
            <td>${ev.data_inicio.replace('T', ' ')}</td>
            <td>${ev.data_fim.replace('T', ' ')}</td>
        </tr>
    `).join('');
}

// ==========================================================================
// EXPORTAÇÃO DO DUMP SQL COMPLETO DO ESTADO ATUAL
// ==========================================================================
function exportarDumpSQL() {
    let dump = `-- DUMP SQL GERADO PELO SISTEMA ESPAÇO KIDS (kidsDB)\n-- Data: ${agoraSQL()}\nUSE kidsDB;\n\n`;

    dump += `-- RESPONSÁVEIS\n`;
    db.responsaveis.forEach(r => {
        dump += `INSERT INTO responsaveis (id_responsavel, nome, cpf, telefone, parentesco, logradouro, numero, bairro, cidade, uf, cep) VALUES (${r.id_responsavel}, ${escaparSQL(r.nome)}, ${escaparSQL(r.cpf)}, ${escaparSQL(r.telefone)}, ${escaparSQL(r.parentesco)}, ${escaparSQL(r.logradouro)}, ${escaparSQL(r.numero)}, ${escaparSQL(r.bairro)}, ${escaparSQL(r.cidade)}, ${escaparSQL(r.uf)}, ${escaparSQL(r.cep)});\n`;
    });

    dump += `\n-- E-MAILS DOS RESPONSÁVEIS\n`;
    db.responsaveis_emails.forEach(e => {
        dump += `INSERT INTO responsaveis_emails (id_email, id_responsavel, email) VALUES (${e.id_email}, ${e.id_responsavel}, ${escaparSQL(e.email)});\n`;
    });

    dump += `\n-- TERMOS DE ADESÃO\n`;
    db.termos_adesao.forEach(t => {
        dump += `INSERT INTO termos_adesao (id_termo, id_responsavel, tipo_assinatura, hash_assinatura_digital, termo_aceito) VALUES (${t.id_termo}, ${t.id_responsavel}, '${t.tipo_assinatura}', ${escaparSQL(t.hash_assinatura_digital)}, ${t.termo_aceito ? 'TRUE' : 'FALSE'});\n`;
    });

    dump += `\n-- CRIANÇAS\n`;
    db.criancas.forEach(c => {
        dump += `INSERT INTO criancas (id_crianca, id_responsavel_principal, nome, data_nascimento, tipo_sanguineo, alergias, necessidades_especiais, observacoes_medicas) VALUES (${c.id_crianca}, ${c.id_responsavel_principal}, ${escaparSQL(c.nome)}, '${c.data_nascimento}', ${escaparSQL(c.tipo_sanguineo)}, ${escaparSQL(c.alergias)}, ${escaparSQL(c.necessidades_especiais)}, ${escaparSQL(c.observacoes_medicas)});\n`;
    });

    dump += `\n-- EVENTOS\n`;
    db.eventos.forEach(ev => {
        dump += `INSERT INTO eventos (id_evento, nome_evento, local, data_inicio, data_fim) VALUES (${ev.id_evento}, ${escaparSQL(ev.nome_evento)}, ${escaparSQL(ev.local)}, '${ev.data_inicio.replace('T', ' ')}:00', '${ev.data_fim.replace('T', ' ')}:00');\n`;
    });

    dump += `\n-- PRESENÇA ESPAÇO KIDS\n`;
    db.presenca_espaco_kids.forEach(p => {
        dump += `INSERT INTO presenca_espaco_kids (id_presenca, id_evento, id_crianca, id_responsavel_entrada, id_responsavel_saida, data_hora_entrada, data_hora_saida, status, pulseira_identificacao, observacoes_turno) VALUES (${p.id_presenca}, ${p.id_evento}, ${p.id_crianca}, ${p.id_responsavel_entrada}, ${p.id_responsavel_saida || 'NULL'}, '${p.data_hora_entrada}', ${escaparSQL(p.data_hora_saida)}, '${p.status}', ${escaparSQL(p.pulseira_identificacao)}, ${escaparSQL(p.observacoes_turno)});\n`;
    });

    const blob = new Blob([dump], { type: 'text/sql;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kidsDB_dump_${Date.now()}.sql`;
    a.click();
    URL.revokeObjectURL(url);

    registrarSQL('EXPORT DUMP SQL', '-- Arquivo .sql gerado e baixado com todos os registros atuais.');
    mostrarToast('Arquivo SQL exportado com sucesso!');
}

// Inicialização ao carregar a página
window.onload = function () {
    alternarHashTermo();
    atualizarTudo();
    registrarSQL('USE kidsDB', '-- Sistema conectado ao esquema relacional kidsDB (simulação localStorage).');
};