let tasksData = JSON.parse(localStorage.getItem('tasksData')) || [];

const container = document.querySelector('.tasks-container-js');

let isEditing = false;
let editingIndex = null;

function searchTasks() {
  if (isEditing) {
    cancelEdit();
    return;
  }
  loadTasksData();
}

function resetEditState() {
  isEditing = false;
  editingIndex = null;

  document.querySelector('.date-input-js').value = '';
  document.querySelector('.time-input-js').value = '';
  document.querySelector('.task-input-js').value = '';
}

function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function addTask() {
  if (isEditing) {
    return;
  }

  const dateValue = document.querySelector('.date-input-js').value;
  const date = new Date(dateValue);
  const formatDate = date.toLocaleString('en-US', {
    day: 'numeric',
    month: 'long',
  });
  const time = document.querySelector('.time-input-js').value;
  const task = document.querySelector('.task-input-js').value;

  if (!task || !formatDate || !time) {
    return;
  }

  tasksData.push({
    taskName: task,
    taskDate: formatDate,
    taskTime: time,
    done: false
  });

  resetEditState();

  saveToStorage();
  loadTasksData();
}

function removeTask(index) {
  if (isEditing && editingIndex === index) {
    cancelEdit();
    return;
  }

  resetEditState();
  tasksData.splice(index, 1);
  saveToStorage();
  loadTasksData();
}

function cancelEdit() {
  resetEditState();

  loadTasksData();
}

function removeAll() {
  resetEditState();
  tasksData = [];
  saveToStorage();
  loadTasksData();
}

function editTask(index) {
  const editButton = document.querySelector(`.edit-button-js-${index}`);
  const cancelButton = document.querySelector(`.remove-button-js-${index}`);

  if (editButton.innerHTML === 'Edit') {
    if (isEditing === true) {
      return;
    }
    editButton.innerHTML = 'Save';
    cancelButton.innerHTML = 'Cancel';
    isEditing = true;
    editingIndex = index;
    document.querySelector('.task-input-js').value = tasksData[index].taskName;

  } else if (editButton.innerHTML === 'Save') {
    let dateValue = document.querySelector('.date-input-js').value;
    const date = new Date(dateValue);
    let formatDate = date.toLocaleString('en-US', {
      day: 'numeric',
      month: 'long',
    });
    let time = document.querySelector('.time-input-js').value;
    let task = document.querySelector('.task-input-js').value;

    if (!task) {
      task = tasksData[index].taskName;
    }
    if (!time) {
      time = tasksData[index].taskTime;
    }
    if (!dateValue) {
      formatDate = tasksData[index].taskDate;
    }

    tasksData[index] = {
      taskName: task,
      taskDate: formatDate,
      taskTime: time,
      done: tasksData[index].done
    }

    resetEditState();
    saveToStorage();
    loadTasksData();
  }
}

function toggleDone(index) {
  tasksData[index].done = !tasksData[index].done;

  resetEditState();
  saveToStorage();
  loadTasksData();
}

function loadTasksData() {
  const searchText = document.querySelector('.search-input-js').value.trim().toLowerCase();
  let html = '';
  tasksData.forEach((taskData, index) => {
    if (!taskData.taskName.toLowerCase().includes(searchText)) {
      return;
    }

    html += `
      <div class='task-container ${taskData.done ? 'done' : ''}'>
        <div class='task-text-container'>
          <input class="text-checkbox" type="checkbox" onchange="toggleDone(${index})" ${taskData.done ? 'checked' : ''}>
          <div class='task-name'>${escapeHTML(taskData.taskName)}</div>
          <div class='task-date'>${escapeHTML(taskData.taskDate)}</div>
          <div class='task-time'>${escapeHTML(taskData.taskTime)}</div>
        </div>
        <div class='task-button-container'>
          <button onClick='editTask(${index})' class='edit-button edit-button-js-${index}' ${taskData.done ? 'disabled' : ''}>Edit</button>
          <button onClick='removeTask(${index})' class='remove-button remove-button-js-${index}' ${taskData.done ? 'disabled' : ''}>Remove</button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function saveToStorage() {
  localStorage.setItem('tasksData', JSON.stringify(tasksData));
}

function updateDarkModeButton(isDarkMode) {
  const darkModeButton = document.querySelector('.dark-mode-button');
  darkModeButton.innerHTML = isDarkMode ? 'Light Mode' : 'Dark Mode';
  darkModeButton.classList.toggle('dark-mode-button-active', isDarkMode);
}

function toggleDarkMode() {
  document.body.classList.toggle('dark');
  const isDarkMode = document.body.classList.contains('dark');
  localStorage.setItem('darkMode', isDarkMode);
  updateDarkModeButton(isDarkMode);
}

if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark');
  const isDarkMode = document.body.classList.contains('dark');
  updateDarkModeButton(isDarkMode);
}

loadTasksData();