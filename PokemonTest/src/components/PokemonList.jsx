import PokemonCard from "./PokemonCard";

function PokemonsList({ pokemons }) {
  return (
    <div
      style={{
        gap: "40px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {pokemons.map((pokemon) => (
        <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} />
      ))}
    </div>
  );
}

export default PokemonsList;
