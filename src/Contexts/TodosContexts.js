// import { createContext, useContext, useReducer } from 'react';
// import TodosReducer from '../Reducers/TodosReducer';
// import { v4 as uuidv4 } from 'uuid';

// const InitialTodos = [
//   {
//     id: uuidv4(),
//     title: 'sdsdsd',
//     details: 'hello',
//     ISCheckTask: false,
//   },
//   {
//     id: uuidv4(),
//     title: 'sdsdsd',
//     details: 'hello',
//     ISCheckTask: false,
//   },
// ];

// export const TodosContext = createContext([]);

// const TodosProvider = ({ children }) => {
//   const [todos, todosDispatch] = useReducer(TodosReducer, InitialTodos);
//   return (
//     <TodosContext.Provider value={{ todos: todos, dispatch: todosDispatch }}>
//       {children}
//     </TodosContext.Provider>
//   );
// };
// export default TodosProvider;
// export const useTodos = () => {
//   return useContext(TodosContext);
// };
import { createContext, useContext, useReducer, useEffect } from 'react';
import TodosReducer from '../Reducers/TodosReducer';

// دالة آمنة لقراءة البيانات من الـ localStorage عند الإقلاع
const getInitialState = () => {
  try {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      return JSON.parse(storedTodos);
    }
  } catch (error) {
    console.error('Error reading localStorage', error);
  }
  return []; // إذا لم يوجد شيء، ابدأ بمصفوفة فارغة أو يمكنك وضع المهام الأولية هنا
};

export const TodosContext = createContext([]);

const TodosProvider = ({ children }) => {
  const [todos, todosDispatch] = useReducer(TodosReducer, [], getInitialState);

  // حفظ المهام في الـ localStorage كلما تغيرت
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <TodosContext.Provider value={{ todos, dispatch: todosDispatch }}>
      {children}
    </TodosContext.Provider>
  );
};

export default TodosProvider;

export const useTodos = () => {
  const context = useContext(TodosContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodosProvider');
  }
  return context;
};
