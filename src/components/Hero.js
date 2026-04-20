import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [activeTab, setActiveTab] = useState('rent');
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedUpazila, setSelectedUpazila] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  const words = [
    "Find Your Perfect Home",
    "Discover Dream Properties",
    "Find Your Investment"
  ];
  
  const currentWord = words[loopNum % words.length];

  // Location Data
  const locations = {
    divisions: ['Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh'],
    
    districts: {
      'Dhaka': ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail', 'Kishoreganj', 'Manikganj', 'Munshiganj', 'Narsingdi'],
      'Chittagong': ['Chittagong', "Cox's Bazar", 'Comilla', 'Feni', 'Brahmanbaria', 'Rangamati', 'Khagrachari', 'Bandarban'],
      'Rajshahi': ['Rajshahi', 'Bogra', 'Natore', 'Pabna', 'Sirajganj', 'Joypurhat', 'Chapai Nawabganj', 'Naogaon'],
      'Khulna': ['Khulna', 'Jessore', 'Jhenaidah', 'Satkhira', 'Bagerhat', 'Kushtia', 'Chuadanga', 'Magura'],
      'Barisal': ['Barisal', 'Bhola', 'Patuakhali', 'Barguna', 'Jhalokati', 'Pirojpur'],
      'Sylhet': ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
      'Rangpur': ['Rangpur', 'Dinajpur', 'Nilphamari', 'Kurigram', 'Lalmonirhat', 'Thakurgaon', 'Panchagarh'],
      'Mymensingh': ['Mymensingh', 'Jamalpur', 'Netrokona', 'Sherpur']
    },
    
    upazilas: {
      'Dhaka': ['Dhaka Sadar', 'Uttara', 'Gulshan', 'Banani', 'Mohammadpur', 'Mirpur', 'Dhanmondi', 'Motijheel'],
      'Gazipur': ['Gazipur Sadar', 'Tongi', 'Kaliakoir', 'Kaliganj', 'Sreepur', 'Kapasia'],
      'Chittagong': ['Chittagong Sadar', 'Pahartali', 'Panchlaish', 'Double Mooring', 'Kotwali', 'Halishahar'],
      "Cox's Bazar": ["Cox's Bazar Sadar", 'Ramu', 'Ukhia', 'Teknaf', 'Chakaria', 'Maheshkhali'],
      'Rajshahi': ['Rajshahi Sadar', 'Boalia', 'Motihar', 'Shah Makhdum', 'Puthia', 'Charghat'],
      'Khulna': ['Khulna Sadar', 'Sonadanga', 'Khalishpur', 'Daulatpur', 'Harintana', 'Rupsha'],
      'Sylhet': ['Sylhet Sadar', 'Shah Paran', 'Jalalabad', 'Mogla Bazar', 'Kanaighat', 'Zakiganj'],
      'Barisal': ['Barisal Sadar', 'Kawnia', 'Agailjhara', 'Babuganj', 'Bakerganj', 'Banaripara'],
      'Rangpur': ['Rangpur Sadar', 'Pirganj', 'Badarganj', 'Mithapukur', 'Taraganj', 'Kaunia'],
      'Mymensingh': ['Mymensingh Sadar', 'Gouripur', 'Trishal', 'Muktagacha', 'Fulbaria', 'Bhaluka']
    },
    
    areas: {
      'Dhaka Sadar': ['Dhanmondi', 'Gulshan', 'Banani', 'Uttara', 'Mirpur', 'Mohammadpur', 'Old Dhaka', 'Jatrabari'],
      'Uttara': ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5', 'Sector 6', 'Sector 7', 'Sector 8'],
      'Gulshan': ['Gulshan 1', 'Gulshan 2', 'Gulshan Avenue', 'Gulshan Lake Drive'],
      'Banani': ['Banani DOHS', 'Banani Block A', 'Banani Block B', 'Banani Block C', 'Banani Block D'],
      'Mirpur': ['Mirpur 1', 'Mirpur 2', 'Mirpur 6', 'Mirpur 7', 'Mirpur 10', 'Mirpur 11', 'Pallabi', 'Kafrul'],
      'Dhanmondi': ['Dhanmondi 1', 'Dhanmondi 2', 'Dhanmondi 3', 'Dhanmondi 4', 'Dhanmondi 5', 'Dhanmondi 6'],
      'Chittagong Sadar': ['Agrabad', 'GEC', 'Jamal Khan', 'Nasirabad', 'Oxygen', 'Probortak Circle'],
      'Rajshahi Sadar': ['Boalia', 'Motihar', 'Shaheb Bazar', 'Laxmipur', 'Kazla', 'Binodpur'],
      'Khulna Sadar': ['Sonadanga', 'Khalishpur', 'Daulatpur', 'Shiromoni', 'Boyra', 'Moylapota'],
      'Sylhet Sadar': ['Shahjalal Upashahar', 'Mirabazar', 'Zindabazar', 'Amberkhana', 'Kazirbazar']
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }
    }, isDeleting ? 100 : 150);

    return () => clearTimeout(timer);
  }, [text, isDeleting, currentWord, loopNum]);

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
    
    // Scroll to properties section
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
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-wrapper">
          {/* Left Side - Hero Text */}
          <div className="hero-left">
            <h1 className="hero-title">
              <span className="typed-text">{text}</span>
              <span className="cursor">|</span>
            </h1>
            <p className="hero-description">
              Discover thousands of verified properties. Find your perfect home today with our smart matching technology.
            </p>
           
          </div>

          {/* Right Side - Vertical Search Form */}
          <div className="hero-right">
            <div className="search-card">
              <div className="search-header">
                <h3>Find Your Property</h3>
                <p>Search by location</p>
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

              <div className="search-form-vertical">
                {/* Division */}
                <div className="form-row">
                  <div className="form-icon">📌</div>
                  <div className="form-content">
                    <label>Division</label>
                    <select 
                      value={selectedDivision} 
                      onChange={handleDivisionChange}
                      className="search-select"
                    >
                      <option value="">Select Division</option>
                      {locations.divisions.map(division => (
                        <option key={division} value={division}>{division}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* District */}
                <div className="form-row">
                  <div className="form-icon">📍</div>
                  <div className="form-content">
                    <label>District</label>
                    <select 
                      value={selectedDistrict} 
                      onChange={handleDistrictChange}
                      className="search-select"
                      disabled={!selectedDivision}
                    >
                      <option value="">Select District</option>
                      {selectedDivision && locations.districts[selectedDivision]?.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Upazila / Thana */}
                <div className="form-row">
                  <div className="form-icon">🏘️</div>
                  <div className="form-content">
                    <label>Upazila / Thana</label>
                    <select 
                      value={selectedUpazila} 
                      onChange={handleUpazilaChange}
                      className="search-select"
                      disabled={!selectedDistrict}
                    >
                      <option value="">Select Upazila/Thana</option>
                      {selectedDistrict && locations.upazilas[selectedDistrict]?.map(upazila => (
                        <option key={upazila} value={upazila}>{upazila}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Area / Mohalla */}
                <div className="form-row">
                  <div className="form-icon">🏠</div>
                  <div className="form-content">
                    <label>Area / Mohalla</label>
                    <select 
                      value={selectedArea} 
                      onChange={(e) => setSelectedArea(e.target.value)}
                      className="search-select"
                      disabled={!selectedUpazila}
                    >
                      <option value="">Select Area</option>
                      {selectedUpazila && locations.areas[selectedUpazila]?.map(area => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="search-buttons">
                  <button onClick={handleSearch} className="search-btn">
                    🔍 Search Properties
                  </button>
                  <button onClick={resetFilters} className="reset-btn">
                    🔄 Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;