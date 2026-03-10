import { db } from './firebase';
import { ref, push, set, update } from 'firebase/database';

// Add a new product to the inventory path
export const addProduct = async (productData) => {
  const inventoryRef = ref(db, 'inventory');
  const newProductRef = push(inventoryRef);
  
  // Save with a timestamp
  await set(newProductRef, {
    ...productData,
    created_at: Date.now(),
    stock: parseInt(productData.stock),
    price: parseFloat(productData.price),
    weight: parseFloat(productData.weight) // Stored for ESP32 validation
  });
  return newProductRef.key;
};

// Update stock count (e.g., after restocking)
export const updateStock = async (productId, newStock) => {
  const productRef = ref(db, `inventory/${productId}`);
  await update(productRef, { stock: newStock });
};