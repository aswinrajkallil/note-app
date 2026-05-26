import { useState } from 'react'
import './App.css'
import NoteList from './components/NotesList'
import { nanoid } from 'nanoid';
import Search from './components/search';
import Header from './components/Header';

function App() {
  const [ data, setData] = useState([])

  const addNote = (text) => {
    // console.log(text);
    const date = new Date();
    const newNote = {
      id: nanoid(),
      text: text,
      date: date.toLocaleDateString().toString(),
    }
    const newNotes = [...data, newNote];
    setData(newNotes);
  }

  const deleteNote = (id) => {
    const newNotes = data.filter((notes) => notes.id !== id);
    setData(newNotes);
  }

  const [searchText, setSearchText] = useState('');

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`${darkMode && 'dark-mode'}`}>
      <div className='container'>
        <Header setDarkMode={setDarkMode} />
        <Search  handleSearch={setSearchText}/>
        {/* a component with a prop being passed */}
        <NoteList notes={data.filter((note) => 
            note.text.toLowerCase().includes(searchText.toLowerCase()))}
            handleAddNote={addNote}
            handleDeleteNote={deleteNote}/>
      </div>
    </div>

  )
}

export default App
