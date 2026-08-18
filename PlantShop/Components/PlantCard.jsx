function PlantCard({ plant, onToggleSoldOut }) {
  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price}</p>
      <button onClick={() => onToggleSoldOut(plant.id)}>
        {plant.inStock ? 'In Stock' : 'Sold Out'}
      </button>
    </div>
  );
}

export default PlantCard;