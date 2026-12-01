import React from "react";
import "./SearchBar.css";
import SearchIcon from '@mui/icons-material/Search';
import IconButton from "@material-ui/core/IconButton";

const SearchBar = ({ value, onChange }) => {
    return (
        <div className="search_box">
            <form>
                <input name="field_search" type={"search"} value={value} placeholder="Search..." onChange={onChange} />
                <div>
                <IconButton>
                    <SearchIcon sx={{color: "white"}}/>
                </IconButton>
                </div>
            </form>
        </div>
    )
}

export default SearchBar
