import React, { useState, useEffect } from 'react';
import PlantList from './PlantList';
import PlantForm from './PlantForm';
import SearchBar from './SearchBar';
import '../App.css'; 

function App() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:6001/plants')
      .then((r) => r.json())
      .then((data) => {
        setPlants(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  function handleAddPlant(newPlant) {
    fetch('http://localhost:6001/plants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPlant),
    })
      .then((r) => r.json())
      .then((added) => setPlants([...plants, added]))
      .catch((err) => console.error(err));
  }

  function handleToggleSoldOut(id) {
    const plant = plants.find((p) => p.id === id);
    const updated = { ...plant, inStock: !plant.inStock };

    fetch(`http://localhost:6001/plants/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inStock: updated.inStock }),
    })
      .then((r) => r.json())
      .then((data) => {
        setPlants(plants.map((p) => (p.id === id ? data : p)));
      })
      .catch((err) => console.error(err));
  }

  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading">Loading plants...</div>;

  return (
    <div className="app">
      <header>
        <h1> PlantShop</h1>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </header>
      <PlantForm onAddPlant={handleAddPlant} />
      <PlantList plants={filteredPlants} onToggleSoldOut={handleToggleSoldOut} />
    </div>
  );
}

export default App;