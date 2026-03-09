import { createContext } from "react";
import { useReducer } from "react";


export const TodoNameContext = createContext([{
  todoName:[],
  addNewItem: () => {},
  deleteHandle: () => {}

}])
const todoItemsReducer = (currTodoItems, action) => {
  let newTodoItems = currTodoItems;
  if(action.type === "NEW_ITEM"){

    newTodoItems = [
      ...currTodoItems,
      {name:action.paload.addNewName,dueDate: action.paload.addNewDueDate }]
      

  } else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter(item => item.name !== action.paload.name)
  }
  return newTodoItems
}

const TodoContaxtProvider = ({children}) =>{
  const [todoName,dispatchTodoItems] = useReducer(todoItemsReducer,[])

    const addNewItem = (addNewName,addNewDueDate) => {
      const newItemAction = { // jab bhi hame object banana ho toh do cheeje provide karni hoti hai 1: type 2: paylo  actuly yahi hamara action method hai
        type:"NEW_ITEM",
        paload:{
          addNewName,
          addNewDueDate
        }
      }
      dispatchTodoItems(newItemAction)
  }
  const deleteHandle = (name) =>{
    const deleteItemAction = { 
        type:"DELETE_ITEM",
        paload:{
          name
        }
      }
      dispatchTodoItems(deleteItemAction)
  }
  return <TodoNameContext.Provider value={{
          todoName,
          addNewItem,
          deleteHandle
        }}>
          {children}
        </TodoNameContext.Provider>

}

export default TodoContaxtProvider;
