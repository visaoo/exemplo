import { useState, useEffect } from 'react'

/**
 * Componente de Formulário para adicionar/editar tarefas
 * 
 * Props:
 * - onSubmit (function): callback ao enviar o formulário
 * - editingTodo (object|null): tarefa sendo editada, null se adicionando nova
 */
export function TodoForm({ onSubmit, editingTodo }) {
  const [input, setInput] = useState('')

  // Atualiza o input quando há uma tarefa sendo editada
  useEffect(() => {
    if (editingTodo) {
      setInput(editingTodo.title)
    } else {
      setInput('')
    }
  }, [editingTodo])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (input.trim() === '') {
      alert('Por favor, digite uma tarefa!')
      return
    }

    // Chama o callback passando a tarefa
    onSubmit({
      title: input.trim(),
      id: editingTodo?.id // Se editando, mantém o mesmo ID
    })

    setInput('')
  }

  const isEditing = editingTodo !== null

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={isEditing ? 'Editar tarefa...' : 'Adicione uma nova tarefa...'}
        className="todo-input"
      />
      <button type="submit" className="btn btn-add">
        {isEditing ? '✏️ Atualizar' : '➕ Adicionar'}
      </button>
    </form>
  )
}
