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
import { v4 as uuidv4 } from 'uuid';

export default function TodosReducer(currentTods, action) {
  switch (action.type) {
    case 'added': {
      const newTodo = {
        id: uuidv4(),
        title: action.payload.newTitile,
        details: '',
        ISCheckTask: false,
      };
      return [...currentTods, newTodo];
    }

    case 'remove': {
      let todoToDelete = action.payload.todoToDelete;
      if (!todoToDelete) return currentTods;

      return currentTods.filter((t) => t.id !== todoToDelete.id);
    }

    case 'update': {
      let todoToUpdate = action.payload.todoToUpdate;
      if (!todoToUpdate) return currentTods;

      return currentTods.map((task) => {
        if (task.id === todoToUpdate.id) {
          return {
            ...task,
            title: action.payload.UpdatedTodoTitle,
            details: action.payload.UpdatedTododetails,
          };
        }
        return task;
      });
    }

    case 'get': {
      // بما أننا نعتمد على الـ state المبدئية، يمكنك إرجاع الحالة الحالية أو قراءتها
      return currentTods;
    }

    case 'check': {
      return currentTods.map((e) => {
        if (e.id === action.payload.todoId) {
          return { ...e, ISCheckTask: !e.ISCheckTask };
        }
        return e;
      });
    }

    default: {
      throw Error('Unknown Action: ' + action.type);
    }
  }
}
