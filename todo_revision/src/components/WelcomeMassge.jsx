import React, { useContext } from 'react'
import { TodoNameContext } from './store/Todo-intems-store'

const WelcomeMassge = () => {
  const {todoName} = useContext(TodoNameContext)
  return (
    <div>
      {todoName.length === 0 && <h3 className='text-center'>Enjoy Your day</h3>}
    </div>
  )
}

export default WelcomeMassge
