import React from "react";
import {MdDeleteForever} from 'react-icons/md';


// Destructuring the props
const Note =( { id, text, date, onDelete } ) =>{

    const handleDeleteClick = () => {
        if (window.confirm("Are you sure you want to delete this note?")) {
            onDelete(id);
        }
    }
    return(
        <div className="note">
            <span>{text}</span>
            <div className="note-footer">
            <small>{date}</small>
            <MdDeleteForever onClick={handleDeleteClick} className="delete-icon" size='1.3em' />
       </div>
        </div>
    )
}
export default Note;