import React from 'react';
import { MdSearch } from 'react-icons/md';

const Search = ( { handleSearch } ) => {

    return (
        
        <div className="search">
            <MdSearch className="search-icon" size='1.3em'/>
            <input type="text"
                onChange ={(event) => {
                    handleSearch(event.target.value);
                    // console.log(event.target.value);
                }}
                placeholder="type to search..."
                className="search-input" />
                
        </div>
    )
}

export default Search;