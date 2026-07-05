import React from 'react';

function Filters({ search, setSearch, location, setLocation, minPrice, setMinPrice, maxPrice, setMaxPrice }) {
  const cities = ["", "Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Goa", "Gurgaon", "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Noida", "Pune"];

  return (
    <aside className="filters-container">
      <h3>Filter Results</h3>
      
      <div className="filter-group">
        <label>Search</label>
        <input 
          type="text" 
          placeholder="Search by name..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
      </div>

      <div className="filter-group">
        <label>City</label>
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">All Cities</option>
          {cities.filter(Boolean).map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="filter-group price-group">
        <label>Price Range (₹)</label>
        <div className="price-inputs">
          <input 
            type="number" 
            placeholder="Min" 
            value={minPrice} 
            onChange={(e) => setMinPrice(e.target.value)} 
          />
          <span>-</span>
          <input 
            type="number" 
            placeholder="Max" 
            value={maxPrice} 
            onChange={(e) => setMaxPrice(e.target.value)} 
          />
        </div>
      </div>
    </aside>
  );
}

export default Filters;