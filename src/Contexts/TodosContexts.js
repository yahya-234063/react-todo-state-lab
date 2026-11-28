import { createContext, useContext, useReducer } from 'react';
import TodosReducer from '../Reducers/TodosReducer';
import { v4 as uuidv4 } from 'uuid';

const InitialTodos = [
  {
    id: uuidv4(),
    title: 'sdsdsd',
    details: 'hello',
    ISCheckTask: false,
  },
  {
    id: uuidv4(),
    title: 'sdsdsd',
    details: 'hello',
    ISCheckTask: false,
  },
];

export const TodosContext = createContext([]);

const TodosProvider = ({ children }) => {
  const [todos, todosDispatch] = useReducer(TodosReducer, InitialTodos);
  return (
    <TodosContext.Provider value={{ todos: todos, dispatch: todosDispatch }}>
      {children}
    </TodosContext.Provider>
  );
};
export default TodosProvider;
export const useTodos = () => {
  return useContext(TodosContext);
};
