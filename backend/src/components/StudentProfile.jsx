import React, { useState } from 'react';
import './StudentProfile.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const StudentProfile = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('My Courses');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('profile');
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [expandedSections, setExpandedSections] = useState(['basic-details']); // Track expanded sections

  // Form state for Profile
  const [profileData, setProfileData] = useState({
    firstName: 'Venkata navadheer',
    lastName: 'Kosana',
    ircName: '',
    gender: '',
    dateOfBirth: '',
    linkedin: '',
    github: '',
    twitter: '',
    portfolio: '',
    resume: null
  });

  // Form state for Contact Details
  const [contactData, setContactData] = useState({
    phoneNumber: '',
    whatsappSame: '',
    email: '',
    whatsappUpdates: false
  });

  // Form state for Current Address
  const [addressData, setAddressData] = useState({
    addressLine1: '',
    addressLine2: '',
    country: '',
    postalCode: '',
    state: '',
    district: '',
    city: ''
  });

  // Form state for Current Expertise
  const [expertiseData, setExpertiseData] = useState({
    codingLevel: '',
    hasLaptop: '',
    technicalSkills: ''
  });

  // Form state for Your Preference
  const [preferenceData, setPreferenceData] = useState({
    jobLooking: '',
    expectedCTC: '',
    jobLocation: ''
  });

  // Form state for Academic Background
  const [academicData, setAcademicData] = useState({
    level: '',
    institution: '',
    course: '',
    score: '',
    graduationYear: ''
  });

  // List of education entries (for multiple degrees)
  const [educationList, setEducationList] = useState([]);

  // Form state for Employment History
  const [employmentData, setEmploymentData] = useState({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  // List of employment entries (for multiple jobs)
  const [employmentList, setEmploymentList] = useState([]);

  // Get user initials from email or name
  const getUserInitials = (user) => {
    if (user.name) {
      return user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    } else if (user.email) {
      return user.email.substring(0, 2).toUpperCase();
    }
    return 'JK';
  };

  const menuItems = [
    { name: 'Dashboard', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    ), path: '/dashboard' },
    { name: 'Quizzes', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 12l2 2 4-4"/>
        <path d="M21 12c.552 0 1-.448 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1h18z"/>
        <path d="M3 12v7c0 .552.448 1 1 1h16c.552 0 1-.448 1-1v-7"/>
      </svg>
    ), path: '/quizzes' },
    { name: 'My Courses', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ), path: '/courses' },
    { name: 'Reports', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ), path: '/reports' },
    { name: 'Assignments', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14,2 14,8 20,8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10,9 9,9 8,9"/>
      </svg>
    ), path: '/assignments' },
    { name: 'Resources', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
      </svg>
    ), path: '/resources' },
    { name: 'AI Assessment G...', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a3 3 0 0 0-3 3c0 1.642-1.358 3-3 3s-3-1.358-3-3 1.358-3 3-3"/>
        <path d="M12 22a3 3 0 0 0 3-3c0-1.642 1.358-3 3-3s3 1.358 3 3-1.358 3-3 3"/>
        <path d="M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0"/>
      </svg>
    ), path: '/ai-assessment' },
    { name: 'Daily Test', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ), path: '/daily-test' },
    { name: 'Assessment', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22,4 12,14.01 9,11.01"/>
      </svg>
    ), path: '/assessment' },
    { name: 'Practice Coding', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16,18 22,12 16,6"/>
        <polyline points="8,6 2,12 8,18"/>
      </svg>
    ), path: '/practice' },
    { name: 'Studio', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M23 7l-7 5 7 5V7z"/>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ), path: '/studio' }
  ];

  // Profile sections with dynamic active states and expandability
  const profileSections = [
    {
      id: 'basic-details',
      title: 'Basic Details',
      completed: true,
      expanded: expandedSections.includes('basic-details'),
      subsections: [
        { id: 'profile', title: 'Profile', completed: true, active: activeSection === 'profile' },
        { id: 'contact-details', title: 'Contact Details', completed: true, active: activeSection === 'contact-details' },
        { id: 'current-address', title: 'Current Address', completed: true, active: activeSection === 'current-address' },
        { id: 'current-expertise', title: 'Current Expertise', completed: true, active: activeSection === 'current-expertise' },
        { id: 'your-preference', title: 'Your Preference', completed: true, active: activeSection === 'your-preference' }
      ]
    },
    {
      id: 'education-details',
      title: 'Education Details',
      completed: true,
      expanded: expandedSections.includes('education-details'),
      subsections: [
        { id: 'academic-background', title: 'Academic Background', completed: true, active: activeSection === 'academic-background' }
      ]
    },
    {
      id: 'work-experience',
      title: 'Work Experience',
      completed: true,
      expanded: expandedSections.includes('work-experience'),
      subsections: [
        { id: 'employment-history', title: 'Employment History', completed: true, active: activeSection === 'employment-history' }
      ]
    }
  ];

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/student-profile' && path !== '/courses') {
      window.location.href = path;
    }
  };

  const handleProfileInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setContactData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddressInputChange = (e) => {
    const { name, value } = e.target;
    setAddressData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExpertiseInputChange = (e) => {
    const { name, value } = e.target;
    setExpertiseData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePreferenceInputChange = (e) => {
    const { name, value } = e.target;
    setPreferenceData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAcademicInputChange = (e) => {
    const { name, value } = e.target;
    setAcademicData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmploymentInputChange = (e) => {
    const { name, value } = e.target;
    setEmploymentData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 10 * 1024 * 1024) { // 10MB limit
      setProfilePhoto(file);
    } else {
      alert('File size should be less than 10MB');
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileData(prev => ({
        ...prev,
        resume: file
      }));
    }
  };

  const handleAddEducation = () => {
    if (academicData.level && academicData.institution) {
      setEducationList(prev => [...prev, { ...academicData, id: Date.now() }]);
      setAcademicData({
        level: '',
        institution: '',
        course: '',
        score: '',
        graduationYear: ''
      });
      alert('Education added successfully! 📚');
    } else {
      alert('Please fill in at least Level and Institution fields');
    }
  };

  const handleAddEmployment = () => {
    if (employmentData.company && employmentData.position) {
      setEmploymentList(prev => [...prev, { ...employmentData, id: Date.now() }]);
      setEmploymentData({
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      });
      alert('Employment added successfully! 💼');
    } else {
      alert('Please fill in at least Company and Position fields');
    }
  };

  const handleSaveNext = () => {
    if (activeSection === 'profile') {
      console.log('Saving profile data:', profileData);
      alert('Profile saved successfully! 🎉');
    } else if (activeSection === 'contact-details') {
      console.log('Saving contact data:', contactData);
      alert('Contact details saved successfully! 🎉');
    } else if (activeSection === 'current-address') {
      console.log('Saving address data:', addressData);
      alert('Current address saved successfully! 🎉');
    } else if (activeSection === 'current-expertise') {
      console.log('Saving expertise data:', expertiseData);
      alert('Current expertise saved successfully! 🎉');
    } else if (activeSection === 'your-preference') {
      console.log('Saving preference data:', preferenceData);
      alert('Your preference saved successfully! 🎉');
    } else if (activeSection === 'academic-background') {
      console.log('Saving academic data:', academicData);
      console.log('Education list:', educationList);
      alert('Academic background saved successfully! 🎉');
    } else if (activeSection === 'employment-history') {
      console.log('Saving employment data:', employmentData);
      console.log('Employment list:', employmentList);
      alert('Employment history saved successfully! 🎉');
    }
  };

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => {
      if (prev.includes(sectionId)) {
        return prev.filter(id => id !== sectionId);
      } else {
        return [...prev, sectionId];
      }
    });
  };

  const handleSubsectionClick = (subsectionId) => {
    setActiveSection(subsectionId);
  };

  // Get main form title based on active section
  const getFormTitle = () => {
    if (activeSection.includes('academic') || activeSection.includes('education')) {
      return 'Education Details';
    } else if (activeSection.includes('employment') || activeSection.includes('work')) {
      return 'Work Experience';
    }
    return 'Basic Details';
  };

  // Render content based on active section
  const renderSectionContent = () => {
    switch (activeSection) {
      case 'contact-details':
        return (
          <div className="contact-details-form-content">
            <div className="contact-details-section">
              <h2 className="contact-details-section-title">Contact Details</h2>
              <p className="contact-details-section-description">
                Provide your contact information for communication and verification purposes.
              </p>
            </div>

            <div className="contact-details-form-group">
              <label className="contact-details-form-label">Registered Phone Number</label>
              <div className="contact-details-input-with-button">
                <input
                  type="tel"
                  name="phoneNumber"
                  value={contactData.phoneNumber}
                  onChange={handleContactInputChange}
                  className="contact-details-form-input"
                  placeholder="Enter phone number"
                />
                <button className="contact-details-update-btn">Update</button>
              </div>
            </div>

            <div className="contact-details-form-group">
              <label className="contact-details-form-label">Is this same as your WhatsApp Number?</label>
              <div className="contact-details-radio-group">
                <label className="contact-details-radio-option">
                  <input
                    type="radio"
                    name="whatsappSame"
                    value="yes"
                    checked={contactData.whatsappSame === 'yes'}
                    onChange={handleContactInputChange}
                  />
                  <span className="contact-details-radio-text">Yes</span>
                </label>
                <label className="contact-details-radio-option">
                  <input
                    type="radio"
                    name="whatsappSame"
                    value="no"
                    checked={contactData.whatsappSame === 'no'}
                    onChange={handleContactInputChange}
                  />
                  <span className="contact-details-radio-text">No</span>
                </label>
              </div>
            </div>

            <div className="contact-details-form-group">
              <label className="contact-details-form-label">Email ID</label>
              <div className="contact-details-input-with-button">
                <input
                  type="email"
                  name="email"
                  value={contactData.email}
                  onChange={handleContactInputChange}
                  className="contact-details-form-input"
                  placeholder="Enter email"
                />
                <button className="contact-details-update-btn">Update</button>
              </div>
            </div>

            <div className="contact-details-form-group">
              <div className="contact-details-checkbox-group">
                <label className="contact-details-checkbox-option">
                  <input
                    type="checkbox"
                    name="whatsappUpdates"
                    checked={contactData.whatsappUpdates}
                    onChange={handleContactInputChange}
                  />
                  <span className="contact-details-checkbox-text">I would like to receive updates in WhatsApp.</span>
                </label>
              </div>
            </div>

            <div className="contact-details-form-actions">
              <button 
                className="contact-details-save-btn"
                onClick={handleSaveNext}
              >
                Save & Next
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </button>
            </div>
          </div>
        );

      case 'current-address':
        return (
          <div className="current-address-form-content">
            <div className="current-address-section">
              <h2 className="current-address-section-title">Current Address</h2>
              <p className="current-address-section-description">
                Please provide your current residential address for verification and communication purposes.
              </p>
            </div>

            <div className="current-address-form-group">
              <label className="current-address-form-label">Address Line 1</label>
              <input
                type="text"
                name="addressLine1"
                value={addressData.addressLine1}
                onChange={handleAddressInputChange}
                className="current-address-form-input"
                placeholder="Address Line 1"
              />
            </div>

            <div className="current-address-form-group">
              <label className="current-address-form-label">Address Line 2</label>
              <input
                type="text"
                name="addressLine2"
                value={addressData.addressLine2}
                onChange={handleAddressInputChange}
                className="current-address-form-input"
                placeholder="Address Line 2"
              />
            </div>

            <div className="current-address-form-row">
              <div className="current-address-form-group">
                <label className="current-address-form-label">Country</label>
                <input
                  type="text"
                  name="country"
                  value={addressData.country}
                  onChange={handleAddressInputChange}
                  className="current-address-form-input"
                  placeholder="Country"
                />
              </div>
              <div className="current-address-form-group">
                <label className="current-address-form-label">Postal/Pin Code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={addressData.postalCode}
                  onChange={handleAddressInputChange}
                  className="current-address-form-input"
                  placeholder="Pin Code"
                />
              </div>
            </div>

            <div className="current-address-form-row">
              <div className="current-address-form-group">
                <label className="current-address-form-label">State</label>
                <input
                  type="text"
                  name="state"
                  value={addressData.state}
                  onChange={handleAddressInputChange}
                  className="current-address-form-input"
                  placeholder="State"
                />
              </div>
              <div className="current-address-form-group">
                <label className="current-address-form-label">District</label>
                <input
                  type="text"
                  name="district"
                  value={addressData.district}
                  onChange={handleAddressInputChange}
                  className="current-address-form-input"
                  placeholder="District"
                />
              </div>
            </div>

            <div className="current-address-form-group">
              <label className="current-address-form-label">City/Town</label>
              <input
                type="text"
                name="city"
                value={addressData.city}
                onChange={handleAddressInputChange}
                className="current-address-form-input"
                placeholder="City/Town"
              />
            </div>

            <div className="current-address-form-actions">
              <button 
                className="current-address-save-btn"
                onClick={handleSaveNext}
              >
                Save & Next
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </button>
            </div>
          </div>
        );

      case 'current-expertise':
        return (
          <div className="current-expertise-form-content">
            <div className="current-expertise-section">
              <h2 className="current-expertise-section-title">Current Expertise</h2>
            </div>

            <div className="current-expertise-form-group">
              <label className="current-expertise-form-label">Current Coding Level</label>
              <input
                type="text"
                name="codingLevel"
                value={expertiseData.codingLevel}
                onChange={handleExpertiseInputChange}
                className="current-expertise-form-input"
                placeholder="e.g., I have basic knowledge in coding"
              />
            </div>

            <div className="current-expertise-form-group">
              <label className="current-expertise-form-label">Do you have a Laptop/Computer?</label>
              <div className="current-expertise-radio-group">
                <label className="current-expertise-radio-option">
                  <input
                    type="radio"
                    name="hasLaptop"
                    value="yes"
                    checked={expertiseData.hasLaptop === 'yes'}
                    onChange={handleExpertiseInputChange}
                  />
                  <span className="current-expertise-radio-text">Yes</span>
                </label>
                <label className="current-expertise-radio-option">
                  <input
                    type="radio"
                    name="hasLaptop"
                    value="no"
                    checked={expertiseData.hasLaptop === 'no'}
                    onChange={handleExpertiseInputChange}
                  />
                  <span className="current-expertise-radio-text">No</span>
                </label>
              </div>
            </div>

            <div className="current-expertise-form-group">
              <label className="current-expertise-form-label">Technical Skills (if any)</label>
              <input
                type="text"
                name="technicalSkills"
                value={expertiseData.technicalSkills}
                onChange={handleExpertiseInputChange}
                className="current-expertise-form-input"
                placeholder="Add skills/frameworks you know"
              />
            </div>

            <div className="current-expertise-form-actions">
              <button 
                className="current-expertise-save-btn"
                onClick={handleSaveNext}
              >
                Save & Next
              </button>
            </div>
          </div>
        );

      case 'your-preference':
        return (
          <div className="your-preference-form-content">
            <div className="your-preference-section">
              <h2 className="your-preference-section-title">Your Preference</h2>
            </div>

            <div className="your-preference-form-group">
              <label className="your-preference-form-label">Are you actively looking for jobs?</label>
              <input
                type="text"
                name="jobLooking"
                value={preferenceData.jobLooking}
                onChange={handlePreferenceInputChange}
                className="your-preference-form-input"
                placeholder="e.g., Passively Looking"
              />
            </div>

            <div className="your-preference-form-group">
              <label className="your-preference-form-label">Expected CTC</label>
              <input
                type="text"
                name="expectedCTC"
                value={preferenceData.expectedCTC}
                onChange={handlePreferenceInputChange}
                className="your-preference-form-input"
                placeholder=">18 Lakh Per Annum"
              />
            </div>

            <div className="your-preference-form-group">
              <label className="your-preference-form-label">Preferred Job Location</label>
              <input
                type="text"
                name="jobLocation"
                value={preferenceData.jobLocation}
                onChange={handlePreferenceInputChange}
                className="your-preference-form-input"
                placeholder="e.g., Bangalore"
              />
            </div>

            <div className="your-preference-form-actions">
              <button 
                className="your-preference-save-btn"
                onClick={handleSaveNext}
              >
                Save & Next
              </button>
            </div>
          </div>
        );

      case 'academic-background':
        return (
          <div className="academic-background-form-content">
            <div className="academic-background-section">
              <h2 className="academic-background-section-title">Academic Background</h2>
              <p className="academic-background-section-description">
                Provide details about your educational qualifications and achievements.
              </p>
            </div>

            <div className="academic-background-form-row">
              <div className="academic-background-form-group">
                <label className="academic-background-form-label">Level</label>
                <input
                  type="text"
                  name="level"
                  value={academicData.level}
                  onChange={handleAcademicInputChange}
                  className="academic-background-form-input"
                  placeholder="e.g., 10th, 12th, Bachelor's, Master's"
                />
              </div>
              <div className="academic-background-form-group">
                <label className="academic-background-form-label">Institution</label>
                <input
                  type="text"
                  name="institution"
                  value={academicData.institution}
                  onChange={handleAcademicInputChange}
                  className="academic-background-form-input"
                  placeholder="Enter institution name"
                />
              </div>
            </div>

            <div className="academic-background-form-row">
              <div className="academic-background-form-group">
                <label className="academic-background-form-label">Course</label>
                <input
                  type="text"
                  name="course"
                  value={academicData.course}
                  onChange={handleAcademicInputChange}
                  className="academic-background-form-input"
                  placeholder="e.g., B.Tech, M.Sc, etc."
                />
              </div>
              <div className="academic-background-form-group">
                <label className="academic-background-form-label">Score</label>
                <input
                  type="text"
                  name="score"
                  value={academicData.score}
                  onChange={handleAcademicInputChange}
                  className="academic-background-form-input"
                  placeholder="e.g., 85% or 8.5 CGPA"
                />
              </div>
            </div>

            <div className="academic-background-form-group">
              <label className="academic-background-form-label">Graduation Year</label>
              <input
                type="text"
                name="graduationYear"
                value={academicData.graduationYear}
                onChange={handleAcademicInputChange}
                className="academic-background-form-input"
                placeholder="e.g., 2023"
              />
            </div>

            <div className="academic-background-form-actions">
              <button 
                className="academic-background-add-btn"
                onClick={handleAddEducation}
              >
                Add Education
              </button>
              <button 
                className="academic-background-save-btn"
                onClick={handleSaveNext}
              >
                Save & Next
              </button>
            </div>

            {/* Display added education entries */}
            {educationList.length > 0 && (
              <div className="academic-background-list">
                <h3 className="academic-background-list-title">Added Education:</h3>
                {educationList.map((education, index) => (
                  <div key={education.id} className="academic-background-list-item">
                    <strong>{education.level}</strong> - {education.course} from {education.institution}
                    {education.score && ` (${education.score})`}
                    {education.graduationYear && ` - ${education.graduationYear}`}
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'employment-history':
        return (
          <div className="employment-history-form-content">
            <div className="employment-history-section">
              <h2 className="employment-history-section-title">Employment History</h2>
              <p className="employment-history-section-description">
                Add your work experience and employment history.
              </p>
            </div>

            <div className="employment-history-form-card">
              <h3 className="employment-history-form-card-title">Add New Employment</h3>
              
              <div className="employment-history-form-row">
                <div className="employment-history-form-group">
                  <label className="employment-history-form-label">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={employmentData.company}
                    onChange={handleEmploymentInputChange}
                    className="employment-history-form-input"
                    placeholder="Company name"
                  />
                </div>
                <div className="employment-history-form-group">
                  <label className="employment-history-form-label">Position</label>
                  <input
                    type="text"
                    name="position"
                    value={employmentData.position}
                    onChange={handleEmploymentInputChange}
                    className="employment-history-form-input"
                    placeholder="Job title"
                  />
                </div>
              </div>

              <div className="employment-history-form-row">
                <div className="employment-history-form-group">
                  <label className="employment-history-form-label">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={employmentData.startDate}
                    onChange={handleEmploymentInputChange}
                    className="employment-history-form-input employment-history-date-input"
                    placeholder="dd-mm-yyyy"
                  />
                </div>
                <div className="employment-history-form-group">
                  <label className="employment-history-form-label">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={employmentData.endDate}
                    onChange={handleEmploymentInputChange}
                    className="employment-history-form-input employment-history-date-input"
                    placeholder="dd-mm-yyyy"
                  />
                </div>
              </div>

              <div className="employment-history-form-group">
                <label className="employment-history-form-label">Description</label>
                <textarea
                  name="description"
                  value={employmentData.description}
                  onChange={handleEmploymentInputChange}
                  className="employment-history-form-textarea"
                  placeholder="Describe your role and responsibilities"
                  rows="4"
                />
              </div>

              <div className="employment-history-form-card-actions">
                <button 
                  className="employment-history-add-btn"
                  onClick={handleAddEmployment}
                >
                  Add Employment
                </button>
              </div>
            </div>

            <div className="employment-history-form-actions">
              <button 
                className="employment-history-save-btn"
                onClick={handleSaveNext}
              >
                Save
              </button>
            </div>

            {/* Display added employment entries */}
            {employmentList.length > 0 && (
              <div className="employment-history-list">
                <h3 className="employment-history-list-title">Added Employment History:</h3>
                {employmentList.map((employment, index) => (
                  <div key={employment.id} className="employment-history-list-item">
                    <div className="employment-history-list-header">
                      <strong>{employment.position}</strong> at {employment.company}
                    </div>
                    <div className="employment-history-list-dates">
                      {employment.startDate} - {employment.endDate || 'Present'}
                    </div>
                    {employment.description && (
                      <div className="employment-history-list-description">
                        {employment.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        // Profile section content (default)
        return (
          <div className="student-profile-form-content">
            <div className="student-profile-section">
              <h2 className="student-profile-section-title">Profile</h2>
              <p className="student-profile-section-description">
                Information you provide will be used for IRC Certificate etc.. Write your Name and other details carefully, just as you would in an official document.
              </p>
            </div>

            <div className="student-profile-form-section">
              <h3 className="student-profile-field-title">Photo</h3>
              <p className="student-profile-field-description">
                This will be your profile photo. Same will be used for exams, placements etc..
              </p>

              <div className="student-profile-photo-upload">
                <div className="student-profile-photo-box">
                  {profilePhoto ? (
                    <img 
                      src={URL.createObjectURL(profilePhoto)} 
                      alt="Profile" 
                      className="student-profile-photo-preview"
                    />
                  ) : (
                    <div className="student-profile-photo-placeholder">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="17,8 12,3 7,8"/>
                        <line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  id="photo-upload"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handlePhotoUpload}
                  className="student-profile-file-input"
                />
                <label htmlFor="photo-upload" className="student-profile-upload-btn">
                  Upload Photo
                </label>
                <p className="student-profile-file-note">PNG, JPG up to 10MB</p>
              </div>
            </div>

            <div className="student-profile-form-row">
              <div className="student-profile-form-group">
                <label className="student-profile-form-label">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={profileData.firstName}
                  onChange={handleProfileInputChange}
                  className="student-profile-form-input"
                  placeholder="Ex: Sachin"
                />
                <p className="student-profile-form-hint">Ex: Sachin</p>
              </div>
              <div className="student-profile-form-group">
                <label className="student-profile-form-label">Surname/Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={profileData.lastName}
                  onChange={handleProfileInputChange}
                  className="student-profile-form-input"
                  placeholder="Ex: Tendulkar"
                />
                <p className="student-profile-form-hint">Ex: Tendulkar</p>
              </div>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">IRC Certificate Name</label>
              <input
                type="text"
                name="ircName"
                value={profileData.ircName}
                onChange={handleProfileInputChange}
                className="student-profile-form-input"
                placeholder="Enter your full name as per your government ID"
              />
              <p className="student-profile-form-hint">Enter your full name as per your government ID.</p>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">Gender</label>
              <div className="student-profile-radio-group">
                <label className="student-profile-radio-option">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={profileData.gender === 'male'}
                    onChange={handleProfileInputChange}
                  />
                  <span className="student-profile-radio-text">Male</span>
                </label>
                <label className="student-profile-radio-option">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={profileData.gender === 'female'}
                    onChange={handleProfileInputChange}
                  />
                  <span className="student-profile-radio-text">Female</span>
                </label>
              </div>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={profileData.dateOfBirth}
                onChange={handleProfileInputChange}
                className="student-profile-form-input"
                placeholder="dd-mm-yyyy"
              />
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">LinkedIn Profile</label>
              <div className="student-profile-input-with-button">
                <input
                  type="url"
                  name="linkedin"
                  value={profileData.linkedin}
                  onChange={handleProfileInputChange}
                  className="student-profile-form-input"
                  placeholder="https://www.linkedin.com/in/your-profile"
                />
                <button className="student-profile-update-btn">Update</button>
              </div>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">GitHub Profile</label>
              <div className="student-profile-input-with-button">
                <input
                  type="url"
                  name="github"
                  value={profileData.github}
                  onChange={handleProfileInputChange}
                  className="student-profile-form-input"
                  placeholder="https://github.com/your-username"
                />
                <button className="student-profile-update-btn">Update</button>
              </div>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">Twitter Profile</label>
              <div className="student-profile-input-with-button">
                <input
                  type="url"
                  name="twitter"
                  value={profileData.twitter}
                  onChange={handleProfileInputChange}
                  className="student-profile-form-input"
                  placeholder="https://twitter.com/your-handle"
                />
                <button className="student-profile-update-btn">Update</button>
              </div>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">Portfolio Website</label>
              <div className="student-profile-input-with-button">
                <input
                  type="url"
                  name="portfolio"
                  value={profileData.portfolio}
                  onChange={handleProfileInputChange}
                  className="student-profile-form-input"
                  placeholder="https://your-portfolio.com"
                />
                <button className="student-profile-update-btn">Update</button>
              </div>
            </div>

            <div className="student-profile-form-group">
              <label className="student-profile-form-label">Resume Upload</label>
              <div className="student-profile-file-upload">
                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="student-profile-file-input"
                />
                <label htmlFor="resume-upload" className="student-profile-upload-btn">
                  Upload Resume
                </label>
                <p className="student-profile-file-note">PDF, DOC, DOCX accepted</p>
                {profileData.resume && (
                  <p className="student-profile-file-selected">Selected: {profileData.resume.name}</p>
                )}
              </div>
            </div>

            <div className="student-profile-form-actions">
              <button 
                className="student-profile-save-btn"
                onClick={handleSaveNext}
              >
                Save & Next
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="student-profile-container">
      {/* Left Sidebar */}
      <aside className={`student-profile-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="student-profile-sidebar-header">
          <div className="student-profile-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="student-profile-logo-img" />
            {!sidebarCollapsed && <span className="student-profile-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="student-profile-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="student-profile-search-container">
            <div className="student-profile-search-wrapper">
              <svg className="student-profile-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="student-profile-search-input"
              />
            </div>
          </div>
        )}

        <nav className="student-profile-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`student-profile-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="student-profile-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="student-profile-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="student-profile-sidebar-user">
          <div className="student-profile-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="student-profile-user-info">
              <span className="student-profile-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="student-profile-main">
        <div className="student-profile-content">
          <div className="student-profile-layout">
            {/* Left Navigation Panel */}
            <div className="student-profile-nav-panel">
              <div className="student-profile-nav-card">
                {profileSections.map((section) => (
                  <div key={section.id} className="student-profile-nav-section">
                    <button 
                      className={`student-profile-nav-section-header ${section.expanded ? 'expanded' : ''}`}
                      onClick={() => toggleSection(section.id)}
                    >
                      <div className="student-profile-nav-section-info">
                        <div className="student-profile-nav-section-icon">
                          {section.completed ? (
                            <svg className="student-profile-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="20,6 9,17 4,12"/>
                            </svg>
                          ) : (
                            <div className="student-profile-uncomplete-icon"></div>
                          )}
                        </div>
                        <span className="student-profile-nav-section-title">{section.title}</span>
                      </div>
                      <svg className="student-profile-expand-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6,9 12,15 18,9"/>
                      </svg>
                    </button>

                    {section.expanded && (
                      <div className="student-profile-nav-subsections">
                        {section.subsections.map((subsection) => (
                          <button
                            key={subsection.id}
                            className={`student-profile-nav-subsection ${subsection.active ? 'active' : ''}`}
                            onClick={() => handleSubsectionClick(subsection.id)}
                          >
                            <div className="student-profile-nav-subsection-icon">
                              {subsection.completed ? (
                                <svg className="student-profile-check-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <polyline points="20,6 9,17 4,12"/>
                                </svg>
                              ) : (
                                <div className="student-profile-uncomplete-icon small"></div>
                              )}
                            </div>
                            <span className="student-profile-nav-subsection-title">{subsection.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content Panel */}
            <div className="student-profile-form-panel">
              <div className="student-profile-form-card">
                <div className="student-profile-form-header">
                  <h1 className="student-profile-form-title">{getFormTitle()}</h1>
                </div>

                {renderSectionContent()}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentProfile;
