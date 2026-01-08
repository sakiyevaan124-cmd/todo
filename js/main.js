//Находим элементы на странице

const form = document.querySelector("#form");
const taskInput = document.querySelector("#taskInput");
const tasksList = document.querySelector("#tasksList");
const emptyList = document.querySelector("#emptyList");

let tasks = [];

if (localStorage.getItem("tasks")) {
  tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks.forEach((task) =>  renderTasks(task));
}



checkEmptyList();

//Добавление задач

form.addEventListener("submit", addTask);

//Функция для добавление задач
function addTask(e) {
  //Отменяем отпраку формы
  e.preventDefault();

  //Достаем текст задач из поля ввода
  const taskText = taskInput.value;

  //Описоваем задачу в виде объекта

  const newTask = {
    id: Date.now(),
    text: taskText,
    done: false,
  };

  //Добавляем задачу в массив с задачами
  tasks.push(newTask);
  console.log(tasks);

  //Сохраняем список задач в хранилище браузера locloStorage
  saveToLocalStorage();

  renderTasks(newTask);

  //Очищаем поля ввода и возвращаем фокус на него
  taskInput.value = " ";
  taskInput.focus();
  checkEmptyList();
}

//удаление задач
tasksList.addEventListener("click", deleteTask);

function deleteTask(e) {
  //Проверяем что клик был по кнопке "удалить задачу"

  if (e.target.dataset.action !== "delete") return;

  const parenNode = e.target.closest(".list-group-item");
  //Определяем id задач
  const id = Number(parenNode.id);

  //Находим индекс задач в массиве
  const index = tasks.findIndex((task) => task.id === id);

  //Сохраняем список задач в хранилище браузера locloStorage
  saveToLocalStorage();

  //Удаляем задачу из массива с задачами

  tasks.splice(index, 1);
  parenNode.remove();
  checkEmptyList();
}

//Отмечаем задачу как завершенной

tasksList.addEventListener("click", daneTask);

function daneTask(e) {
  if (e.target.dataset.action !== "done") return;

  const parenNode = e.target.closest(".list-group-item");

  //Определяем id задачи

  const id = Number(parenNode.id);
  const task = tasks.find((task) => task.id === id);
  task.done = !task.done;

  //Сохраняем список задач в хранилище браузера locloStorage
  saveToLocalStorage();

  const taskTitle = parenNode.querySelector(".task-title");
  taskTitle.classList.toggle("task-title--done");
}

function checkEmptyList() {
  if (tasks.length === 0) {
    const emptyListHTML = `<li id="emptyList" class="list-group-item empty-list">
					<img src="./img/leaf.svg" alt="Empty" width="48" class="mt-3">
					<div class="empty-list__title">Список дел пуст</div>
				</li>`;
    tasksList.insertAdjacentHTML("afterbegin", emptyListHTML);
  }

  if (tasks.length > 0) {
    const emptyListEl = document.querySelector("#emptyList");
    emptyListEl ? emptyListEl.remove() : null;
  }
}

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(task) {

  const cssClass = task.done ? "task-title task-title--done" : "task-title";

  //формируем разметку для новой задачи

  const taskHTML = `	<li id=${task.id} class="list-group-item d-flex justify-content-between task-item">
					<span class="${cssClass}">${task.text}</span>
					<div class="task-item__buttons">
						<button type="button" data-action="done" class="btn-action">
							<img src="./img/tick.svg" alt="Done" width="18" height="18">
						</button>
						<button type="button" data-action="delete" class="btn-action">
							<img src="./img/cross.svg" alt="Done" width="18" height="18">
						</button>
					</div>
				</li>`;

  //Добавляем задачу на страницу

  tasksList.insertAdjacentHTML("beforeend", taskHTML);
}
