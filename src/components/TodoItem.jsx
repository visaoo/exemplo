/**
 * Componente de um item individual de tarefa
 * 
 * Props:
 * - todo (object): tarefa com {id, title, completed}
 * - onToggleComplete (function): alterna status de conclusão
 * - onEdit (function): iniciar edição da tarefa
 * - onDelete (function): deletar a tarefa
 */
export function TodoItem({ todo, onToggleComplete, onEdit, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
          className="todo-checkbox"
        />
        <span className="todo-text">{todo.title}</span>
      </div>

      <div className="todo-actions">
        <button
          onClick={() => onEdit(todo.id)}
          className="btn btn-edit"
          title="Editar tarefa"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="btn btn-delete"
          title="Deletar tarefa"
        >
          🗑️
        </button>
      </div>
    </li>
  )
}
