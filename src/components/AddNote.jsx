import { useState } from "react";



const AddNote = ( { onAddNote } ) => {
const [newnote, setNewnote] = useState("");

    // event handler function
    const handleChange = (event) => {
        // This updates the state with whatever the user typed in the input.
        setNewnote(event.target.value);
        console.log(event.target.value);
    }

    const handleSaveClick = () => {
        onAddNote(newnote);
    }

    return (
        <div className="note new">
            <textarea 
                rows='8' 
                cols='10' 
                placeholder="Type to add a note..."
                // The input value is controlled by React state.
                value={newnote}
                // When the value changes, run handleChange function
                onChange={handleChange}
            ></textarea>
            <div className="note-footer">
                <small>200 Remaining</small>
                <button className="save" onClick={handleSaveClick}>
                    Save
                </button>
            </div>
        </div>
    )
}

export default AddNote;