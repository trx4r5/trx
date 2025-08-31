const tasks = [];

const task_input = document.querySelector('#task-input');
const task_add = document.querySelector('#add-button');
const task_list = document.querySelector('#task-list');
const task_complete = document.querySelector('#clear-completed');
const task_count = document.querySelector('#tasks-counter');
const filter_buttons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

task_add.addEventListener('click', addTask);
task_input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        addTask(e);
    }
});
task_complete.addEventListener('click', clearCompleted);
filter_buttons.forEach(button => {
    button.addEventListener('click', () => {
        filter_buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});

function addTask(e) {
    e.preventDefault();
    const get_input_val = task_input.value.trim();
    if (get_input_val) {
        const data = {
            id: crypto.randomUUID(),
            text: get_input_val,
            completed: false
        };
        tasks.push(data);
        task_input.value = '';
        renderTasks();
    } else {
        alert('Please enter a task');
    }
}

function renderTasks() {
    task_list.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const task_item = document.createElement('li');
        task_item.className = 'task-item';
        if (task.completed) task_item.classList.add('completed');

        task_item.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text">${task.text}</span>
            <button class="delete-btn">x</button>
        `;

        // Checkbox toggle
        const checkbox = task_item.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            task.completed = !task.completed;
            renderTasks();
        });

        // Delete button
        const deleteBtn = task_item.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            const index = tasks.findIndex(t => t.id === task.id);
            if (index !== -1) tasks.splice(index, 1);
            renderTasks();
        });

        task_list.appendChild(task_item);
    });

    updateTaskCounter();
}

function clearCompleted() {
    for (let i = tasks.length - 1; i >= 0; i--) {
        if (tasks[i].completed) {
            tasks.splice(i, 1);
        }
    }
    renderTasks();
}

function updateTaskCounter() {
    const activeTasks = tasks.filter(t => !t.completed).length;
    task_count.textContent = `${activeTasks} task${activeTasks !== 1 ? 's' : ''} left`;
}
