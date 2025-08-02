import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
      .then(res => res.json())
      .then(data => {
        const urls = data.results.map(p => p.url);
        Promise.all(urls.map(url => fetch(url).then(res => res.json())))
          .then(fullData => setPokemons(fullData));
      });
  }, []);

  return (
    <div className="App">
      <h1>Pokemon List</h1>
      <div className="card-container">
        {pokemons.map(pokemon => (
          <div key={pokemon.id} className="card">
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

