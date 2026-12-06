import TarefasProvider from './contexto/TarefasProvider.jsx'
import FormularioTarefa from './componentes/FormularioTarefa.jsx'
import FiltrosTarefas from './componentes/FiltrosTarefas.jsx'
import ListaTarefas from './componentes/ListaTarefas.jsx'

export default function App() {
  return (
    <TarefasProvider>
      <main className="aplicativo">
        <h1 className="aplicativo__titulo">Todo List</h1>
        <FormularioTarefa />
        <FiltrosTarefas />
        <ListaTarefas />
      </main>
    </TarefasProvider>
  )
}