import useCampo from '../hooks/useCampo.js'
import useTarefas from '../hooks/useTarefas.js'

export default function FormularioTarefa() {
  const campo = useCampo('')
  const { adicionarTarefa } = useTarefas()

  const aoEnviar = (evento) => {
    evento.preventDefault()
    adicionarTarefa(campo.valor)
    campo.limpar()
  }

  return (
    <form className="formulario-tarefa" onSubmit={aoEnviar}>
      <input
        type="text"
        className="formulario-tarefa__campo"
        placeholder="Digite uma nova tarefa"
        value={campo.valor}
        onChange={campo.aoMudar}
        aria-label="Nova tarefa"
      />
      <button
        type="submit"
        className="formulario-tarefa__botao"
        disabled={!campo.valor.trim()}
      >
        Adicionar
      </button>
    </form>
  )
}