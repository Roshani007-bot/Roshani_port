import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    contact: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! Your message has been sent.');
    setFormData({ name: '', email: '', address: '', contact: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>If you’d like to get in touch, please fill out the form below.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            name="name" 
            placeholder="Enter your name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            placeholder="Enter your email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input 
            type="text" 
            name="address" 
            placeholder="Enter your address" 
            value={formData.address} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>Contact Number</label>
          <input 
            type="tel" 
            name="contact" 
            placeholder="Enter your contact number" 
            value={formData.contact} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea 
            name="message" 
            rows="5" 
            placeholder="Write your message here..." 
            value={formData.message} 
            onChange={handleChange} 
            required 
          />
        </div>

        <button type="submit" className="btn">Send Message</button>
      </form>
    </section>
  );
}
