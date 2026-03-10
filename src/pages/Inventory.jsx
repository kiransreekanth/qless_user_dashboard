// src/pages/Inventory.jsx
import React, { useState, useEffect } from 'react';
import { ref, onValue, update } from 'firebase/database';
import { db } from '../services/firebase';
import Sidebar from '../components/Sidebar';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const inventoryRef = ref(db, 'inventory');
    onValue(inventoryRef, (snapshot) => {
      const data = snapshot.val();
      const productList = data ? Object.entries(data).map(([id, val]) => ({ id, ...val })) : [];
      setProducts(productList);
      setLoading(false);
    });
  }, []);

  const handleRestock = (id, currentStock) => {
    // Simple restocking logic (+10 items)
    update(ref(db, `inventory/${id}`), {
      stock: currentStock + 10
    });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="content">
        <h1>Inventory Management</h1>
        
        {loading ? <p>Loading stock data...</p> : (
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>RFID Tag ID</th>
                <th>Price (₹)</th>
                <th>Stock Level</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.rfid_epc}</td>
                  <td>₹{item.price}</td>
                  <td className={item.stock < 5 ? 'low-stock' : ''}>{item.stock}</td>
                  <td>
                    {item.stock < 5 ? 
                      <span className="badge danger">Low Stock</span> : 
                      <span className="badge success">In Stock</span>
                    }
                  </td>
                  <td>
                    <button onClick={() => handleRestock(item.id, item.stock)}>
                      Restock (+10)
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Inventory;