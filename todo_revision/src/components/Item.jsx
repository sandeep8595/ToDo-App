import React, { useContext } from 'react'
import TodoItem from './TodoItem'
import { TodoNameContext } from './store/Todo-intems-store'

const Item = () => {

  const {todoName} = useContext(TodoNameContext)

    


  
  return (
    <div>
      {
        todoName.map(item => <TodoItem key={item.name} todoName={item.name} todoDueDate={item.dueDate} /> )
      }
      
    </div>
  )
}

export default Item
