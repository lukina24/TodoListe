document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const prioritySelect = document.getElementById('priority-select');
    const list = document.getElementById('todo-list');
    const searchInput = document.getElementById('search-input');
    const sortBtn = document.getElementById('sort-btn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Lade Todos aus localStorage
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';
    
    // Funktion zum Rendern der Todos
    const renderTodos = () => {
        list.innerHTML = '';
        let filteredTodos = todos.filter(todo => {
            if (currentFilter === 'active') return !todo.completed;
            if (currentFilter === 'completed') return todo.completed;
            return true;
        });
        
        const searchText = searchInput.value.toLowerCase().trim();
        if (searchText) {
            filteredTodos = filteredTodos.filter(todo => todo.text.toLowerCase().includes(searchText));
        }
        
        filteredTodos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `${todo.priority} ${todo.completed ? 'completed' : ''}`;
            
            const text = document.createElement('span');
            text.textContent = todo.text;
            li.appendChild(text);
            
            // Checkbox für erledigt
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => toggleComplete(index));
            li.appendChild(checkbox);
            
            // Edit-Button
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Bearbeiten';
            editBtn.className = 'edit';
            editBtn.addEventListener('click', () => editTodo(index));
            li.appendChild(editBtn);
            
            // Delete-Button
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Löschen';
            deleteBtn.addEventListener('click', () => deleteTodo(index));
            li.appendChild(deleteBtn);
            
            list.appendChild(li);
        });
    };
    
    // Todo hinzufügen
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        const priority = prioritySelect.value;
        if (text) {
            todos.push({ text, completed: false, priority });
            saveTodos();
            renderTodos();
            input.value = '';
        }
    });
    
    // Todo als erledigt markieren
    const toggleComplete = (index) => {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    };
    
    // Todo bearbeiten
    const editTodo = (index) => {
        const newText = prompt('Neuen Text eingeben:', todos[index].text);
        if (newText !== null && newText.trim()) {
            todos[index].text = newText.trim();
            saveTodos();
            renderTodos();
        }
    };
    
    // Todo löschen
    const deleteTodo = (index) => {
        if (confirm('Sicher, dass du diese Aufgabe löschen möchtest?')) {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        }
    };
    
    // Todos speichern
    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };
    
    // Suche
    searchInput.addEventListener('input', renderTodos);
    
    // Sortieren nach Priorität
    sortBtn.addEventListener('click', () => {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        todos.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        saveTodos();
        renderTodos();
    });
    
    // Filter-Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTodos();
        });
    });
    
    // Initiales Rendern
    renderTodos();
});