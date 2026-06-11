import { useRef, useState } from 'react';
import './App.css';

function App() {

  const[todos,settodos]=useState([])
  const inputRef=useRef()

  const handeledAddToDo=()=>{

    const text=inputRef.current.value;
    const newItem={completed:false,text:text}
    settodos([...todos,newItem]);
    inputRef.current.value="";

  }


  const hndeledItemeDone=(index)=>{
    const newtodos=[...todos];
    newtodos[index].completed=!newtodos[index].completed
    settodos(newtodos);
  }


  const handeDeleteItem=(index)=>{
    const newtodos=[...todos];
    newtodos.splice(index,1);
    settodos(newtodos);

  }

  return (
    <div className="App">
      <h2 >To Do List</h2>
      <div className='todolist'>

        <ul>
        {
          todos.map((item,index)=>{
            return(
              <div className='list'>
                <li className={item.completed? "done": ""} key={index} onClick={()=>hndeledItemeDone(index)}>{item.text}</li>
                <span key={index} onClick={()=>handeDeleteItem(index)}>❌</span>
              </div>
            ) 
          })
        }
       </ul>
      <input ref={inputRef} placeholder='Enter an item..'/>
      <button onClick={handeledAddToDo}>Add</button>
      </div>
    </div>
  );
}

export default App;
