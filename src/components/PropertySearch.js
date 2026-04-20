import React, { useState } from 'react';
import './PropertySearch.css';

const PropertySearch = () => {
  const [activeTab, setActiveTab] = useState('rent');
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedUpazila, setSelectedUpazila] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  // Location Data (same as before)
  const locations = {
    divisions: ['Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh'],
    
    districts: {
      'Dhaka': ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail', 'Kishoreganj', 'Manikganj', 'Munshiganj', 'Narsingdi', 'Gopalganj', 'Madaripur', 'Rajbari', 'Shariatpur', 'Faridpur'],
      'Chittagong': ['Chittagong', "Cox's Bazar", 'Comilla', 'Feni', 'Brahmanbaria', 'Rangamati', 'Khagrachari', 'Bandarban', 'Lakshmipur', 'Noakhali', 'Chandpur'],
      'Rajshahi': ['Rajshahi', 'Bogra', 'Natore', 'Pabna', 'Sirajganj', 'Joypurhat', 'Chapai Nawabganj', 'Naogaon'],
      'Khulna': ['Khulna', 'Jessore', 'Jhenaidah', 'Satkhira', 'Bagerhat', 'Kushtia', 'Chuadanga', 'Magura', 'Narail', 'Meherpur'],
      'Barisal': ['Barisal', 'Bhola', 'Patuakhali', 'Barguna', 'Jhalokati', 'Pirojpur'],
      'Sylhet': ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
      'Rangpur': ['Rangpur', 'Dinajpur', 'Nilphamari', 'Kurigram', 'Lalmonirhat', 'Thakurgaon', 'Panchagarh'],
      'Mymensingh': ['Mymensingh', 'Jamalpur', 'Netrokona', 'Sherpur']
    },
    
    upazilas: {
      'Dhaka': ['Dhaka Sadar', 'Uttara', 'Gulshan', 'Banani', 'Mohammadpur', 'Mirpur', 'Dhanmondi', 'Motijheel', 'Ramna', 'Tejgaon', 'Shahbag'],
      'Gazipur': ['Gazipur Sadar', 'Tongi', 'Kaliakoir', 'Kaliganj', 'Sreepur', 'Kapasia'],
      'Chittagong': ['Chittagong Sadar', 'Pahartali', 'Panchlaish', 'Double Mooring', 'Kotwali', 'Halishahar', 'Bayazid', 'Khulshi'],
      "Cox's Bazar": ["Cox's Bazar Sadar", 'Ramu', 'Ukhia', 'Teknaf', 'Chakaria', 'Maheshkhali'],
      'Rajshahi': ['Rajshahi Sadar', 'Boalia', 'Motihar', 'Shah Makhdum', 'Puthia', 'Charghat'],
      'Khulna': ['Khulna Sadar', 'Sonadanga', 'Khalishpur', 'Daulatpur', 'Harintana', 'Rupsha'],
      'Sylhet': ['Sylhet Sadar', 'Dakshin Surma', 'Golapganj', 'Gowainghat', 'Jaintiapur', 'Kanaighat'],
      'Barisal': ['Barisal Sadar', 'Agailjhara', 'Babuganj', 'Bakerganj', 'Banaripara', 'Gaurnadi'],
      'Rangpur': ['Rangpur Sadar', 'Badarganj', 'Gangachara', 'Kaunia', 'Mithapukur', 'Pirgachha'],
      'Mymensingh': ['Mymensingh Sadar', 'Bhaluka', 'Fulbaria', 'Gaffargaon', 'Gauripur', 'Haluaghat']
    },
    
    areas: {
      'Dhaka Sadar': ['Dhanmondi', 'Gulshan', 'Banani', 'Uttara', 'Mirpur', 'Mohammadpur', 'Old Dhaka', 'Jatrabari', 'Malibagh', 'Shahbag'],
      'Uttara': ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5', 'Sector 6', 'Sector 7', 'Sector 8', 'Sector 9', 'Sector 10'],
      'Gulshan': ['Gulshan 1', 'Gulshan 2', 'Gulshan Avenue', 'Gulshan Lake Drive'],
      'Banani': ['Banani DOHS', 'Banani Block A', 'Banani Block B', 'Banani Block C', 'Banani Block D'],
      'Mirpur': ['Mirpur 1', 'Mirpur 2', 'Mirpur 6', 'Mirpur 7', 'Mirpur 10', 'Mirpur 11', 'Mirpur 12', 'Pallabi', 'Kafrul'],
      'Dhanmondi': ['Dhanmondi 1', 'Dhanmondi 2', 'Dhanmondi 3', 'Dhanmondi 4', 'Dhanmondi 5', 'Dhanmondi 6', 'Dhanmondi 7', 'Dhanmondi 8'],
      'Chittagong Sadar': ['Agrabad', 'GEC', 'Jamal Khan', 'Nasirabad', 'Oxygen', 'Probortak Circle'],
      'Rajshahi Sadar': ['Boalia', 'Motihar', 'Shaheb Bazar', 'Laxmipur', 'Kazla', 'Binodpur'],
      'Khulna Sadar': ['Sonadanga', 'Khalishpur', 'Daulatpur', 'Shiromoni', 'Boyra', 'Moylapota'],
      'Sylhet Sadar': ['Shahjalal Upashahar', 'Mirabazar', 'Zindabazar', 'Amberkhana', 'Kazirbazar']
    }
  };

  const handleDivisionChange = (e) => {
    const division = e.target.value;
    setSelectedDivision(division);
    setSelectedDistrict('');
    setSelectedUpazila('');
    setSelectedArea('');
  };

  const handleDistrictChange = (e) => {
    const district = e.target.value;
    setSelectedDistrict(district);
    setSelectedUpazila('');
    setSelectedArea('');
  };

  const handleUpazilaChange = (e) => {
    const upazila = e.target.value;
    setSelectedUpazila(upazila);
    setSelectedArea('');
  };

  const handleSearch = () => {
    const searchData = {
      type: activeTab,
      division: selectedDivision,
      district: selectedDistrict,
      upazila: selectedUpazila,
      area: selectedArea
    };
    
    console.log('Searching:', searchData);
    alert(`🔍 Searching for ${activeTab === 'rent' ? 'RENT' : 'SALE'} Properties:\n\n📌 Division: ${selectedDivision || 'Any'}\n📍 District: ${selectedDistrict || 'Any'}\n🏘️ Upazila/Thana: ${selectedUpazila || 'Any'}\n🏠 Area/Mohalla: ${selectedArea || 'Any'}`);
    
    // Scroll to properties section after search
    const propertiesSection = document.getElementById('properties');
    if (propertiesSection) {
      setTimeout(() => {
        propertiesSection.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const resetFilters = () => {
    setSelectedDivision('');
    setSelectedDistrict('');
    setSelectedUpazila('');
    setSelectedArea('');
  };

  return (
    <section id="property-search" className="property-search">
      <div className="container">
        <div className="search-container">
          <div className="search-header">
            <h2>Find Your <span className="highlight">Perfect Property</span></h2>
            <p>Search by location - Division, District, Upazila/Thana, and Area</p>
          </div>

          <div className="search-tabs">
            <button 
              className={`tab-btn ${activeTab === 'rent' ? 'active' : ''}`}
              onClick={() => setActiveTab('rent')}
            >
              🏠 For Rent
            </button>
            <button 
              className={`tab-btn ${activeTab === 'sale' ? 'active' : ''}`}
              onClick={() => setActiveTab('sale')}
            >
              💰 For Sale
            </button>
          </div>

          <div className="search-form">
            <div className="form-group">
              <label>📌 Division</label>
              <select 
                value={selectedDivision} 
                onChange={handleDivisionChange}
                className="search-select"
              >
                <option value="">All Divisions</option>
                {locations.divisions.map(division => (
                  <option key={division} value={division}>{division}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>📍 District</label>
              <select 
                value={selectedDistrict} 
                onChange={handleDistrictChange}
                className="search-select"
                disabled={!selectedDivision}
              >
                <option value="">All Districts</option>
                {selectedDivision && locations.districts[selectedDivision]?.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>🏘️ Upazila / Thana</label>
              <select 
                value={selectedUpazila} 
                onChange={handleUpazilaChange}
                className="search-select"
                disabled={!selectedDistrict}
              >
                <option value="">All Upazilas/Thanas</option>
                {selectedDistrict && locations.upazilas[selectedDistrict]?.map(upazila => (
                  <option key={upazila} value={upazila}>{upazila}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>🏠 Area / Mohalla</label>
              <select 
                value={selectedArea} 
                onChange={(e) => setSelectedArea(e.target.value)}
                className="search-select"
                disabled={!selectedUpazila}
              >
                <option value="">All Areas</option>
                {selectedUpazila && locations.areas[selectedUpazila]?.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            <div className="search-actions">
              <button onClick={handleSearch} className="search-btn">
                🔍 Search Properties
              </button>
              <button onClick={resetFilters} className="reset-btn">
                🔄 Reset
              </button>
            </div>
          </div>

          {(selectedDivision || selectedDistrict || selectedUpazila || selectedArea) && (
            <div className="active-filters">
              <span>Active Filters:</span>
              {selectedDivision && <span className="filter-tag">📌 {selectedDivision}</span>}
              {selectedDistrict && <span className="filter-tag">📍 {selectedDistrict}</span>}
              {selectedUpazila && <span className="filter-tag">🏘️ {selectedUpazila}</span>}
              {selectedArea && <span className="filter-tag">🏠 {selectedArea}</span>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PropertySearch;