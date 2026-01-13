import React, { useState, useEffect } from 'react';

// Styles
const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f5f7fa',
    minHeight: '100vh'
  },
  header: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '30px',
    borderRadius: '12px',
    marginBottom: '30px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  headerTitle: {
    margin: '0 0 10px 0',
    fontSize: '32px',
    fontWeight: '600'
  },
  headerSubtitle: {
    margin: 0,
    fontSize: '16px',
    opacity: 0.9
  },
  actionBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
    gap: '15px',
    flexWrap: 'wrap'
  },
  searchInput: {
    padding: '12px 20px',
    fontSize: '15px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    flex: '1',
    minWidth: '250px',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  btnPrimary: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    transition: 'all 0.3s',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  doctorList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '25px',
    marginBottom: '30px'
  },
  doctorCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'all 0.3s',
    border: '1px solid #e1e8ed'
  },
  doctorCardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 6px 20px rgba(0,0,0,0.12)'
  },
  doctorHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '15px'
  },
  doctorName: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#2c3e50',
    margin: '0 0 5px 0'
  },
  doctorSpeciality: {
    color: '#3498db',
    fontSize: '14px',
    fontWeight: '500',
    backgroundColor: '#ebf5fb',
    padding: '4px 12px',
    borderRadius: '20px',
    display: 'inline-block'
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase'
  },
  statusActive: {
    backgroundColor: '#d4edda',
    color: '#155724'
  },
  statusInactive: {
    backgroundColor: '#f8d7da',
    color: '#721c24'
  },
  doctorInfo: {
    marginTop: '15px'
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 0',
    fontSize: '14px',
    color: '#555'
  },
  infoLabel: {
    fontWeight: '600',
    color: '#2c3e50',
    marginRight: '8px',
    minWidth: '100px'
  },
  cardActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
    paddingTop: '15px',
    borderTop: '1px solid #e1e8ed'
  },
  btnEdit: {
    backgroundColor: '#f39c12',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    flex: 1,
    transition: 'all 0.3s'
  },
  btnDelete: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    flex: 1,
    transition: 'all 0.3s'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px'
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    maxWidth: '600px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
  },
  modalHeader: {
    fontSize: '24px',
    fontWeight: '600',
    marginBottom: '25px',
    color: '#2c3e50',
    paddingBottom: '15px',
    borderBottom: '2px solid #e1e8ed'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#2c3e50',
    fontSize: '14px'
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '15px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s',
    boxSizing: 'border-box'
  },
  select: {
    width: '100%',
    padding: '12px',
    fontSize: '15px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
    boxSizing: 'border-box'
  },
  formActions: {
    display: 'flex',
    gap: '15px',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '2px solid #e1e8ed'
  },
  btnSuccess: {
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    flex: 1,
    transition: 'all 0.3s'
  },
  btnCancel: {
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    flex: 1,
    transition: 'all 0.3s'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '18px',
    color: '#7f8c8d'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  },
  emptyStateIcon: {
    fontSize: '64px',
    marginBottom: '20px',
    opacity: 0.3
  },
  emptyStateText: {
    fontSize: '18px',
    color: '#7f8c8d',
    marginBottom: '20px'
  }
};

