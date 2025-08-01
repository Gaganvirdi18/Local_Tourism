import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function AddTour() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    price: '',
    days: '',
    pere: '', // Changed from description to pere to match backend
    activity: '',
    tripType: '',
    image: '/Images/1234.jpg' // Default image
  });
  const [selectedImageOption, setSelectedImageOption] = useState('existing');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available images in the public/Images folder
  const availableImages = [
    '/Images/heart-lake-brampton.jpg',
    '/Images/david-dunlap-observatory.jpg',
    '/Images/pama-brampton.jpg',
    '/Images/Gagepark.jpg',
    '/Images/richmond-green-park.jpg',
    '/Images/1234.jpg',
    '/Images/Destination-6.webp',
    '/Images/Destination-7.webp',
    '/Images/Destination-8.webp',
    '/Images/Destination-image-1.webp',
    '/Images/Destination-image-2.webp',
    '/Images/Destination-image-3.webp',
    '/Images/Destination-image-4.webp',
    '/Images/Destination-image-5.webp'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageOptionChange = (option) => {
    setSelectedImageOption(option);
    if (option === 'existing') {
      setFormData(prev => ({ ...prev, image: availableImages[0] }));
    } else {
      setFormData(prev => ({ ...prev, image: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send as JSON instead of FormData
      const response = await fetch('http://localhost:5000/api/admin/destinations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Tour added successfully!');
        navigate('/admin/tours');
      } else {
        const errorData = await response.json();
        alert('Error adding tour: ' + (errorData.error || 'Please try again.'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error adding tour. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="container my-5" 
      style={{ 
        paddingTop: '120px',
        backgroundColor: '#ffffff',
        color: '#000000',
        minHeight: '100vh',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div style={{ 
        padding: '30px', 
        backgroundColor: '#ffffff', 
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e3e6f0'
      }}>
        <h2 style={{ 
          color: '#2c3e50', 
          fontWeight: 'bold',
          marginBottom: '30px'
        }}>Add New Tour</h2>

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Tour Name
              </label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                style={{ 
                  border: '1px solid #ced4da',
                  backgroundColor: '#ffffff',
                  color: '#000000'
                }}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Location
              </label>
              <input
                type="text"
                className="form-control"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                style={{ 
                  border: '1px solid #ced4da',
                  backgroundColor: '#ffffff',
                  color: '#000000'
                }}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Price
              </label>
              <input
                type="text"
                className="form-control"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                placeholder="$299"
                style={{ 
                  border: '1px solid #ced4da',
                  backgroundColor: '#ffffff',
                  color: '#000000'
                }}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Duration (days)
              </label>
              <input
                type="text"
                className="form-control"
                name="days"
                value={formData.days}
                onChange={handleInputChange}
                required
                placeholder="3 Days"
                style={{ 
                  border: '1px solid #ced4da',
                  backgroundColor: '#ffffff',
                  color: '#000000'
                }}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Activity Type
              </label>
              <select
                className="form-control"
                name="activity"
                value={formData.activity}
                onChange={handleInputChange}
                required
                style={{ 
                  border: '1px solid #ced4da',
                  backgroundColor: '#ffffff',
                  color: '#000000'
                }}
              >
                <option value="">Select Activity</option>
                <option value="Adventure">Adventure</option>
                <option value="Cultural">Cultural</option>
                <option value="Nature">Nature</option>
                <option value="Relaxation">Relaxation</option>
                <option value="Family">Family</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Trip Type
              </label>
              <select
                className="form-control"
                name="tripType"
                value={formData.tripType}
                onChange={handleInputChange}
                required
                style={{ 
                  border: '1px solid #ced4da',
                  backgroundColor: '#ffffff',
                  color: '#000000'
                }}
              >
                <option value="">Select Trip Type</option>
                <option value="Day Trip">Day Trip</option>
                <option value="Weekend">Weekend</option>
                <option value="Week Long">Week Long</option>
                <option value="Extended">Extended</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Tour Image
              </label>
              
              {/* Image selection options */}
              <div className="mb-2">
                <div className="form-check form-check-inline">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="imageOption" 
                    id="existingImage"
                    checked={selectedImageOption === 'existing'}
                    onChange={() => handleImageOptionChange('existing')}
                  />
                  <label className="form-check-label" htmlFor="existingImage" style={{ color: '#2c3e50' }}>
                    Choose from existing images
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="imageOption" 
                    id="customImage"
                    checked={selectedImageOption === 'custom'}
                    onChange={() => handleImageOptionChange('custom')}
                  />
                  <label className="form-check-label" htmlFor="customImage" style={{ color: '#2c3e50' }}>
                    Enter custom image path
                  </label>
                </div>
              </div>

              {selectedImageOption === 'existing' ? (
                <select
                  className="form-control"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    border: '1px solid #ced4da',
                    backgroundColor: '#ffffff',
                    color: '#000000'
                  }}
                >
                  {availableImages.map((imagePath, index) => (
                    <option key={index} value={imagePath}>
                      {imagePath.split('/').pop()}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  className="form-control"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="/Images/your-image.jpg"
                  required
                  style={{ 
                    border: '1px solid #ced4da',
                    backgroundColor: '#ffffff',
                    color: '#000000'
                  }}
                />
              )}
            </div>
          </div>

          {formData.image && (
            <div className="mb-3">
              <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
                Image Preview:
              </label>
              <div className="mt-2">
                <img
                  src={formData.image}
                  alt="Preview"
                  style={{
                    maxWidth: '300px',
                    maxHeight: '200px',
                    objectFit: 'cover',
                    border: '1px solid #ced4da',
                    borderRadius: '5px'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            </div>
          )}

          <div className="mb-4">
            <label className="form-label" style={{ color: '#2c3e50', fontWeight: '600' }}>
              Description
            </label>
            <textarea
              className="form-control"
              name="pere"
              value={formData.pere}
              onChange={handleInputChange}
              rows="5"
              required
              placeholder="Enter tour description..."
              style={{ 
                border: '1px solid #ced4da',
                backgroundColor: '#ffffff',
                color: '#000000'
              }}
            ></textarea>
          </div>

          <div className="d-flex justify-content-between">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/admin/tours')}
              style={{ backgroundColor: '#6c757d', borderColor: '#6c757d' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
              style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
            >
              {isSubmitting ? 'Adding Tour...' : 'Add Tour'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTour;
