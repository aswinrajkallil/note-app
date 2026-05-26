import AddNote from "./AddNote";
import Note from "./Note";

const NotesList = ({ notes, handleAddNote, handleDeleteNote }) =>{
    return(
        <div className="notes-list">
            {/* mapping through the notes array and passing the props to the Note component. */}
            {notes.map((note) => 
            <Note 
            // passing props.
                id={note.id} 
                text={note.text}
                date={note.date}
                onDelete={handleDeleteNote}
             />)}
            <AddNote handleAddNote={handleAddNote} />
        </div>
    )
}
export default NotesList;