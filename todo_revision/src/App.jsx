import React from 'react'
import TodoHeading from './components/TodoHeading'
import TodoAdd from './components/TodoAdd'
import Item from './components/Item'
import WelcomeMassge from './components/WelcomeMassge'
import TodoContaxtProvider from './components/store/Todo-intems-store'


const App = () => {

  
  return (
    <>
      <TodoContaxtProvider>
        <TodoHeading />
        <TodoAdd />
        <WelcomeMassge />
        <Item />
        </TodoContaxtProvider>
    
    </>
  )
}

export default App
