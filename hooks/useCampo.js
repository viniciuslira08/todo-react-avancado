import { useState, useCallback } from 'react'

export default function useCampo(valorInicial = '') {
  const [valor, setValor] = useState(valorInicial)

  const aoMudar = useCallback((evento) => {
    setValor(evento.target.value)
  }, [])

  const limpar = useCallback(() => {
    setValor(valorInicial)
  }, [valorInicial])

  return { valor, aoMudar, limpar }
}