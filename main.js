const elForm = document.querySelector(".form")
const elInput = document.querySelector(".input")
const elList = document.querySelector(".list")

let todos = JSON.parse(localStorage.getItem("todos")) || []

// localStorage ga saqlash uchun alohida funksiya
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

elForm.addEventListener('submit', (event) =>{
  event.preventDefault()

  const InputValue = elInput.value.trim();

  // bo'sh yoki faqat probel yozilgan bo'lsa qo'shmaymiz
  if (InputValue === "") {
    return;
  }

  const task = {
    id: Date.now(),
    title: InputValue,
    isCompleted: false,
  };

  todos.push(task);
  saveTodos();
  renderTodos(todos);
  elInput.value = null;
});

//render todos

function renderTodos(arr) {
  // eski listni tozalab olamiz
  elList.innerHTML = null;

  arr.forEach((item) => {
    const newBox = document.createElement('div');
    const newLeft = document.createElement('div');
    const newRight = document.createElement('div');
    const newCheckbox = document.createElement('input');
    const newTitle = document.createElement('h4');
    const newEditBtn = document.createElement('button');
    const newBtn = document.createElement('button');

    newBox.setAttribute('class', 'box');
    newLeft.setAttribute('class', 'left-box');
    newRight.setAttribute('class', 'right-box');
    newCheckbox.setAttribute('class', 'checkbox');
    newTitle.setAttribute('class', 'new-title');
    newEditBtn.setAttribute('class', 'edit-btn');
    newBtn.setAttribute('class', 'delete-btn');

    newCheckbox.dataset.newCheckbox = item.id;
    newEditBtn.dataset.editBtn = item.id;
    newBtn.dataset.deleteBtn = item.id;

    newCheckbox.checked = item.isCompleted;

    newCheckbox.type = 'checkbox';
    newTitle.textContent = item.title;
    newEditBtn.textContent = 'Edit';
    newBtn.textContent = 'Delete';

    if (item.isCompleted) {
      newBox.classList.add('disabled');
      newBtn.disabled = true;
      newEditBtn.disabled = true;
    }

    newLeft.append(newCheckbox, newTitle);
    newRight.append(newEditBtn, newBtn);
    newBox.append(newLeft, newRight);
    elList.append(newBox);
  })
}

// sahifa ochilganda (yoki refresh qilinganda) saqlangan todolarni chiqaramiz
renderTodos(todos);

// checkbox bosilganda
elList.addEventListener('change', (evt) => {
  if (evt.target.dataset.newCheckbox) {
    const id = Number(evt.target.dataset.newCheckbox);
    const todo = todos.find((item) => item.id === id);

    todo.isCompleted = evt.target.checked;
    saveTodos();
    renderTodos(todos);
  }
})

// delete va edit tugmalari bosilganda
elList.addEventListener('click', (evt) => {

  // DELETE
  if (evt.target.dataset.deleteBtn) {
    const id = Number(evt.target.dataset.deleteBtn);

    todos = todos.filter((item) => item.id !== id);
    saveTodos();
    renderTodos(todos);
  }

  // EDIT
  if (evt.target.dataset.editBtn) {
    const id = Number(evt.target.dataset.editBtn);
    const box = evt.target.closest('.box');
    const leftBox = box.querySelector('.left-box');
    const oldInput = box.querySelector('.edit-input');

    if (oldInput === null) {
      // input hali yo'q — title yonida input chiqaramiz
      const title = box.querySelector('.new-title');
      const editInput = document.createElement('input');

      editInput.setAttribute('class', 'edit-input');
      editInput.type = 'text';
      editInput.value = title.textContent;

      leftBox.append(editInput);
      editInput.focus();
      evt.target.textContent = 'Save';
    } else {
      // input bor — yangi qiymatni saqlaymiz
      const newValue = oldInput.value.trim();

      if (newValue === "") {
        return;
      }

      const todo = todos.find((item) => item.id === id);
      todo.title = newValue;
      saveTodos();
      renderTodos(todos);
    }
  }
})

// edit inputda Enter bosilsa ham saqlansin
elList.addEventListener('keydown', (evt) => {
  if (evt.key === 'Enter' && evt.target.classList.contains('edit-input')) {
    evt.target.closest('.box').querySelector('.edit-btn').click();
  }
})
