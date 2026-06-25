const todoListElement = document.getElementById('todo-list');
const addTodoButton = document.getElementById('add-todo');
const titleInput = document.getElementById('todo-title');
const descInput = document.getElementById('todo-desc');
const descriptionPanel = document.getElementById('description-panel');
const descriptionText = document.getElementById('description-text');

const todos = [
  { id: 1, title: 'todo1', description: '這是第一個 todo 的描述。', checked: false },
  { id: 2, title: 'todo2', description: '這是第二個 todo 的描述。', checked: false },
];
let nextTodoId = 3;
let selectedTodoId = null;

function renderTodos() {
  todoListElement.innerHTML = '';

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = 'todo-item';
    item.setAttribute('data-id', todo.id);

    const checkWrapper = document.createElement('div');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.checked;
    checkbox.addEventListener('click', (event) => {
      event.stopPropagation();
      todo.checked = checkbox.checked;
    });
    checkWrapper.appendChild(checkbox);

    const title = document.createElement('p');
    title.className = 'todo-title';
    title.textContent = todo.title;

    const actions = document.createElement('div');
    actions.className = 'todo-actions';
    const removeButton = document.createElement('button');
    removeButton.className = 'delete-button';
    removeButton.textContent = '刪除';
    removeButton.addEventListener('click', (event) => {
      event.stopPropagation();
      removeTodo(todo.id);
    });
    actions.appendChild(removeButton);

    item.appendChild(checkWrapper);
    item.appendChild(title);
    item.appendChild(actions);

    item.addEventListener('click', () => {
      selectedTodoId = todo.id;
      showDescription(todo.description);
    });

    todoListElement.appendChild(item);
  });
}

function addTodo() {
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) {
    titleInput.focus();
    return;
  }

  todos.push({
    id: nextTodoId++,
    title,
    description: description || '這個 todo 尚未填寫描述。',
    checked: false,
  });

  titleInput.value = '';
  descInput.value = '';
  renderTodos();
}

function removeTodo(id) {
  const index = todos.findIndex((item) => item.id === id);
  if (index === -1) {
    return;
  }

  todos.splice(index, 1);
  if (selectedTodoId === id) {
    selectedTodoId = null;
    hideDescription();
  }
  renderTodos();
}

function showDescription(text) {
  descriptionText.textContent = text;
  descriptionPanel.classList.remove('hidden');
}

function hideDescription() {
  descriptionPanel.classList.add('hidden');
  descriptionText.textContent = '';
}

addTodoButton.addEventListener('click', addTodo);

titleInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTodo();
  }
});

renderTodos();
