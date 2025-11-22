function PokemonCard({ name, url }) {
  const id = url.match(/pokemon\/(\d+)\//)[1];
  return (
    <div
      style={{
        gap: "2vh",
        width: "200px",
        display: "flex",
        borderRadius: "10px",
        justifyContent: "center",
        backgroundColor: "rgba(0, 255, 255, 0.3)",
      }}
    >
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={name}
        width={"80px"}
      />
      <p style={{ marginTop: "30px" }}>
        {name[0].toUpperCase() + name.slice(1)}
      </p>
    </div>
  );
}

export default PokemonCard;
