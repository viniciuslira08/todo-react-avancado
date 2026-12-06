import { useState, useMemo, useCallback } from 'react'
import TarefasContexto from './TarefasContexto.js'
import useArmazenamentoLocal from '../hooks/useArmazenamentoLocal.js'

export default function TarefasProvider({ children }) {
  const [tarefas, setTarefas] = useArmazenamentoLocal('tarefas', [])
  const [filtro, setFiltro] = useState('todas')

  const adicionarTarefa = useCallback(
    (texto) => {
      const textoLimpo = texto.trim()
      if (!textoLimpo) return
      setTarefas((anteriores) => [
        ...anteriores,
        { id: crypto.randomUUID(), texto: textoLimpo, concluida: false },
      ])
    },
    [setTarefas]
  )

  const alternarConclusao = useCallback(
    (id) => {
      setTarefas((anteriores) =>
        anteriores.map((tarefa) =>
          tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
        )
      )
    },
    [setTarefas]
  )

  const removerTarefa = useCallback(
    (id) => {
      setTarefas((anteriores) => anteriores.filter((tarefa) => tarefa.id !== id))
    },
    [setTarefas]
  )

  const tarefasFiltradas = useMemo(() => {
    if (filtro === 'pendentes') return tarefas.filter((tarefa) => !tarefa.concluida)
    if (filtro === 'concluidas') return tarefas.filter((tarefa) => tarefa.concluida)
    return tarefas
  }, [tarefas, filtro])

  const valor = useMemo(
    () => ({
      tarefas,
      tarefasFiltradas,
      filtro,
      setFiltro,
      adicionarTarefa,
      alternarConclusao,
      removerTarefa,
    }),
    [tarefas, tarefasFiltradas, filtro, adicionarTarefa, alternarConclusao, removerTarefa]
  )

  return <TarefasContexto.Provider value={valor}>{children}</TarefasContexto.Provider>
}