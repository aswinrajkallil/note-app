import AddNote from "./AddNote";
import Note from "./Note";

const NotesList = ({ notes, handleAddNote }) =>{
    return(
        <div className="notes-list">
            {/* mapping through the notes array and passing the props to the Note component. */}
            {notes.map((note) => 
            <Note 
            // passing props.
                id={note.Id} 
                text={note.text}
                date={note.date}
             />)}
            <AddNote onAddNote={handleAddNote} />
        </div>
    )
}
export default NotesList;