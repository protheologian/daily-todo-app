document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const dateDisplay = document.getElementById('date-display');
    const taskCount = document.getElementById('task-count');

    // Set current date in Korean format
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const today = new Date().toLocaleDateString('ko-KR', options);
    dateDisplay.textContent = today;

    // Load tasks from LocalStorage
    loadTasks();

    // Add task event
    addBtn.addEventListener('click', addTask);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    function addTask() {
        const text = todoInput.value.trim();
        if (text === '') return;

        const task = {
            id: Date.now(),
            text: text,
            completed: false
        };

        createTaskElement(task);
        saveTask(task);

        todoInput.value = '';
        updateCount();
    }

    function createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        li.innerHTML = `
            <span class="todo-content">${task.text}</span>
            <button class="delete-btn">
                <span class="material-icons-round">close</span>
            </button>
        `;

        // Toggle completion
        li.addEventListener('click', (e) => {
            if (e.target.closest('.delete-btn')) return;

            li.classList.toggle('completed');
            updateTaskStatus(task.id);
            updateCount();
        });

        // Delete task
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            li.style.opacity = '0';
            li.style.transform = 'translateX(20px)';
            setTimeout(() => {
                li.remove();
                deleteTask(task.id);
                updateCount();
            }, 300);
        });

        todoList.prepend(li);
    }

    function saveTask(task) {
        const tasks = getTasks();
        tasks.push(task);
        localStorage.setItem('dailyTodos', JSON.stringify(tasks));
    }

    function getTasks() {
        return JSON.parse(localStorage.getItem('dailyTodos')) || [];
    }

    function loadTasks() {
        const tasks = getTasks();
        tasks.forEach(task => createTaskElement(task));
        updateCount();
    }

    function updateTaskStatus(id) {
        const tasks = getTasks();
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex > -1) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            localStorage.setItem('dailyTodos', JSON.stringify(tasks));
        }
    }

    function deleteTask(id) {
        const tasks = getTasks();
        const newTasks = tasks.filter(t => t.id !== id);
        localStorage.setItem('dailyTodos', JSON.stringify(newTasks));
    }

    function updateCount() {
        const tasks = getTasks();
        const remaining = tasks.filter(t => !t.completed).length;
        taskCount.textContent = `남은 할 일: ${remaining}개`;
    }
});
