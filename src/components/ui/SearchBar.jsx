import React from "react";

function SearchBar() {
  return (
    <div className="header-search-2">
      <form id="#123" method="get" action="#">
        <input
          type="text"
          name="search"
          defaultValue=""
          placeholder="Search for Medicines and Health Products"
        />
        <button type="submit">
          <span>
            <i className="icon-search"></i>
          </span>
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
