// components/sections/SuccessStudents.jsx
import React from 'react';
import './SuccessStudents.css';

const SuccessStudents = () => {
  // First row - moves right to left
  const topRowProfiles = [
    {
      name: "Nandhini",
      designation: "Software Analyst",
      company: "HCL",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b1bb?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Vijaya",
      designation: "Senior System Architect",
      company: "Adaps",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Subashini",
      designation: "Software Analyst",
      company: "Capgemini",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "John",
      designation: "Associate Software Engineer",
      company: "Accenture",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Srilekha",
      designation: "Analyst",
      company: "Deloitte",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Arjun",
      designation: "Full Stack Developer",
      company: "Microsoft",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150&h=150&fit=crop&crop=face"
    }
  ];

  // Second row - moves left to right
  const middleRowProfiles = [
    {
      name: "R.Deepthi",
      designation: "Lumina DataMatics",
      company: "Accenture",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Hari",
      designation: "Software Analyst",
      company: "Capgemini",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f85?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Rishitha",
      designation: "Data Analyst & Software Analyst",
      company: "HCL & Capgemini",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Jyothi",
      designation: "Senior System Architect",
      company: "Adaps",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Sucharitha",
      designation: "Software Analyst",
      company: "Capgemini",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Kiran",
      designation: "Cloud Engineer",
      company: "Amazon",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  // Third row - moves right to left
  const bottomRowProfiles = [
    {
      name: "Komali",
      designation: "Data Analyst",
      company: "HCL",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Mehurnisa",
      designation: "Associate Software Engineer",
      company: "Accenture",
      image: "https://images.unsplash.com/photo-1553514029-1318c9127859?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Priya",
      designation: "Full Stack Developer",
      company: "TCS",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Rajesh",
      designation: "DevOps Engineer",
      company: "Infosys",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Sneha",
      designation: "Data Scientist",
      company: "Wipro",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b1bb?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Vikash",
      designation: "Machine Learning Engineer",
      company: "Google",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  // Duplicate arrays for seamless infinite scroll
  const duplicatedTopRow = [...topRowProfiles, ...topRowProfiles, ...topRowProfiles, ...topRowProfiles];
  const duplicatedMiddleRow = [...middleRowProfiles, ...middleRowProfiles, ...middleRowProfiles, ...middleRowProfiles];
  const duplicatedBottomRow = [...bottomRowProfiles, ...bottomRowProfiles, ...bottomRowProfiles, ...bottomRowProfiles];

  return (
    <div className="success-students-section">
      {/* Header Section */}
      <div className="header-container">
        <div className="header-content">
          <h1 className="main-title">Our Dynamic Team Showcase</h1>
          <p className="main-description">
            Explore our talented team members through this interactive and smoothly animated display. 
            Each row highlights profiles with seamless horizontal scrolling—first and third rows glide 
            from right to left, while the second row moves from left to right—bringing life to our 
            diverse and skilled professionals.
          </p>
        </div>
      </div>

      {/* Full-width scrolling showcase */}
      <div className="scrolling-showcase">
        {/* First Row - Right to Left */}
        <div className="scroll-row">
          <div className="scroll-content scroll-right-to-left">
            {duplicatedTopRow.map((profile, index) => (
              <div key={`top-${index}`} className="profile-card">
                <div className="profile-image-wrapper">
                  <img 
                    src={profile.image} 
                    alt={profile.name}
                    className="profile-image"
                  />
                </div>
                <div className="profile-details">
                  <h3 className="profile-name">{profile.name}</h3>
                  <p className="profile-designation">{profile.designation}</p>
                  <p className="profile-company">{profile.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Second Row - Left to Right */}
        <div className="scroll-row">
          <div className="scroll-content scroll-left-to-right">
            {duplicatedMiddleRow.map((profile, index) => (
              <div key={`middle-${index}`} className="profile-card">
                <div className="profile-image-wrapper">
                  <img 
                    src={profile.image} 
                    alt={profile.name}
                    className="profile-image"
                  />
                </div>
                <div className="profile-details">
                  <h3 className="profile-name">{profile.name}</h3>
                  <p className="profile-designation">{profile.designation}</p>
                  <p className="profile-company">{profile.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Third Row - Right to Left */}
        <div className="scroll-row">
          <div className="scroll-content scroll-right-to-left">
            {duplicatedBottomRow.map((profile, index) => (
              <div key={`bottom-${index}`} className="profile-card">
                <div className="profile-image-wrapper">
                  <img 
                    src={profile.image} 
                    alt={profile.name}
                    className="profile-image"
                  />
                </div>
                <div className="profile-details">
                  <h3 className="profile-name">{profile.name}</h3>
                  <p className="profile-designation">{profile.designation}</p>
                  <p className="profile-company">{profile.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStudents;
