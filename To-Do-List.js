const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    
    addBtn.addEventListener("click", function () {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

       
        const li = document.createElement("li");

        const taskDiv = document.createElement("div");
        taskDiv.className = "task";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.innerText = taskText;

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "X";
        deleteBtn.className = "delete-btn";

        // Append elements
        taskDiv.appendChild(checkbox);
        taskDiv.appendChild(span);
        li.appendChild(taskDiv);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        // Mark as completed
        checkbox.addEventListener("change", function () {
            if (checkbox.checked) {
                span.classList.add("completed");
            } else {
                span.classList.remove("completed");
            }
        });

        // Delete task
        deleteBtn.addEventListener("click", function () {
            li.remove();
        });

        // Clear input
        taskInput.value = "";
        taskInput.focus();
    });