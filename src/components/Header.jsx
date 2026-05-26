import React from 'react';

const Header = ({ setDarkMode }) => {
    return(
        <div className='header'>
            <h1>Notes</h1>
            <button onClick={() => setDarkMode((prev) => !prev)} className="toggle-btn">
                Toggle Theme
            </button>
        </div>
    )
}

export default Header;