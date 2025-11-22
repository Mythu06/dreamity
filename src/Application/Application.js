import React, { useState } from 'react';
import './Application.css';
import { useNavigate } from 'react-router-dom';

const Application = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    highSchool: '',
    gpa: '',
    engineeringMarks: {
      mathematics: '',
      physics: '',
      chemistry: '',
      computerScience: '',
    },
    opinion: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('engineeringMarks')) {
      const subject = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        engineeringMarks: { ...prev.engineeringMarks, [subject]: value },
      }));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Form submitted:', formData);
  //   // Handle form submission (e.g., send to a server)
  // };
  const navigate=useNavigate()
     const handleSubmitt=()=>{
      navigate("/cardpage")
     }
  return (
    <div className='app'>
      <form className="application-form">
        <h2>Let's complete!!!</h2>
        <div className='commonflex'>
<div className='firstflex'>
        <div className="form-group">
          <label>Full Name:</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Birth:</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Address:</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>High School:</label>
          <input
            type="text"
            name="highSchool"
            value={formData.highSchool}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>GPA:</label>
          <input
            type="number"
            step="0.01"
            name="gpa"
            value={formData.gpa}
            onChange={handleChange}
            required
          />
        </div>
        </div>
       <div className='secondflex'>
        <h3>Engineering Marks</h3>
        <div className="form-group">
          <label>Mathematics:</label>
          <input
            type="number"
            name="engineeringMarks.mathematics"
            value={formData.engineeringMarks.mathematics}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Physics:</label>
          <input
            type="number"
            name="engineeringMarks.physics"
            value={formData.engineeringMarks.physics}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Chemistry:</label>
          <input
            type="number"
            name="engineeringMarks.chemistry"
            value={formData.engineeringMarks.chemistry}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Computer Science:</label>
          <input
            type="number"
            name="engineeringMarks.computerScience"
            value={formData.engineeringMarks.computerScience}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Opinion on College (e.g., fees structure, facilities):</label>
          <textarea
            name="opinion"
            value={formData.opinion}
            onChange={handleChange}
            placeholder="Enter your opinion here..."
            rows="4"
          />
        </div>
        </div>
        </div>
        <button type="submit" className="submit-button" onClick={handleSubmitt}>Submit</button>
      </form>
    </div>
  );
};

export default Application;
