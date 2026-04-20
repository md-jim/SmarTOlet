import React, { useState } from 'react';
import { FiMapPin, FiHome, FiDollarSign, FiSearch } from 'react-icons/fi';
import './SearchBar.css';

const SearchBar = () => {
  const [activeTab, setActiveTab] = useState('rent');

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-card">
          <div className="search-tabs">
            <button 
              className={`tab ${activeTab === 'rent' ? 'active' : ''}`}
              onClick={() => setActiveTab('rent')}
            >
              🏠 For Rent
            </button>
            <button 
              className={`tab ${activeTab === 'sale' ? 'active' : ''}`}
              onClick={() => setActiveTab('sale')}
            >
              💰 For Sale
            </button>
          </div>
          <div className="search-form">
            <div className="input-group">
              <FiMapPin className="input-icon" />
              <input type="text" placeholder="Enter location..." />
            </div>
            <div className="input-group">
              <FiHome className="input-icon" />
              <select>
                <option>Property Type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Villa</option>
                <option>Studio</option>
              </select>
            </div>
            <div className="input-group">
              <FiDollarSign className="input-icon" />
              <select>
                <option>Price Range</option>
                <option>$0 - $1,000</option>
                <option>$1,000 - $2,500</option>
                <option>$2,500 - $5,000</option>
                <option>$5,000+</option>
              </select>
            </div>
            <button className="search-btn">
              <FiSearch /> Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchBar;