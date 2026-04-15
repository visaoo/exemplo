import { useState } from 'react'
import { TodoForm, TodoList } from './components'
import './App.css'

function App() {
  // State: array de tarefas com {id, title, completed}
  const [todos, setTodos] = useState([
    { id: 1, title: 'Aprender React', completed: false },
    { id: 2, title: 'Criar componentes reutilizáveis', completed: true },
  ])

  // State: tarefa sendo editada (null se adicionando nova)
  const [editingTodo, setEditingTodo] = useState(null)

  // Gera um ID único para novas tarefas
  const generateId = () => Math.max(...todos.map(t => t.id), 0) + 1

  /**
   * Adiciona uma nova tarefa ou atualiza uma existente
   * @param {object} todoData - {title, id?}
   */
  const handleAddOrUpdate = (todoData) => {
    if (editingTodo) {
      // Modo edição: atualiza a tarefa existente
      setTodos(todos.map(todo =>
        todo.id === editingTodo.id
          ? { ...todo, title: todoData.title }
          : todo
      ))
      setEditingTodo(null)
    } else {
      // Modo adição: cria nova tarefa
      const newTodo = {
        id: generateId(),
        title: todoData.title,
        completed: false
      }
      setTodos([...todos, newTodo])
    }
  }

  /**
   * Inicia a edição de uma tarefa
   * @param {number} id - ID da tarefa
   */
  const handleEdit = (id) => {
    const todoToEdit = todos.find(todo => todo.id === id)
    setEditingTodo(todoToEdit)
  }

  /**
   * Deleta uma tarefa
   * @param {number} id - ID da tarefa
   */
  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
    setEditingTodo(null) // Se estava editando, cancela edição
  }

  /**
   * Marca/desmarcar uma tarefa como concluída
   * @param {number} id - ID da tarefa
   */
  const handleToggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    ))
  }

  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 Minha Lista de Tarefas</h1>
        <p className="app-subtitle">
          {completedCount} de {todos.length} concluídas
        </p>
      </header>

      <main className="app-main">
        <TodoForm
          onSubmit={handleAddOrUpdate}
          editingTodo={editingTodo}
        />

        <TodoList
          todos={todos}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  )
}

export default App
