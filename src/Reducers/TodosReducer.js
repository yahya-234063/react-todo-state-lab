// import { v4 as uuidv4 } from 'uuid';

// export default function TodosReducer(currentTods, action) {
//   switch (action.type) {
//     case 'added': {
//       const newTodo = {
//         id: uuidv4(),
//         title: action.payload.newTitile,
//         details: '',
//         ISCheckTask: false,
//       };

//       const UpdatedTodos = [...currentTods, newTodo];

//       localStorage.setItem('todos', JSON.stringify(UpdatedTodos) || []);

//       return UpdatedTodos;
//     }
//     case 'remove': {
//       let todoToDelete = action.payload.todoToDelete;
//       if (!action.payload.todoToDelete) return;

//       const updatedTodos = currentTods.filter((t) => t.id !== todoToDelete.id);

//       localStorage.setItem('todos', JSON.stringify(updatedTodos) || []);
//       return updatedTodos;
//     }
//     case 'update': {
//       let todoToUpdate = action.payload.todoToUpdate;

//       if (!todoToUpdate) return;
//       const updatedTodos = currentTods.map((task) => {
//         if (task.id === todoToUpdate.id) {
//           return {
//             ...task,
//             title: action.payload.UpdatedTodoTitle,
//             details: action.payload.UpdatedTododetails,
//           };
//         }
//         return task;
//       });

//       localStorage.setItem('todos', JSON.stringify(updatedTodos));

//       return updatedTodos;
//     }
//     case 'get': {
//       let StorageTodos = JSON.parse(localStorage.getItem('todos') || []);
//       return StorageTodos;
//     }
//     case 'check': {
//       const updated = currentTods.map((e) => {
//         if (e.id === action.payload.todoId) {
//           return { ...e, ISCheckTask: !e.ISCheckTask }; // solve it from muttion
//         }
//         return e;
//       });

//       localStorage.setItem('todos', JSON.stringify(updated) || []);
//       return updated;
//     }

//     default: {
//       throw Error('Unkonw Action' + action.type);
//     }
//   }
//   // return [];
// }
import { createContext, useReducer, useContext } from 'react';
import TodosReducer from '../Reducers/TodosReducer';

// 1. دالة آمنة لقراءة البيانات من الـ localStorage
const getInitialState = () => {
  try {
    const storedTodos = localStorage.getItem('todos');
    // إذا كانت القيمة موجودة، قم بتحويلها، وإلا أرجع مصفوفة فارغة
    return storedTodos ? JSON.parse(storedTodos) : [];
  } catch (error) {
    console.error('Error reading localStorage', error);
    return []; // في حال حدوث أي خطأ، أرجع مصفوفة فارغة
  }
};

// 2. إنشاء الـ Context
export const TodosContext = createContext();

// 3. إنشاء الـ Provider
export function TodosProvider({ children }) {
  // نمرر الدالة getInitialState لتعمل كقيمة ابتدائية (Lazy Initialization)
  const [todos, dispatch] = useReducer(TodosReducer, [], getInitialState);

  return <TodosContext.Provider value={{ todos, dispatch }}>{children}</TodosContext.Provider>;
}

// 4. Custom Hook (للاستخدام السهل داخل المكونات)
export function useTodos() {
  const context = useContext(TodosContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodosProvider');
  }
  return context;
}
