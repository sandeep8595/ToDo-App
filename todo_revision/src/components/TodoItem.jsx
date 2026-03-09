import React, { useContext } from 'react'
import styles from './TodoItem.module.css'
import { TodoNameContext } from './store/Todo-intems-store'

const TodoItem = ({todoName,todoDueDate}) => {
  const {deleteHandle} = useContext(TodoNameContext)
  return (
    <div>
      <div className={`row py-3 text-center `}>
        <div className={`col-6 `}>
          {todoName}
        </div>
        <div className="col-4">
          {todoDueDate}
        </div>
        <div className="col-2">
          <button className='btn btn-danger' 
          onClick={() => deleteHandle(todoName)}
          >Delete</button>
        </div>
      </div>
    </div>
  )
}

export default TodoItem
