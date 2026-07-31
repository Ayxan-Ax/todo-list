const taskInput = document.getElementById("input_value");
const addForm = document.getElementById("add_form");

const searchInput = document.getElementById("search_value");
const searchForm = document.getElementById("search_form");

const todoList = document.getElementById("todo_list");
const clearButton = document.getElementById("clear_button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentSearch = "";

// 1. ADD DÜYMƏSİNƏ BASANDA
addForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    // Xana boşdursa alert verir
    if (taskText === "") {
        alert("Xanalar boşdur! Lütfən tapşırıq daxil edin.");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    taskInput.value = "";
    currentSearch = ""; // Yeni tapşırıq əlavə olunanda axtarışı sıfırla ki, hamısı görünsün
    displayTasks();
});

// 2. SEARCH DÜYMƏSİNƏ BASANDA (YENİ ALARM MƏNTİQİ BURA ƏLAVƏ OLUNDU)
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const query = searchInput.value.trim().toLowerCase();

    // Şərt A: Əgər axtarış xanası boşdursa alarm versin
    if (query === "") {
        alert("Axtarış xanası boşdur! Lütfən axtarmaq istədiyiniz sözü daxil edin.");
        return;
    }

    // Şərt B: Əgər daxil edilən mətni özündə saxlayan heç bir tapşırıq yoxdursa alarm versin
    const hasMatch = tasks.some(task => task.text.toLowerCase().includes(query));

    if (!hasMatch) {
        alert("Belə bir tapşırıq tapılmadı!");
        return;
    }

    currentSearch = query;
    displayTasks();
});

// Axtarış xanasındakı mətn silindikdə bütün siyahını qaytarır
searchInput.addEventListener("input", function() {
    if (searchInput.value.trim() === "") {
        currentSearch = "";
        displayTasks();
    }
});

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// SİYAHINI EKRANA ÇIXARAN FUNKSİYA
function displayTasks() {
    todoList.innerHTML = "";

    tasks.forEach(function(task, index) {
        // Axtarış filtri
        if (currentSearch && !task.text.toLowerCase().includes(currentSearch)) {
            return;
        }

        const li = document.createElement("li");

        const leftDiv = document.createElement("div");
        leftDiv.classList.add("task-left");

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Mətn
        const span = document.createElement("span");
        span.textContent = task.text;

        // Üstündən xətt çəkmək stili
        if (task.completed) {
            span.classList.add("completed");
        }

        // Kliklədikdə tamamla / tamamlamanı ləğv et
        const toggleTask = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        checkbox.addEventListener("change", toggleTask);
        span.addEventListener("click", toggleTask);

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        // Sil düyməsi
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            deleteTask(index);
        });

        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

clearButton.addEventListener("click", function() {
    tasks = [];
    saveTasks();
    displayTasks();
});

// Səhifə yüklənəndə tapşırıqları göstər
displayTasks();