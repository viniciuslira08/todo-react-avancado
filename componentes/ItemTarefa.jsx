import { memo } from 'react'

function ItemTarefa({ tarefa, aoAlternar, aoRemover }) {
  return (
    <li className={`item-tarefa ${tarefa.concluida ? 'concluida' : ''}`}>
      <label className="item-tarefa__rotulo">
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() => aoAlternar(tarefa.id)}
        />
        <span>{tarefa.texto}</span>
      </label>
      <button
        type="button"
        className="item-tarefa__remover"
        onClick={() => aoRemover(tarefa.id)}
        aria-label={`Remover tarefa ${tarefa.texto}`}
      >
        Remover
      </button>
    </li>
  )
}

export default memo(ItemTarefa)