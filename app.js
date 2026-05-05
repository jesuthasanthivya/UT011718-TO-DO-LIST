
let Tasks = JSON.parse(localStorage.getItem('StudentTask')) || [];
let currentfilter = 'all'; // FIX: must match filter values

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const tasklist = document.getElementById('tasklist');
const filterbtns = document.querySelectorAll('.filter-btn');
const taskcount = document.getElementById('taskcount');
const clearData = document.getElementById('addClear');



// save to local storage
const saveTasks = () => {
    localStorage.setItem('StudentTask', JSON.stringify(Tasks));
};


//renderTask
const renderTask = () => {
    tasklist.innerHTML = '';

    let filteredTask = Tasks;

    if (currentfilter === 'pending') {
        filteredTask = Tasks.filter(task => !task.completed);
    } else if (currentfilter === 'completed') {
        filteredTask = Tasks.filter(task => task.completed);
    }

    filteredTask.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
            <span class="task-text" data-id="${task.id}">${task.text}</span>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        tasklist.appendChild(li);
    });

    //task counter
    const remainingTasks = Tasks.filter(task => !task.completed).length;
    taskcount.textContent = `${remainingTasks} task${remainingTasks !== 1 ? 's' : ''} left`;
};

     

// Add Task
const AddTask = () => {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('please enter a task!');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        
    };

    Tasks.push(newTask);
    saveTasks();
    taskInput.value = '';
    renderTask();
};

// Toggle + Delete
tasklist.addEventListener('click', (e) => {
    const id = Number(e.target.dataset.id);

    // toggle
    if (e.target.type === 'checkbox' || e.target.classList.contains('task-text')) {
        Tasks = Tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTask();
    }

    // delete (FIX: classList)
    if (e.target.classList.contains('delete-btn')) {
        Tasks = Tasks.filter(task => task.id !== id);
        saveTasks();
        renderTask();
    }
});

// clear all
clearData.addEventListener('click', () => {
    Tasks = [];
    saveTasks();
    renderTask();
});

//  Filter buttons 
filterbtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterbtns.forEach(b => b.classList.remove('active')); // FIX
        btn.classList.add('active'); // FIX

        currentfilter = btn.dataset.filter.toLowerCase(); // FIX important
        renderTask();
    });
});

// events
addBtn.addEventListener('click', AddTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') AddTask();
});

// initial render
renderTask();

