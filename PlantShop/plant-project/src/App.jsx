import { useState, useEffect } from 'react';
import axios from 'axios';
import PlantList from './Components/PlantList';
import PlantForm from './Components/PlantForm';
import SearchBar from './Components/SearchBar';
import './App.css';

const API_URL = 'http://localhost:6001/plants';

function App() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Fetch all plants on page load
  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => setPlants(response.data))
      .catch((error) => console.error('Error fetching plants:', error));
  }, []);

  // 2. Add a new plant (POST)
  function addPlant(newPlant) {
    axios
      .post(API_URL, newPlant)
      .then((response) => {
        setPlants([...plants, response.data]);
      })
      .catch((error) => console.error('Error adding plant:', error));
  }

  // 3. Toggle sold out (frontend only, non‑persisting)
  function toggleSoldOut(id) {
    const updatedPlants = plants.map((plant) =>
      plant.id === id ? { ...plant, soldOut: !plant.soldOut } : plant
    );
    setPlants(updatedPlants);
  }

  // 4. Filter plants by search term (case‑insensitive)
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Plant Shop</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <PlantForm onAddPlant={addPlant} />
      <PlantList plants={filteredPlants} onToggleSoldOut={toggleSoldOut} />
    </div>
  );
}

export default App;