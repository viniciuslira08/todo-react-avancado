import useTarefas from '../hooks/useTarefas.js'

const opcoes = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'pendentes', rotulo: 'Pendentes' },
  { valor: 'concluidas', rotulo: 'Concluídas' },
]

export default function FiltrosTarefas() {
  const { filtro, setFiltro } = useTarefas()

  return (
    <div className="filtros-tarefas" role="group" aria-label="Filtrar tarefas">
      {opcoes.map((opcao) => (
        <button
          key={opcao.valor}
          type="button"
          className={`filtros-tarefas__botao ${filtro === opcao.valor ? 'ativo' : ''}`}
          aria-pressed={filtro === opcao.valor}
          onClick={() => setFiltro(opcao.valor)}
        >
          {opcao.rotulo}
        </button>
      ))}
    </div>
  )
}