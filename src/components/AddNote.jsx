import { useState } from "react";

const AddNote = ( { handleAddNote } ) => {
const [notetext, setnotetext] = useState("");

    // event handler function
    const handleChange = (event) => {
        if (event.target.value.length <= 200) {
        // This updates the state with whatever the user typed in the input.
        setnotetext(event.target.value);
        }
        else{
            alert("Note cannot be more than 200 characters");
        }
        // console.log(event.target.value);
    }

    const handleSaveClick = () => {
        if (notetext.trim().length > 0) {
        handleAddNote(notetext);
        setnotetext("");
        }
        else{
            alert("Note cannot be empty");
        }
    }

    return (
        <div className="note new">
            <textarea 
                rows='8' 
                cols='10' 
                placeholder="Type to add a note..."
                // The input value is controlled by React state.
                value={notetext}
                // When the value changes, run handleChange function
                onChange={handleChange}
            ></textarea>
            <div className="note-footer">
                <small>{200 - notetext.length} Remaining</small>
                <button className="save" onClick={handleSaveClick}>
                    Save
                </button>
            </div>
        </div>
    )
}

export default AddNote;