import React from 'react';

function HotelCard({ hotel }) {
  // Fallback data in case the API doesn't provide images or specific fields
  const placeholderImage = "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

  return (
    <div className="hotel-card">
      <div className="hotel-image">
        <img src={hotel.image_url || placeholderImage} alt={hotel.name} loading="lazy" />
        {hotel.rating && (
          <div className="hotel-rating">
            ⭐ {hotel.rating}
          </div>
        )}
      </div>
      
      <div className="hotel-info">
        <h3 className="hotel-name">{hotel.name || "Unnamed Hotel"}</h3>
        <p className="hotel-location">📍 {hotel.location || "Location unavailable"}</p>
        
        <div className="hotel-footer">
          <div className="hotel-price">
            <span className="price-amount">₹{hotel.price || "N/A"}</span>
            <span className="price-night">/ night</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;