let tasks = [];

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Function to add a task
function addTask() {
  if (!taskInput.value.trim()) {
    return alert('Task cannot be empty!!');
  }

  tasks.push({ title: taskInput.value, completed: false });
  taskInput.value = '';
  renderTasks();
}

// Function to display all tasks
function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';

    // Task title
    const taskTitle = document.createElement('span');
    taskTitle.textContent = task.title;
    if (task.completed) {
      taskTitle.classList.add('completed');
    }

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Done';
    completeBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    };

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit';
    editBtn.onclick = () => {
      const newTitle = prompt('Edit your task:', task.title);
      if (newTitle && newTitle.trim()) {
        tasks[index].title = newTitle.trim();
        renderTasks();
      }
    };

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete';
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
    };

    // Add all to the task item
    taskItem.appendChild(taskTitle);
    taskItem.appendChild(completeBtn);
    taskItem.appendChild(editBtn);
    taskItem.appendChild(deleteBtn);

    taskList.appendChild(taskItem);
  });
}
