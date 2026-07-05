import React, { useState, useEffect } from 'react';
import Filters from './components/Filters';
import HotelCard from './components/HotelCard';
import './App.css';

const API_BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';

function App() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter States
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const fetchHotels = async () => {
    setLoading(true);
    setError(null);
    
    // Construct query parameters based on state
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (location) params.append('location', location);
    if (minPrice) params.append('min_price', minPrice);
    if (maxPrice) params.append('max_price', maxPrice);

    try {
      const response = await fetch(`${API_BASE_URL}?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch hotels');
      const data = await response.json();

      console.log("API Response" , data);
      
      
      // Handle both raw arrays and paginated DRF responses { results: [] }
      // setHotels(Array.isArray(data) ? data : data.results || []);
      setHotels(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever filters change
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchHotels();
    }, 500); // Debounce to prevent excessive API calls while typing

    return () => clearTimeout(delayDebounceFn);
  }, [search, location, minPrice, maxPrice]);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Hotel Explorer</h1>
          <p>Find your perfect stay anywhere in India</p>
        </div>
      </header>

      <main className="app-main">
        <Filters 
          search={search} setSearch={setSearch}
          location={location} setLocation={setLocation}
          minPrice={minPrice} setMinPrice={setMinPrice}
          maxPrice={maxPrice} setMaxPrice={setMaxPrice}
        />

        <section className="results-section">
          {loading && <div className="loader">Loading hotels...</div>}
          {error && <div className="error-message">{error}</div>}
          
          {!loading && !error && hotels.length === 0 && (
            <div className="no-results">No hotels found matching your criteria.</div>
          )}

          <div className="hotel-grid">
            {hotels.map((hotel, index) => (
              <HotelCard key={hotel.id || index} hotel={hotel} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;