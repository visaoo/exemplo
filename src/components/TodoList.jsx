import { TodoItem } from './TodoItem'

/**
 * Componente de Lista de Tarefas
 * 
 * Props:
 * - todos (array): lista de tarefas com {id, title, completed}
 * - onToggleComplete (function): alterna status de conclusão
 * - onEdit (function): iniciar edição da tarefa
 * - onDelete (function): deletar a tarefa
 */
export function TodoList({ todos, onToggleComplete, onEdit, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        <p>Nenhuma tarefa ainda. Adicione uma para começar!</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
