const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    
    if (taskText !== "") {
        const li = document.createElement('li');
        li.textContent = taskText + " ";
        
        // Tạo nút Xóa
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "[X]";
        deleteBtn.style.marginLeft = "10px";
        
        // Chức năng xóa
        deleteBtn.addEventListener('click', function() {
            li.remove();
        });
        
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        taskInput.value = ''; 
    }
});