import React, { useState } from 'react';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile: ''
  });

  const [visibleFields, setVisibleFields] = useState({
    tech: false,
    nonTech: false
  });

  const [selectedDomains, setSelectedDomains] = useState({
    tech: [],
    nonTech: []
  });

  const [message, setMessage] = useState('');

  const techOptions = [
    'Web Development', 'App Development', 'Cyber Security', 'Coding',
    'Artificial intelligence', 'DataScience & Analytics', 'IOT',
    'Cloud Computing', 'Paper Presentation', 'Tech Quizzes'
  ];

  const nonTechOptions = [
    'Art & Craft', 'Cultural Events', 'Photography & Editing', 'General Knowledge',
    'Food & Cooking', 'Gaming', 'Fun Quizzes', 'Speaking Events', 'Media'
  ];

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleDomainToggle = (group) => {
    setVisibleFields(prev => ({ ...prev, [group]: !prev[group] }));
  };

  const handleDomainSelection = (e, group) => {
    const { value, checked } = e.target;
    setSelectedDomains(prev => {
      const updated = checked
        ? [...prev[group], value]
        : prev[group].filter(item => item !== value);
      return { ...prev, [group]: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const { username, email, password, confirmPassword, mobile } = formData;

    if (password !== confirmPassword) {
      return setMessage('Passwords do not match!');
    }

    if (!/^\d{10}$/.test(mobile)) {
      return setMessage('Enter a valid 10-digit mobile number!');
    }

    const payload = {
      username,
      email,
      password,
      confirmPassword,
      mobile,
      techFields: selectedDomains.tech,
      nontechFields: selectedDomains.nonTech
    };

    try {
      const res = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message || 'Signed up successfully!');
        setFormData({
          username: '', email: '', password: '', confirmPassword: '', mobile: ''
        });
        setVisibleFields({ tech: false, nonTech: false });
        setSelectedDomains({ tech: [], nonTech: [] });
      } else {
        setMessage(data.message || 'Error signing up.');
      }
    } catch (error) {
      console.error(error);
      setMessage('Network error—please try again.');
    }
  };

  const renderCheckboxGroup = (options, groupKey) => (
    <div className="sub-options">
      {options.map((option, idx) => (
        <label key={idx}>
          <input
            type="checkbox"
            value={option}
            checked={selectedDomains[groupKey].includes(option)}
            onChange={(e) => handleDomainSelection(e, groupKey)}
          />
          {option}
        </label>
      ))}
    </div>
  );

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="signupForm">
        {['username', 'email', 'password', 'confirmPassword', 'mobile'].map((field, idx) => (
          <div key={idx}>
            <label>{field === 'email' ? 'Gmail' : field.replace(/([A-Z])/g, ' $1')}</label>
            <input
              type={field.includes('password') ? 'password' : field === 'email' ? 'email' : 'text'}
              id={field}
              value={formData[field]}
              onChange={handleInputChange}
              required
            />
          </div>
        ))}

        <div className="checkbox-group">
          <label>Department</label>

          <label>
            <input type="checkbox" onChange={() => handleDomainToggle('tech')} /> Tech
          </label>
          {visibleFields.tech && renderCheckboxGroup(techOptions, 'tech')}

          <label>
            <input type="checkbox" onChange={() => handleDomainToggle('nonTech')} /> Non-Tech
          </label>
          {visibleFields.nonTech && renderCheckboxGroup(nonTechOptions, 'nonTech')}
        </div>

        <button type="submit">Sign Up</button>
        <button type="button" className="goback-button" onClick={() => window.history.back()}>Go Back</button>
        {message && <p id="message">{message}</p>}

        <div className="text">
          <h5>Already a user? <a href="/login">Login</a></h5>
        </div>
      </form>
    </div>
  );
};

export default Signup;
