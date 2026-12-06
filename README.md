# Todo List em React

Aplicação de lista de tarefas feita com React, usando Context API, hooks customizados e memoization. O layout é responsivo e foi construído com a abordagem Mobile First.

## Funcionalidades

- Adicionar tarefas
- Marcar tarefas como concluídas
- Remover tarefas
- Filtrar por todas, pendentes e concluídas
- Tarefas salvas no navegador (localStorage), mantidas ao recarregar a página

## Tecnologias

- React
- Vite
- Context API
- Hooks customizados
- useMemo, useCallback e React.memo
- CSS puro, com Mobile First

## Como funciona

O estado das tarefas e do filtro fica no `TarefasProvider`, que compartilha os dados e as ações com os componentes por meio do `TarefasContexto`. O hook `useTarefas` facilita o acesso a esse contexto. Os outros hooks cuidam de partes específicas: `useArmazenamentoLocal` sincroniza o estado com o `localStorage` e `useCampo` controla o campo de texto do formulário.

Para evitar renderizações desnecessárias, a lista filtrada é calculada com `useMemo`, as funções de ação usam `useCallback` e o componente `ItemTarefa` é envolvido por `React.memo`.

## Estrutura do projeto

```
todo-react-avancado/
├── componentes/
│   ├── FiltrosTarefas.jsx
│   ├── FormularioTarefa.jsx
│   ├── ItemTarefa.jsx
│   └── ListaTarefas.jsx
├── contexto/
│   ├── TarefasContexto.js
│   └── TarefasProvider.jsx
├── hooks/
│   ├── useArmazenamentoLocal.js
│   ├── useCampo.js
│   └── useTarefas.js
├── App.jsx
├── index.css
├── index.html
├── main.jsx
├── package.json
└── vite.config.js
```

## Como rodar o projeto

Pré-requisito: ter o Node.js instalado.

```bash
git clone https://github.com/viniciuslira08/todo-react-avancado.git
cd todo-react-avancado
npm install
npm run dev
```

Depois, abra `http://localhost:5173` no navegador.

## Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera a versão de produção
- `npm run preview`: visualiza a versão de produção localmente

## Autor

Vinicius Lira