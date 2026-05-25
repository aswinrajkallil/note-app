import { useState } from 'react'
import './App.css'
import NoteList from './components/NotesList'
import { nanoid } from 'nanoid';

function App() {
  const [ data, setData] = useState([
    {
      Id: nanoid(),
      text: "This is my first note",
      date: "12/12/2024"
    }
  ])

  const addNote = (text) => {
    console.log(text);
  }

  return (
    <div className='container'>
      {/* a component with a prop being passed */}
      <NoteList notes={data} handleAddNote={addNote}/>
    </div>
  )
}

export default App
