document.addEventListener('DOMContentLoaded', function() {
    const addTaskForm = document.getElementById('addTaskForm');
    const tasksContainer = document.getElementById('tasksContainer');
    const emptyState = document.getElementById('emptyState');
    
    // Обработчик отправки формы
    addTaskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const taskTitle = document.getElementById('taskTitle').value.trim();
        const taskDescription = document.getElementById('taskDescription').value.trim();
        
        // Валидация обязательного поля
        if (!taskTitle) {
            alert('Пожалуйста, введите название задачи');
            return;
        }
        
        // Скрываем состояние "нет задач"
        if (emptyState.style.display !== 'none') {
            emptyState.style.display = 'none';
        }
        
        // Создаем карточку задачи
        createTaskCard(taskTitle, taskDescription);
        
        // Очищаем форму
        addTaskForm.reset();
    });
    
    // Функция создания карточки задачи
    function createTaskCard(title, description) {
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        
        taskCard.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(title)}</h3>
                <button class="btn btn-delete">Удалить</button>
            </div>
            ${description ? `<p class="task-description">${escapeHtml(description)}</p>` : ''}
        `;
        
        // Добавляем обработчик удаления
        const deleteBtn = taskCard.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', function() {
            taskCard.remove();
            
            // Показываем состояние "нет задач", если задач не осталось
            if (tasksContainer.children.length === 1) {
                emptyState.style.display = 'block';
            }
        });
        
        // Добавляем карточку в контейнер
        tasksContainer.appendChild(taskCard);
    }
    
    // Функция для экранирования HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});
