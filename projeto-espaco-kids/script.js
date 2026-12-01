const API_URL = 'http://localhost:3000/api';

let db = {
    responsaveis: [],
    responsaveis_emails: [],
    termos_adesao: [],
    criancas: [],
    eventos: [],
    presenca_espaco_kids: []
};

// Carrega os dados reais do MySQL
async function carregarBancoDoServidor() {
    try {
        const res = await fetch(`${API_URL}/dados`);
        db = await res.json();
        // Normaliza formato de datas vindas do MySQL para compatibilidade com a interface
        db.criancas.forEach(c => {
            if (c.data_nascimento) c.data_nascimento = c.data_nascimento.split('T')[0];
        });
        atualizarTudo();
    } catch (erro) {
        console.error('Erro ao conectar ao servidor Node.js:', erro);
        mostrarToast('Erro ao conectar com o servidor Node.js!');
    }
}

// Substitui cadastrarResponsavel
async function cadastrarResponsavel(event) {
    event.preventDefault();
    const cpf = document.getElementById('resp-cpf').value.trim();
    const emails = Array.from(document.querySelectorAll('.input-email-resp')).map(i => i.value.trim()).filter(Boolean);
    const tipo_assinatura = document.getElementById('termo-tipo').value;

    const payload = {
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
        emails,
        tipo_assinatura,
        hash_assinatura_digital: tipo_assinatura === 'DIGITAL' ? gerarHashSimulado(cpf) : null,
        termo_aceito: document.getElementById('termo-aceito').checked
    };

    const res = await fetch(`${API_URL}/responsaveis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) return mostrarToast(data.erro);

    document.getElementById('form-responsavel').reset();
    alternarHashTermo();
    mostrarToast(data.mensagem);
    await carregarBancoDoServidor();
}

// Substitui cadastrarCrianca
async function cadastrarCrianca(event) {
    event.preventDefault();
    const payload = {
        id_responsavel_principal: parseInt(document.getElementById('crianca-responsavel').value),
        nome: document.getElementById('crianca-nome').value.trim(),
        data_nascimento: document.getElementById('crianca-nascimento').value,
        tipo_sanguineo: document.getElementById('crianca-sangue').value,
        alergias: document.getElementById('crianca-alergias').value.trim(),
        necessidades_especiais: document.getElementById('crianca-necessidades').value.trim(),
        observacoes_medicas: document.getElementById('crianca-obs').value.trim()
    };

    const res = await fetch(`${API_URL}/criancas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) return mostrarToast(data.erro);

    document.getElementById('form-crianca').reset();
    mostrarToast(data.mensagem);
    await carregarBancoDoServidor();
}

// Substitui cadastrarEvento
async function cadastrarEvento(event) {
    event.preventDefault();
    const payload = {
        nome_evento: document.getElementById('evento-nome').value.trim(),
        local: document.getElementById('evento-local').value.trim(),
        data_inicio: document.getElementById('evento-inicio').value,
        data_fim: document.getElementById('evento-fim').value
    };

    const res = await fetch(`${API_URL}/eventos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) return mostrarToast(data.erro);

    document.getElementById('form-evento').reset();
    mostrarToast(data.mensagem);
    await carregarBancoDoServidor();
}

// Substitui registrarCheckin
async function registrarCheckin(event) {
    event.preventDefault();
    const payload = {
        id_evento: parseInt(document.getElementById('checkin-evento').value),
        id_crianca: parseInt(document.getElementById('checkin-crianca').value),
        id_responsavel_entrada: parseInt(document.getElementById('checkin-responsavel').value),
        pulseira_identificacao: document.getElementById('checkin-pulseira').value.trim().toUpperCase(),
        observacoes_turno: document.getElementById('checkin-obs').value.trim()
    };

    const res = await fetch(`${API_URL}/checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) return mostrarToast(data.erro);

    document.getElementById('checkin-pulseira').value = '';
    document.getElementById('checkin-obs').value = '';
    mostrarToast(data.mensagem);
    await carregarBancoDoServidor();
}

// Substitui confirmarCheckout
async function confirmarCheckout() {
    const idPresenca = parseInt(document.getElementById('checkout-id-presenca').value);
    const idRespSaida = parseInt(document.getElementById('checkout-responsavel').value);
    const obsSaida = document.getElementById('checkout-obs').value.trim();

    const presenca = db.presenca_espaco_kids.find(p => p.id_presenca === idPresenca);
    const obsFinal = obsSaida
        ? (presenca.observacoes_turno ? `${presenca.observacoes_turno} | Saída: ${obsSaida}` : `Saída: ${obsSaida}`)
        : presenca.observacoes_turno;

    const res = await fetch(`${API_URL}/checkout/${idPresenca}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            id_responsavel_saida: idRespSaida,
            observacoes_turno: obsFinal
        })
    });
    const data = await res.json();

    if (!res.ok) return mostrarToast(data.erro);

    fecharModalCheckout();
    mostrarToast(data.mensagem);
    await carregarBancoDoServidor();
}

// Na inicialização da página, chame carregarBancoDoServidor():
window.onload = function () {
    alternarHashTermo();
    carregarBancoDoServidor();
};