// ================================
// BUSCANDO ELEMENTOS DO DOM
// ================================

// entrada de tarefa
const taskInput = document.getElementById('taskInput');

// botão de adicionar tarefa
const addTaskBtn = document.getElementById('addTaskButton');

// lista de tarefas
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

// essa variável vai armazenar todas as tarefas (cada tarefa é { text, completed })
let tasks = [];

// ================================
// LOCAL STORAGE
// ================================

// Função para SALVAR as tarefas no navegador
function saveTasks() {
    // Converte o array em texto (JSON)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Função para CARREGAR as tarefas salvas
function loadTasks() {
    // Busca as tarefas salvas
    const storedTasks = localStorage.getItem('tasks');

    // Se existir algo salvo
    if (storedTasks) {
        // Converte o texto de volta para array
        try {
            tasks = JSON.parse(storedTasks);
        } catch (e) {
            tasks = [];
        }
    }
}

// Carrega as tarefas assim que a página abre
loadTasks();

// ================================
// EVENTO DE CLIQUE (ADICIONAR)
// ================================

// Ler o valor do input (ENTRADA da tarefa)
addTaskBtn.addEventListener('click', () => {

    // Remove espaços extras antes/depois do texto
    const taskText = taskInput.value.trim();

    // Validação: não permitir tarefa vazia
    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    // Adiciona a tarefa no array (agora como objeto com estado)
    tasks.push({ text: taskText, completed: false });

    // Salva no LocalStorage
    saveTasks();

    // Limpa o input
    taskInput.value = '';

    // Atualiza a lista na tela
    renderTasks();
});

// ================================
// FUNÇÃO DE RENDERIZAÇÃO
// ================================

// Função para mostrar as tarefas na tela
function renderTasks() {

    // Limpa a lista antes de renderizar
    taskList.innerHTML = '';

    // Percorre o array de tarefas
    tasks.forEach((task, index) => {

        const li = document.createElement('li');

        // Botão de checkmark
        const checkBtn = document.createElement('button');
        checkBtn.className = 'check-btn';
        checkBtn.innerHTML = task.completed ? '✓' : '';
        checkBtn.title = task.completed ? 'Marcar como não concluída' : 'Marcar como concluída';
        if (task.completed) checkBtn.classList.add('completed');
        checkBtn.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // Texto da tarefa
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;
        if (task.completed) span.classList.add('completed');

        // Criando o botão para excluir a tarefa
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Excluir';

        // Evento de clique para excluir
        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        li.appendChild(checkBtn);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// ================================
// REMOVER TAREFA
// ================================

function removeTask(index) {

    // Remove a tarefa do array
    tasks.splice(index, 1);

    // Atualiza o LocalStorage
    saveTasks();

    // Atualiza a tela
    renderTasks();
}

// Renderiza inicialmente
renderTasks();