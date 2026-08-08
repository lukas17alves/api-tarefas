const API_URL = 'http://localhost:3000/tarefas';

let todasTarefas = [];
let filtroAtual = 'todas';
let busca = '';

const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const inputDescricao = document.getElementById('descricao');
const listaTarefas = document.getElementById('lista-tarefas');
const loading = document.getElementById('loading');
const mensagemVazia = document.getElementById('vazio');
const search = document.getElementById('search');
const status = document.getElementById('status');
const sectionTitle = document.getElementById('section-title');
const taskCount = document.getElementById('task-count');

function mostrarToast(mensagem, tipo = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    const icone = tipo === 'success' ? '✅' : '❌';
    toast.innerHTML = `<span>${icone}</span><span>${mensagem}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

async function carregarTarefas() {
    try {
        loading.style.display = 'block';
        const resposta = await fetch(API_URL);
        todasTarefas = await resposta.json();
        
        loading.style.display = 'none';
        status.querySelector('span:last-child').textContent = 'Conectado';
        status.querySelector('.status-dot').style.background = '#10b981';
        status.querySelector('.status-dot').style.boxShadow = '0 0 8px #10b981';
        
        atualizarContadores();
        renderizarTarefas();
    } catch (erro) {
        console.error('Erro:', erro);
        loading.style.display = 'none';
        status.querySelector('span:last-child').textContent = 'Desconectado';
        status.querySelector('.status-dot').style.background = '#ef4444';
        status.querySelector('.status-dot').style.boxShadow = '0 0 8px #ef4444';
        mostrarToast('Erro ao conectar com a API', 'error');
    }
}

function atualizarContadores() {
    const todas = todasTarefas.length;
    const concluidas = todasTarefas.filter(t => t.concluida).length;
    const pendentes = todas - concluidas;
    
    document.getElementById('count-todas').textContent = todas;
    document.getElementById('count-pendentes').textContent = pendentes;
    document.getElementById('count-concluidas').textContent = concluidas;
    
    const progresso = todas === 0 ? 0 : Math.round((concluidas / todas) * 100);
    document.getElementById('progress-text').textContent = progresso + '%';
}

function renderizarTarefas() {
    let tarefasFiltradas = [...todasTarefas];
    
    if (filtroAtual === 'pendentes') {
        tarefasFiltradas = tarefasFiltradas.filter(t => !t.concluida);
    } else if (filtroAtual === 'concluidas') {
        tarefasFiltradas = tarefasFiltradas.filter(t => t.concluida);
    }
    
    if (busca.trim()) {
        const termo = busca.toLowerCase();
        tarefasFiltradas = tarefasFiltradas.filter(t => 
            t.titulo.toLowerCase().includes(termo) ||
            (t.descricao && t.descricao.toLowerCase().includes(termo))
        );
    }
    
    const titulos = {
        'todas': 'Todas as Tarefas',
        'pendentes': 'Tarefas Pendentes',
        'concluidas': 'Tarefas Concluídas'
    };
    sectionTitle.textContent = titulos[filtroAtual];
    taskCount.textContent = `${tarefasFiltradas.length} ${tarefasFiltradas.length === 1 ? 'tarefa' : 'tarefas'}`;
    
    if (tarefasFiltradas.length === 0) {
        mensagemVazia.style.display = 'block';
        listaTarefas.innerHTML = '';
        return;
    }
    
    mensagemVazia.style.display = 'none';
    listaTarefas.innerHTML = '';
    
    tarefasFiltradas.forEach(tarefa => {
        const li = document.createElement('li');
        li.className = 'tarefa-item' + (tarefa.concluida ? ' concluida' : '');
        
        const data = new Date(tarefa.criadaEm);
        const dataFormatada = data.toLocaleDateString('pt-BR', { 
            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' 
        });
        
        li.innerHTML = `
            <div class="checkbox" onclick="alternarTarefa('${tarefa._id}', ${!tarefa.concluida})">
                ${tarefa.concluida ? '✓' : ''}
            </div>
            <div class="tarefa-conteudo">
                <div class="tarefa-titulo">${escapeHtml(tarefa.titulo)}</div>
                ${tarefa.descricao ? `<div class="tarefa-descricao">${escapeHtml(tarefa.descricao)}</div>` : ''}
                <div class="tarefa-data">📅 ${dataFormatada}</div>
            </div>
            <div class="tarefa-acoes">
                <button class="btn-icon btn-edit" onclick="abrirEdicao('${tarefa._id}')" title="Editar">✏️</button>
                <button class="btn-icon btn-delete" onclick="deletarTarefa('${tarefa._id}')" title="Deletar">🗑️</button>
            </div>
        `;
        
        listaTarefas.appendChild(li);
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const titulo = inputTitulo.value.trim();
    const descricao = inputDescricao.value.trim();
    
    if (!titulo) return;
    
    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, descricao })
        });
        
        if (resposta.ok) {
            inputTitulo.value = '';
            inputDescricao.value = '';
            inputTitulo.focus();
            carregarTarefas();
            mostrarToast('Tarefa adicionada!');
        }
    } catch (erro) {
        mostrarToast('Erro ao adicionar', 'error');
    }
});

async function alternarTarefa(id, concluida) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ concluida })
        });
        carregarTarefas();
        mostrarToast(concluida ? 'Tarefa concluída! 🎉' : 'Tarefa reaberta');
    } catch (erro) {
        mostrarToast('Erro ao atualizar', 'error');
    }
}

async function deletarTarefa(id) {
    if (!confirm('Tem certeza que quer deletar?')) return;
    
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        carregarTarefas();
        mostrarToast('Tarefa deletada');
    } catch (erro) {
        mostrarToast('Erro ao deletar', 'error');
    }
}

async function abrirEdicao(id) {
    const tarefa = todasTarefas.find(t => t._id === id);
    if (!tarefa) return;
    
    const novoTitulo = prompt('Editar título:', tarefa.titulo);
    if (novoTitulo === null) return;
    
    const novaDescricao = prompt('Editar descrição:', tarefa.descricao || '');
    if (novaDescricao === null) return;
    
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                titulo: novoTitulo.trim() || tarefa.titulo, 
                descricao: novaDescricao.trim() 
            })
        });
        carregarTarefas();
        mostrarToast('Tarefa atualizada!');
    } catch (erro) {
        mostrarToast('Erro ao atualizar', 'error');
    }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroAtual = btn.dataset.filter;
        renderizarTarefas();
    });
});

search.addEventListener('input', (e) => {
    busca = e.target.value;
    renderizarTarefas();
});

carregarTarefas();
setInterval(carregarTarefas, 30000);