import { useState } from 'react'
import './App.css'
import NoteList from './components/NotesList'
import { nanoid } from 'nanoid';

function App() {
  const [count, setCount] = useState([
    {
      Id: nanoid(),
      text: "This is my first note",
      date: "12/12/2024"
    }
  ])

  return (
    <div className='container'>
      <NoteList notes={count}/>
    </div>
  )
}

export default App
