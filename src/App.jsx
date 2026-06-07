import React, { useState, useEffect } from 'react';

const INITIAL_TODOS = [
  { id: 1, text: 'Design the new dashboard prototype', completed: false, priority: 'high', category: 'Work', dueDate: '2026-06-15' },
  { id: 2, text: 'Review team feedback on sprint', completed: true, priority: 'medium', category: 'Work', dueDate: '2026-06-08' },
  { id: 3, text: 'Buy grocery list items', completed: false, priority: 'low', category: 'Shopping', dueDate: '2026-06-09' }
];

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('antigravity_todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_TODOS;
  });

  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('antigravity_todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      priority,
      category,
      dueDate: dueDate || null
    };

    setTodos([newTodo, ...todos]);
    setText('');
    setDueDate('');
    setPriority('medium');
    setCategory('Personal');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) return;
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: editingText.trim() } : todo
    ));
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Filter and Search logic
  const filteredTodos = todos.filter(todo => {
    const matchesFilter = 
      filter === 'all' || 
      (filter === 'active' && !todo.completed) || 
      (filter === 'completed' && todo.completed);
      
    const matchesSearch = todo.text.toLowerCase().includes(search.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const completedCount = todos.filter(t => t.completed).length;
  const progressPercent = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="todo-container">
      {/* Header */}
      <div className="todo-header">
        <div className="todo-title-group">
          <h1>Task Space</h1>
          <div className="todo-subtitle">Focus on your goal, one step at a time.</div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="stats-card">
        <div className="stats-info">
          <span className="stats-title">Progress Overview</span>
          <span className="stats-number">
            {completedCount} of {todos.length} completed
          </span>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: 'var(--success)' }}>
            {progressPercent}%
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <div className="input-row">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="btn-add">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Task
          </button>
        </div>
        
        <div className="meta-row">
          <div>
            <span className="meta-label">Priority: </span>
            <select 
              className="select-custom" 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div>
            <span className="meta-label">Category: </span>
            <select 
              className="select-custom" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Shopping">Shopping</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <span className="meta-label">Due Date: </span>
            <input 
              type="date" 
              className="select-custom" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>
      </form>

      {/* Filter and Search */}
      <div className="filter-search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <p>No tasks found. Relax or create a new one!</p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-item-left">
                <label className="checkbox-container">
                  <input 
                    type="checkbox" 
                    checked={todo.completed} 
                    onChange={() => toggleComplete(todo.id)}
                  />
                  <span className="checkmark"></span>
                </label>
                
                {editingId === todo.id ? (
                  <input
                    type="text"
                    className="todo-input"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                    autoFocus
                  />
                ) : (
                  <div className="todo-text-group">
                    <span className="todo-text">{todo.text}</span>
                    <div className="todo-meta-badges">
                      <span className={`badge badge-priority-${todo.priority}`}>
                        {todo.priority}
                      </span>
                      <span className="badge badge-category">
                        {todo.category}
                      </span>
                      {todo.dueDate && (
                        <span className="badge badge-date">
                          📅 {todo.dueDate}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="todo-item-actions">
                {editingId === todo.id ? (
                  <>
                    <button onClick={() => saveEdit(todo.id)} className="action-btn action-btn-save" title="Save Edit">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </button>
                    <button onClick={cancelEdit} className="action-btn action-btn-cancel" title="Cancel Edit">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(todo)} className="action-btn action-btn-edit" title="Edit Task">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path>
                      </svg>
                    </button>
                    <button onClick={() => deleteTodo(todo.id)} className="action-btn action-btn-delete" title="Delete Task">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="todo-footer">
        <span>{todos.filter(t => !t.completed).length} active tasks left</span>
        {completedCount > 0 && (
          <button className="btn-clear" onClick={clearCompleted}>
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}
