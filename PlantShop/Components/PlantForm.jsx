import React, { useState } from 'react';

function PlantForm({ onAddPlant }) {
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [price, setPrice] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const newPlant = {
      name,
      image,
      price: parseFloat(price),
      inStock: true,
    };
    onAddPlant(newPlant);
    setName('');
    setImage('');
    setPrice('');
  }

  return (
    <form className="plant-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Plant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        step="0.01"
        required
      />
      <button type="submit">Add Plant</button>
    </form>
  );
}

export default PlantForm;