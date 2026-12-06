import { useState } from 'react'

export default function useCampo(valorInicial = '') {
  const [valor, setValor] = useState(valorInicial)

  const aoMudar = (evento) => setValor(evento.target.value)
  const limpar = () => setValor(valorInicial)

  return { valor, aoMudar, limpar }
}