import useTarefas from '../hooks/useTarefas.js'
import ItemTarefa from './ItemTarefa.jsx'

export default function ListaTarefas() {
  const { tarefasFiltradas, alternarConclusao, removerTarefa } = useTarefas()

  if (tarefasFiltradas.length === 0) {
    return <p className="lista-vazia">Nenhuma tarefa por aqui.</p>
  }

  return (
    <ul className="lista-tarefas">
      {tarefasFiltradas.map((tarefa) => (
        <ItemTarefa
          key={tarefa.id}
          tarefa={tarefa}
          aoAlternar={alternarConclusao}
          aoRemover={removerTarefa}
        />
      ))}
    </ul>
  )
}