const DoctorManagementSystem = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const API_URL = 'http://localhost:3000/api/doctors';

  // Initial form state
  const initialFormState = {
    doctor_fname: '',
    doctor_lname: '',
    doctor_phone: '',
    doctor_Email: '',
    doctor_Speciality: '',
    doctor_dob: '',
    doctor_Location: '',
    doctor_gender: 'Male',
    doctor_qualification: '',
    doctor_experience_years: 0,
    doctor_license_number: '',
    doctor_consultation_fee: '',
    doctor_address: '',
    doctor_city: '',
    doctor_state: '',
    doctor_pincode: '',
    doctor_available_days: '',
    doctor_available_time: '',
    doctor_status: 'Active',
    doctor_emergency_contact: ''
  };

  const [formData, setFormData] = useState(initialFormState);

  // Fetch all doctors
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const result = await response.json();
      if (result.success) {
        setDoctors(result.data);
        setFilteredDoctors(result.data);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      alert('Failed to fetch doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Search functionality
  useEffect(() => {
    const filtered = doctors.filter(doctor =>
      doctor.doctor_fname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.doctor_lname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.doctor_Speciality.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (doctor.doctor_Location && doctor.doctor_Location.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredDoctors(filtered);
  }, [searchTerm, doctors]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Open modal for creating new doctor
  const handleAddDoctor = () => {
    setEditMode(false);
    setFormData(initialFormState);
    setShowModal(true);
  };

  // Open modal for editing doctor
  const handleEditDoctor = (doctor) => {
    setEditMode(true);
    setCurrentDoctor(doctor);
    setFormData({
      doctor_fname: doctor.doctor_fname || '',
      doctor_lname: doctor.doctor_lname || '',
      doctor_phone: doctor.doctor_phone || '',
      doctor_Email: doctor.doctor_Email || '',
      doctor_Speciality: doctor.doctor_Speciality || '',
      doctor_dob: doctor.doctor_dob ? doctor.doctor_dob.split('T')[0] : '',
      doctor_Location: doctor.doctor_Location || '',
      doctor_gender: doctor.doctor_gender || 'Male',
      doctor_qualification: doctor.doctor_qualification || '',
      doctor_experience_years: doctor.doctor_experience_years || 0,
      doctor_license_number: doctor.doctor_license_number || '',
      doctor_consultation_fee: doctor.doctor_consultation_fee || '',
      doctor_address: doctor.doctor_address || '',
      doctor_city: doctor.doctor_city || '',
      doctor_state: doctor.doctor_state || '',
      doctor_pincode: doctor.doctor_pincode || '',
      doctor_available_days: doctor.doctor_available_days || '',
      doctor_available_time: doctor.doctor_available_time || '',
      doctor_status: doctor.doctor_status || 'Active',
      doctor_emergency_contact: doctor.doctor_emergency_contact || ''
    });
    setShowModal(true);
  };

  // Submit form (Create or Update)
  const handleSubmit = async () => {
    // Validation
    if (!formData.doctor_fname || !formData.doctor_lname || !formData.doctor_phone || 
        !formData.doctor_Speciality || !formData.doctor_dob) {
      alert('Please fill all required fields');
      return;
    }

    try {
      const url = editMode ? `${API_URL}/${currentDoctor.doctor_id}` : API_URL;
      const method = editMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        alert(editMode ? 'Doctor updated successfully!' : 'Doctor created successfully!');
        setShowModal(false);
        fetchDoctors();
      } else {
        alert(result.message || 'Operation failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred');
    }
  };

  // Delete doctor
  const handleDeleteDoctor = async (doctorId) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${doctorId}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (result.success) {
        alert('Doctor deleted successfully!');
        fetchDoctors();
      } else {
        alert(result.message || 'Delete failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred');
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>🏥 StanLifeCare - Doctor Management</h1>
        <p style={styles.headerSubtitle}>Manage and organize doctor information efficiently</p>
      </header>

      {/* Action Bar */}
      <div style={styles.actionBar}>
        <input
          type="text"
          placeholder="🔍 Search by name, speciality, or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <button
          onClick={handleAddDoctor}
          style={styles.btnPrimary}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          ➕ Add New Doctor
        </button>
      </div>

      {/* Doctor List */}
      {loading ? (
        <div style={styles.loading}>Loading doctors...</div>
      ) : filteredDoctors.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyStateIcon}>👨‍⚕️</div>
          <p style={styles.emptyStateText}>
            {searchTerm ? 'No doctors found matching your search' : 'No doctors available. Add your first doctor!'}
          </p>
        </div>
      ) : (
        <div style={styles.doctorList}>
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.doctor_id}
              style={{
                ...styles.doctorCard,
                ...(hoveredCard === doctor.doctor_id ? styles.doctorCardHover : {})
              }}
              onMouseEnter={() => setHoveredCard(doctor.doctor_id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.doctorHeader}>
                <div>
                  <h3 style={styles.doctorName}>
                    Dr. {doctor.doctor_fname} {doctor.doctor_lname}
                  </h3>
                  <span style={styles.doctorSpeciality}>{doctor.doctor_Speciality}</span>
                </div>
                <span style={{
                  ...styles.statusBadge,
                  ...(doctor.doctor_status === 'Active' ? styles.statusActive : styles.statusInactive)
                }}>
                  {doctor.doctor_status}
                </span>
              </div>

              <div style={styles.doctorInfo}>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>📞 Phone:</span>
                  <span>{doctor.doctor_phone}</span>
                </div>
                {doctor.doctor_Email && (
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>✉️ Email:</span>
                    <span>{doctor.doctor_Email}</span>
                  </div>
                )}
                {doctor.doctor_Location && (
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>📍 Location:</span>
                    <span>{doctor.doctor_Location}</span>
                  </div>
                )}
                {doctor.doctor_experience_years > 0 && (
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>💼 Experience:</span>
                    <span>{doctor.doctor_experience_years} years</span>
                  </div>
                )}
                {doctor.doctor_consultation_fee && (
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>💰 Fee:</span>
                    <span>₹{doctor.doctor_consultation_fee}</span>
                  </div>
                )}
              </div>

              <div style={styles.cardActions}>
                <button
                  onClick={() => handleEditDoctor(doctor)}
                  style={styles.btnEdit}
                  onMouseOver={(e) => e.target.style.opacity = '0.8'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDeleteDoctor(doctor.doctor_id)}
                  style={styles.btnDelete}
                  onMouseOver={(e) => e.target.style.opacity = '0.8'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for Add/Edit */}
      {showModal && (
        <div style={styles.modal} onClick={() => setShowModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={styles.modalHeader}>
              {editMode ? '✏️ Edit Doctor' : '➕ Add New Doctor'}
            </h2>

            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>First Name *</label>
                  <input
                    type="text"
                    name="doctor_fname"
                    value={formData.doctor_fname}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Last Name *</label>
                  <input
                    type="text"
                    name="doctor_lname"
                    value={formData.doctor_lname}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Phone *</label>
                  <input
                    type="tel"
                    name="doctor_phone"
                    value={formData.doctor_phone}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Email</label>
                  <input
                    type="email"
                    name="doctor_Email"
                    value={formData.doctor_Email}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Speciality *</label>
                  <input
                    type="text"
                    name="doctor_Speciality"
                    value={formData.doctor_Speciality}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Date of Birth *</label>
                  <input
                    type="date"
                    name="doctor_dob"
                    value={formData.doctor_dob}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Gender</label>
                  <select
                    name="doctor_gender"
                    value={formData.doctor_gender}
                    onChange={handleInputChange}
                    style={styles.select}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Status</label>
                  <select
                    name="doctor_status"
                    value={formData.doctor_status}
                    onChange={handleInputChange}
                    style={styles.select}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Qualification</label>
                  <input
                    type="text"
                    name="doctor_qualification"
                    value={formData.doctor_qualification}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="e.g., MBBS, MD"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Experience (years)</label>
                  <input
                    type="number"
                    name="doctor_experience_years"
                    value={formData.doctor_experience_years}
                    onChange={handleInputChange}
                    style={styles.input}
                    min="0"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>License Number</label>
                  <input
                    type="text"
                    name="doctor_license_number"
                    value={formData.doctor_license_number}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Consultation Fee (₹)</label>
                  <input
                    type="number"
                    name="doctor_consultation_fee"
                    value={formData.doctor_consultation_fee}
                    onChange={handleInputChange}
                    style={styles.input}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Address</label>
                <input
                  type="text"
                  name="doctor_address"
                  value={formData.doctor_address}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>City</label>
                  <input
                    type="text"
                    name="doctor_city"
                    value={formData.doctor_city}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>State</label>
                  <input
                    type="text"
                    name="doctor_state"
                    value={formData.doctor_state}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Pincode</label>
                  <input
                    type="text"
                    name="doctor_pincode"
                    value={formData.doctor_pincode}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Location</label>
                <input
                  type="text"
                  name="doctor_Location"
                  value={formData.doctor_Location}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Available Days</label>
                  <input
                    type="text"
                    name="doctor_available_days"
                    value={formData.doctor_available_days}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="e.g., Mon,Tue,Wed"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Available Time</label>
                  <input
                    type="text"
                    name="doctor_available_time"
                    value={formData.doctor_available_time}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="e.g., 9:00 AM - 5:00 PM"
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Emergency Contact</label>
                <input
                  type="tel"
                  name="doctor_emergency_contact"
                  value={formData.doctor_emergency_contact}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.formActions}>
                <button
                  onClick={handleSubmit}
                  style={styles.btnSuccess}
                  onMouseOver={(e) => e.target.style.opacity = '0.9'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  {editMode ? '💾 Update Doctor' : '➕ Create Doctor'}
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  style={styles.btnCancel}
                  onMouseOver={(e) => e.target.style.opacity = '0.9'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  ❌ Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorManagementSystem;