import React, { useState } from 'react';
import { FiMapPin, FiMaximize, FiHeart } from 'react-icons/fi';
import './Properties.css';

const Properties = () => {
  const [filter, setFilter] = useState('all');

  const properties = [
    {
      id: 1,
      title: "Modern Luxury Apartment",
      price: "$2,500/mo",
      location: "Downtown, New York",
      beds: 3,
      baths: 2,
      area: "1500 sqft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500",
      type: "rent",
      featured: true
    },
    {
      id: 2,
      title: "Elegant Family Villa",
      price: "$850,000",
      location: "Beverly Hills, CA",
      beds: 5,
      baths: 4,
      area: "3500 sqft",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500",
      type: "sale",
      featured: true
    },
    {
      id: 3,
      title: "Cozy Downtown Studio",
      price: "$1,200/mo",
      location: "Manhattan, NY",
      beds: 1,
      baths: 1,
      area: "650 sqft",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500",
      type: "rent",
      featured: false
    },
    {
      id: 4,
      title: "Penthouse Ocean View",
      price: "$1,200,000",
      location: "Miami Beach, FL",
      beds: 4,
      baths: 3,
      area: "2800 sqft",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500",
      type: "sale",
      featured: true
    },
    {
      id: 5,
      title: "Modern City Apartment",
      price: "$1,800/mo",
      location: "Chicago, IL",
      beds: 2,
      baths: 2,
      area: "1100 sqft",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500",
      type: "rent",
      featured: false
    },
    {
      id: 6,
      title: "Luxury Beach House",
      price: "$950,000",
      location: "Malibu, CA",
      beds: 4,
      baths: 3,
      area: "3200 sqft",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=500",
      type: "sale",
      featured: true
    }
  ];

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(p => p.type === filter);

  return (
    <section id="properties" className="properties">
      <div className="container">
        <h2 className="section-title">Featured Properties</h2>
        <p className="section-subtitle">Discover our hand-picked properties for you</p>
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Properties
          </button>
          <button 
            className={`filter-btn ${filter === 'rent' ? 'active' : ''}`}
            onClick={() => setFilter('rent')}
          >
            For Rent
          </button>
          <button 
            className={`filter-btn ${filter === 'sale' ? 'active' : ''}`}
            onClick={() => setFilter('sale')}
          >
            For Sale
          </button>
        </div>

        <div className="properties-grid">
          {filteredProperties.map(property => (
            <div key={property.id} className="property-card">
              {property.featured && <div className="featured-badge">Featured</div>}
              <button className="favorite-btn"><FiHeart /></button>
              <div className="property-image">
                <img src={property.image} alt={property.title} />
              </div>
              <div className="property-info">
                <h3>{property.title}</h3>
                <div className="location">
                  <FiMapPin /> {property.location}
                </div>
                <div className="price">{property.price}</div>
                <div className="details">
                  <span>🛏️ {property.beds} beds</span>
                  <span>🛁 {property.baths} baths</span>
                  <span>📏 {property.area}</span>
                </div>
                <button className="view-btn">View Details →</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-all">
          <button className="btn-secondary">Browse All Properties</button>
        </div>
      </div>
    </section>
  );
};

export default Properties;