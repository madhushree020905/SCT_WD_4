// Elements
const taskInput = document.getElementById('task-input');
const taskDateTime = document.getElementById('task-datetime');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Display tasks
function displayTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <span>${task.text}${task.dateTime ? ' - '+task.dateTime : ''}</span>
      <div>
        <button class="edit-btn" onclick="editTask(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// Add task
addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  const dateTime = taskDateTime.value;
  if(!text) return;
  tasks.push({text,dateTime,completed:false});
  localStorage.setItem('tasks', JSON.stringify(tasks));
  taskInput.value = '';
  taskDateTime.value = '';
  displayTasks();
});

// Edit task
function editTask(index){
  const newText = prompt('Edit task:', tasks[index].text);
  if(newText && newText.trim() !== ''){
    tasks[index].text = newText.trim();
    localStorage.setItem('tasks', JSON.stringify(tasks));
    displayTasks();
  }
}

// Delete task
function deleteTask(index){
  tasks.splice(index,1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  displayTasks();
}

// Load tasks
displayTasks();

// Sakura petals animation
const petalsContainer = document.querySelector('.petals');
const petalSVG = `<svg viewBox="0 0 64 64">
  <path d="M32 0 C36 10, 50 10, 54 20 C50 30, 36 30, 32 40 C28 30, 14 30, 10 20 C14 10, 28 10, 32 0 Z"/>
</svg>`;

for(let i=0; i<30; i++){
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = Math.random()*100 + 'vw';
  petal.style.animationDuration = (5 + Math.random()*5)+'s';
  petal.style.animationDelay = (Math.random()*5)+'s';
  const sway = 10 + Math.random()*20; // sway amount
  petal.style.setProperty('--sway', sway + 'px');
  petal.innerHTML = petalSVG;
  petalsContainer.appendChild(petal);
}
