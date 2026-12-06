import { useContext } from 'react'
import TarefasContexto from '../contexto/TarefasContexto.js'

export default function useTarefas() {
  const contexto = useContext(TarefasContexto)

  if (contexto === null) {
    throw new Error('useTarefas deve ser usado dentro de um TarefasProvider')
  }

  return contexto
}