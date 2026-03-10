import React, { useState } from 'react';
import { addProduct } from '../services/inventoryService';
import './Modal.css';

const AddProductModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    rfid_epc: '',
    price: '',
    stock: '',
    weight: '', // Crucial for shelf sensor validation 
    carbon_footprint: '' // For sustainability tracking 
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct(formData);
      alert('Product Added Successfully!');
      onClose();
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add New Inventory Item</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input name="name" placeholder="e.g. Organic Oats" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>RFID Tag ID (EPC)</label>
            <input name="rfid_epc" placeholder="Scan Tag..." onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div>
              <label>Price (₹)</label>
              <input name="price" type="number" onChange={handleChange} required />
            </div>
            <div>
              <label>Initial Stock</label>
              <input name="stock" type="number" onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row">
            <div>
              <label>Weight (g)</label>
              <small>Required for anti-theft scales</small>
              <input name="weight" type="number" onChange={handleChange} required />
            </div>
            <div>
              <label>Carbon (kg CO2)</label>
              <input name="carbon_footprint" type="number" step="0.1" onChange={handleChange} />
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
            <button type="submit" className="save-btn">Save Item</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;