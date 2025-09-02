import { useDispatch, useSelector } from "react-redux"
import { fetchTodos } from "./slice"
import "./App.css"

import React from 'react'

const App = () => {
  const dispatch = useDispatch();
  const selector = useSelector(state=>state.todos);

  if(selector.isLoading){
    return <h1>...Loading</h1>
  }
  return (
    <>
     <button onClick={(e)=> dispatch(fetchTodos())}>FetchTodos</button>
    <div className="conatiner">
     
      {
        selector.todo && 
        selector.todo.map((item, idx)=>(
          <div key={idx} className="styletodo">{item.title} </div>
        ))
      }
    </div>

    </>
  )
}

export default App
