import { useReducer } from 'react';
import { Todo } from '../types/Todo';

type Action =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number };

function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        {
          id: Date.now(),
          text: action.text,
          completed: 0,
        },
        ...state,
      ];

    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, completed: todo.completed ? 0 : 1 }
          : todo
      );

    case 'DELETE':
      return state.filter(todo => todo.id !== action.id);

    default:
      return state;
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(todosReducer, []);

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    dispatch({ type: 'ADD', text });
  };

  const toggleTodo = (id: number) => {
    dispatch({ type: 'TOGGLE', id });
  };

  const deleteTodo = (id: number) => {
    dispatch({ type: 'DELETE', id });
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
  };
}