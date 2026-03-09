import React, { useContext, useState } from 'react'
import { TodoNameContext } from './store/Todo-intems-store'

const TodoAdd = () => {

  const {addNewItem} = useContext(TodoNameContext)
  

  const [todoInput,setTodoInput] = useState("")
  const [inputDueDate,setInputDueDate] = useState("")


  const onChangeHandle= (event) => {
    setTodoInput(event.target.value)
    
  }
  const inputDateHandle = (event) => {
    setInputDueDate(event.target.value)
  }

  const handleChangeButton = () => {
    addNewItem(todoInput, inputDueDate)
    setTodoInput("")
    setInputDueDate("")
  }
  
  
  
  return (
    <div>
      <div className="row text-center">
        <div className="col-6">
          <input type="text" placeholder='Enter Your Todo'
          value={todoInput}
          onChange={onChangeHandle}
          />
        </div>
        <div className="col-4">
          <input type="date"
          value={inputDueDate}
          onChange={inputDateHandle}
          />
        </div>
        <div className="col-2">
          <button className='btn btn-success'
          onClick={handleChangeButton}
          >Add</button>
        </div>
      </div>
    </div>
  )
}

export default TodoAdd
