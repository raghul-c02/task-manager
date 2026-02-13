const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');

// Load all tasks from backend
function loadTasks() {
    fetch('/tasks')
        .then(res => res.json())
        .then(data => {
            list.innerHTML = '';
            data.forEach(task => addTaskToPage(task));
        });
}

// Add a task to the page
function addTaskToPage(task) {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;

    const span = document.createElement('span');
    span.textContent = task.title;
    if (task.completed) span.classList.add('completed');

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';

    // Toggle task complete
    checkbox.addEventListener('change', () => {
        fetch(`/tasks/${task.id}`, { method: 'PUT' })
            .then(() => loadTasks());
    });

    // Delete task
    delBtn.addEventListener('click', () => {
        fetch(`/tasks/${task.id}`, { method: 'DELETE' })
            .then(() => loadTasks());
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);

    list.appendChild(li);
}

// Add new task via form
form.addEventListener('submit', function(e) {
    e.preventDefault();

    fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: input.value })
    })
    .then(() => {
        input.value = '';
        loadTasks();
    });
});

// Initial load
loadTasks();
