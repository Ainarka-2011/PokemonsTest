import { useEffect, useState } from "react";
import "./App.css";
import PokemonList from "./components/PokemonList";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/?limit=20&offset=${page * 20}`)
      .then((res) => res.json())
      .then((apiData) => setPokemons(apiData.results));
  }, [page]);

  return (
    <>
      <h1 style={{ textAlign: "center", fontSize: "50px" }}>Pokemons</h1>

      <PokemonList pokemons={pokemons} />

      <div
        style={{
          gap: "20px",
          display: "flex",
          marginTop: "40px",
          justifyContent: "center",
        }}
      >
        <button
          style={{
            width: "150px",
            height: "60px",
            fontSize: "20px",
            borderRadius: "10px",
          }}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <button
          style={{
            width: "150px",
            height: "60px",
            fontSize: "20px",
            borderRadius: "10px",
          }}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default App;
